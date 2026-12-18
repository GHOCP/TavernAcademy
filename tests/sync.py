from tempfile import TemporaryDirectory
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'windows'))
from collector import scan, matches
with TemporaryDirectory() as directory:
    root = Path(directory)
    log = root/'Logs'/'Hearthstone_2026_12_17_17_20_11'/'Power.log'
    log.parent.mkdir(parents=True)
    game = """DebugPrintGame() - GameType=GT_BATTLEGROUNDS
D 17:22:12.02345 GameState.DebugPrintPower() - CREATE_GAME
[entityName=Private id=12 zone=HAND zonePos=1 cardId=BG20_HERO_101 player=4]
[entityName=Private id=12 zone=PLAY zonePos=0 cardId=BG20_HERO_101 player=4]
TAG_CHANGE Entity=[id=12 player=4] tag=PLAYER_LEADERBOARD_PLACE value=5
TAG_CHANGE Entity=[id=12 player=4] tag=PLAYER_LEADERBOARD_PLACE value=2
TAG_CHANGE Entity=[id=15 player=8] tag=PLAYER_LEADERBOARD_PLACE value=7
TAG_CHANGE Entity=GameEntity tag=STATE value=COMPLETE
"""
    log.write_text(game+game.replace('17:22','18:22').replace('BATTLEGROUNDS','BATTLEGROUNDS_DUO')+game.split('TAG_CHANGE')[0])
    a,b = list(matches(log))
    assert a['place']==2 and a['hero']=='BG20_HERO_101' and b['mode']=='Duos'
    dest=root/'out'
    dest.mkdir()
    assert scan(root/'Logs',dest,{})==(1,2)
    assert scan(root/'Logs',dest,{})==(1,0)
    assert all('Private' not in f.read_text() for f in dest.iterdir())
    log.write_text(game.replace('zone=HAND','zone=OTHER'))
    assert next(matches(log))['place'] is None
    print('Windows collector fixtures passed')
