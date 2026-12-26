# CLAUDE.md

The shared rules in `D:\My Documents\rpret\GitHub\CLAUDE.md` also apply; this file wins where they disagree.

## What this is
Little Jar: a small personal tracker that spreads a jar over 14 days, with a wait timer. Big app look in leaf
green, but not a Big app (owner, 2026-12-26): no sync, no tabs, not in the Suite. Listed with the Big apps all the same, and in the
Suite's one-file backup (owner, 2026-12-26): a new storage key would need a change there. A single-file web app (PWA): `index.html`, no
build step, no server. Started from the kit's PWA starter; the app kit (`claude/kit/mobile/README.md` in the root)
holds the rules it follows, summarised under "Project rules" so a session with only this repo has them.

## Run, build, test
- Open it: serve the folder (any static server) or use GitHub Pages; installs from the browser menu.
- Check a change: `node "D:\My Documents\rpret\GitHub\claude\kit\mobile\tools\app-check.js" .` (phone screen, slowed
  CPU, every tab, offline, touch targets, names, small text). After a change to the plan: `node claude/check-plan.js`. Before a push: add `--gate` and `--fixtures claude/fixtures`.
- Updates reach people on their next open (network-first `sw.js`), so every push is a release.

## Version
`<span class="ver">` in the header and `Guard.version` in `index.html` (also add it to `../claude/versioning.md` in the
root). Saved data has its own version: `MIGRATIONS.length`.

## Project rules
- Saved data: one key, versioned, a migration per format change, never a refusal. Unreadable data is kept aside. Keep
  a real save from every format in `claude/fixtures/` (app-check `--save-fixture`); the fixtures check must pass.
- Saves go through `Guard.save()`; `guard.js` is a whole-file copy of the root kit's master, edit it there.
- Amounts are whole hundredths of a gram. Days roll over at 4 am. No sync, so log entries have no id or `at`.
- Touch targets at least 48 by 48 px, text at least 12 px, every control named for TalkBack.
- Every empty screen says what will be there and gives the one action that fills it.
