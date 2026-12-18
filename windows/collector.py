"""Tavern Lab. Read local Windows logs, publish only match summaries."""
import hashlib
import json
import re
from pathlib import Path

hero_pattern = re.compile(r'\bid=(\d+) zone=(HAND|PLAY)\b[^\]]*?cardId=((?:BG\w*|TB_BaconShop)_HERO_\d+(?:_\w+)?) player=(\d+)\]')
rank_pattern = re.compile(r'\bplayer=(\d+)\] tag=PLAYER_LEADERBOARD_PLACE value=(\d+)\b')


def matches(path):
    date = re.search(r'(20\d\d)[_-](\d\d)[_-](\d\d)', path.parent.name)
    mode = ''
    active = False
    with path.open(encoding='utf-8-sig', errors='replace') as stream:
        for line in stream:
            if 'GameType=' in line:
                mode = line.split('GameType=')[1].split(',')[0].strip()
            if 'CREATE_GAME' in line:
                active = True
                clock = re.search(r'\b\d\d:\d\d:\d\d', line)
                bg, duo = 'BATTLEGROUNDS' in mode, 'DUO' in mode
                mode = ''
                draft, heroes, ranks = {}, {}, {}
                marker = line.strip()
                continue
            if not active:
                continue
            if 'tag=BACON_DUO_TEAM' in line:
                duo = True
            if '_HERO_' in line and 'cardId=' in line:
                for entity, zone, card, owner in hero_pattern.findall(line):
                    if '_PH' in card:
                        continue
                    if zone == 'HAND':
                        draft.setdefault(owner, set()).add(entity)
                    elif entity in draft.get(owner, ()):
                        heroes[owner] = card
            if 'PLAYER_LEADERBOARD_PLACE' in line:
                rank = rank_pattern.search(line)
                if rank:
                    ranks[rank[1]] = int(rank[2])
            if 'tag=STATE value=COMPLETE' not in line:
                continue
            active = False
            if not (bg or draft or ranks):
                continue
            owner = next(iter(draft)) if len(draft) == 1 else None
            place = ranks.get(owner)
            if place not in range(1, 5 if duo else 9):
                place = None
            key = hashlib.sha256((path.parent.name + '|' + marker).encode()).hexdigest()
            yield dict(version=1, id=key, session='-'.join(date.groups()) if date else None,
                       time=clock[0] if clock else None, mode='Duos' if duo else 'Solo',
                       hero=heroes.get(owner), place=place)


def scan(root, dest, seen):
    files = list(root.rglob('Power.log'))
    new = 0
    for path in files:
        info = path.stat()
        stamp = (info.st_size, info.st_mtime_ns)
        if seen.get(path) == stamp:
            continue
        for game in matches(path):
            target = dest / ('tl-' + game['id'] + '.json')
            if not target.exists():
                tmp = target.with_suffix('.tmp')
                tmp.write_text(json.dumps(game), encoding='utf-8')
                tmp.replace(target)
                new += 1
        seen[path] = stamp
    return len(files), new


def main():
    import os
    import time
    import tkinter as tk
    from tkinter import filedialog, messagebox
    tk.Tk().withdraw()
    config = Path(os.environ['LOCALAPPDATA']) / 'TavernLab' / 'folders.json'
    paths = []
    if config.exists():
        paths = json.loads(config.read_text(encoding='utf-8'))
        if not messagebox.askyesno('Tavern Lab', 'Use these folders again?\n'+'\n'.join(paths)):
            paths = []
    if not paths:
        for prompt in ['Select Hearthstone’s Logs folder', 'Select the shared Tavern Lab folder']:
            folder = filedialog.askdirectory(title=prompt, mustexist=True)
            if not folder:
                return
            paths.append(folder)
    root, dest = [Path(p).resolve() for p in paths]
    if root.name.lower() != 'logs' or root == dest or dest in root.parents or root in dest.parents:
        messagebox.showerror('Tavern Lab', 'Select the game Logs folder and a separate shared folder.')
        return
    config.parent.mkdir(parents=True, exist_ok=True)
    config.write_text(json.dumps(paths), encoding='utf-8')
    seen = {}
    print('Tavern Lab | Watching every 30 seconds. Close this window to stop.')
    while True:
        try:
            if not dest.is_dir():
                raise OSError('Shared folder unavailable')
            count, added = scan(root, dest, seen)
            print(time.strftime('%H:%M:%S'), f'{count} logs, {added} new summaries' if count else 'No Power.log found. Check game logging.')
        except OSError as err:
            print(err)
        time.sleep(30)


if __name__ == '__main__':
    main()
