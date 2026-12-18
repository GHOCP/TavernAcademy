Tavern Lab - Windows match collector

1. Install standard Python 3.9+ for Windows with Tk from https://www.python.org/downloads/windows/ if needed. No pip packages or paid subscription are required.
2. Create a dedicated empty folder named TavernLabMatches on a private drive. Do not put the raw game logs there.
3. Extract this ZIP to an ordinary local directory. Double-click Start.cmd, then choose the Logs folder under your Hearthstone installation. Choose TavernLabMatches second. Keep the console open while playing. Close it to stop. Restart to change paths.
The Mac app no longer reads these summaries.

The collector reads existing and changed Power.log files every 30 seconds. If none are found, check the Logs directory for a session folder after a match. Free HDT usually sets up game logging. Restart Hearthstone after changing logging settings.
https://github.com/HearthSim/Hearthstone-Deck-Tracker/wiki/Setting-up-the-log.config

The collector has no network client. Each completed game has one tl-*.json file. Keep these files to retain your match records. The Windows folder choices are saved in %LOCALAPPDATA%\TavernLab\folders.json. Use a separate folder for each PC/account. All accounts in the chosen logs are included.

Only session date, start time (Windows local clock), mode, hero card ID, estimated placement, schema version and deduplication hash are exported. Session date can precede the game date across midnight. Missing or ambiguous draft data can produce unknowns. Reconnects, new log formats, games that never reach COMPLETE and rotated logs can cause missing or partial results. This is not an account archive. No iPhone, MMR or replay retrieval. Tested with synthetic samples only.
