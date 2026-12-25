# RSGA Time Table Studio — Web Edition

A separate browser edition adapted from the Windows/Electron source.

## Data isolation and privacy
- Uses the distinct browser storage key `rsga-timetable-web-v1`.
- No Firebase, Firestore, ERP, or remote database connection.
- The public starter data has no embedded teacher names, class-teacher assignments, lesson requirements, or timetable grid.
- Working data is saved only in the current browser profile on the current device. It does not sync across users or devices.
- Export a backup from **Settings → Backup / data** before changing devices, clearing browser data, or switching browsers.
- The original Windows/Electron source and its dataset were not modified.

## Deployment
The repository root `index.html` is the GitHub Pages entry point.

## Important limitation
This is a static, browser-local app, not a multi-user cloud system. For shared staff access, accounts, permissions, and cross-device sync, a separate backend and authentication design is required. Do not connect it to the ERP Firebase project.
