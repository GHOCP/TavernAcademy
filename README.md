# Tavern Academy

Local macOS Battlegrounds study app. Requires Swift with the macOS SDK and Node.js 20+ for development. No npm packages required.

Run `node scripts/index.mjs && node tests/smoke.mjs` to validate the content and exercise navigation with a mock DOM. Run `sh launch.sh` to package, sign, verify and reopen this checkout's app.

## Editorial workflow

Review public sources or supplied screenshots and transcripts. Record account confidence in resources/sources.json. Preserve source links and mark disputed claims before publishing. Use knowledge/*.md for Intelligence guides and Wiki mechanics. Each record starts with a level-one title followed by one labeled line per field, in the same order as existing examples. Keep titles stable because bookmarks use them as keys. The indexer checks referenced names against snapshot.js and creates catalog.js.

The app refreshes card data separately from the editorial collection. For each balance update, archive the old Markdown and snapshot together, compare changed cards, review affected lessons, then update the patch reference in scripts/index.mjs and the change list in changes.js. Rebuild the preview index with `node scripts/art-index.mjs path/to/cards.json` using the matching English HearthstoneJSON export. Run `node scripts/illustrations.mjs` to cache missing full Battlegrounds card renders from Firestone (static.firestoneapp.com/cards/bgs/enUS/512) for offline viewing before packaging. Recheck examples in general techniques too. Weekly checks run through Codex. Resources edits in the workspace Mac app update resources/sources.json directly. Each row contains name, platform or description, optional HTTPS link, and Creator or Platform. Each creator account has a separate row. Use the same exact creator name across platforms and put the platform first, followed by an optional handle or verification note separated by “ · ”. Resources groups these rows by name. Check each platform separately and keep verification specific to the account. Keep the app beside the resources folder.

Intelligence includes Compositions, Techniques and Hero Guides. Hero plans in knowledge/heroes.json use exact hero names and composition titles. The indexer checks each bundled hero and linked guide. Recommendations are editorial. The hero power and armor come from the loaded pool.

Notebook stores notes and bookmarks locally in WebKit storage. Existing guide stars remain available. Open a saved item to annotate it, or create a standalone note. Removing a star leaves any written notes intact. Removing an entry from the Notebook deletes the note and bookmark after confirmation.

Compositions and Techniques have separate lists. Each filter searches the selected category by title, listed cards and guide text. Compositions are grouped by Type. Each guide includes an editorial Difficulty, Pace, Overview, one role per core card in Roles, a seven-minion Board in attack order, and two optional Timewarps. Separate list items with “ | ”. Use Menagerie for mixed boards. The Pirates · Bounties board and presentation follow the supplied 炉指导 reference. Other examples are editorial suggestions. Techniques have a practice question with a hidden answer. Each guide ends with a Refs line containing space-separated keys from scripts/index.mjs. These links provide background. The examples and recommendations are editorial, and the order of the guides does not indicate win rate. Keep existing titles stable for bookmarks.

The Wiki uses wiki.js and features.js. Local guide bookmarks use WebKit storage. A manual review worksheet lives in templates/review.md.

## Windows collector

The standalone Windows collector can still export match summaries. The Mac app no longer connects to or reads match folders. Run `python3 -B tests/sync.py` for synthetic collector fixtures.

## Weekly Digest

The Codex check runs Mondays at 09:00 Asia/Shanghai. Review all seven completed days from the previous Monday through Sunday, using original publication dates in Shanghai. Read resources/sources.json on each run. Check every Creator row on its own platform for public videos, posts, shorts and archived streams. Verify account identity, publication date and the direct link. Use Platform rows for supporting context only. Deduplicate cross-posts and previously covered publications, and describe gaps in access separately from accounts with no relevant updates.

Codex publishes the latest nonempty report from the project root with `node scripts/publish-digest.mjs` using JSON on standard input. The publisher marks new editions as weekly and rejects publication dates outside the seven days preceding the issue date before replacing resources/digest.json atomically. Use YYYY-MM-DD for the Shanghai issue date and original publication dates. List the most useful stories first. Include source attribution in each note and distinguish editorial tips from reported results. The optional coverage string describes gaps.

```json
{"date":"YYYY-MM-DD","items":[{"published":"YYYY-MM-DD","source":"Name","platform":"Platform","title":"Headline","url":"https://example.org/post","note":"Attributed takeaway"}],"coverage":"Optional coverage note"}
```

When nothing qualifies, leave the previous report in place. The workspace app reads the file on opening Home and every 30 seconds while Home is visible. No rebuild is needed for content updates.

Home → Weekly Digest → History lists published editions by Shanghai date, newest first. Selecting a date opens the full edition. Use Latest to return to the current report. The publisher keeps one file per issue date in `resources/digests/YYYY-MM-DD.json`. Publishing a correction replaces that date’s edition. Publishing an older date leaves the latest report in place. Quiet weeks have no entry. Older daily reports remain available and are labeled separately.

### Creator compositions

When a creator explicitly recommends a new Battlegrounds build, attach a `builds` array to that digest item. Verify the recommendation in the original content and use the item's direct publication URL. A title or a winning board alone is insufficient. Check for equivalent strategies in knowledge/compositions.md and resources/creator-builds.json, including translated names and alternate support pieces.

Each build needs these fields.

- `title` (unique and stable), `recommendation` (attributed paraphrase), `evidence` (timestamp, post section or slide), and `patch` (version used for the editorial guide).
- `tribe` (minion type or Menagerie), `difficulty` (Easy, Medium or Hard), `overview`, `cards` (distinct core names), `roles` (one per card), `board` (seven minions in attack order), and `timewarps` (two Timewarped picks). Use exact names from snapshot.js and art.js. The last four fields are arrays of strings.
- `Enter`, `Transition`, `Example`, `Position` and `Exit` as editorial guidance following knowledge/compositions.md. Keep inferred advice separate from the creator's recommendation.

The publisher validates the guides and rebuilds resources/creator-builds.json from all editions. Republish the full corrected issue to amend its builds. The app loads this index on Home and Intelligence, including during the 30-second refresh. Check the digest links and creator attribution under Intelligence → Compositions.
