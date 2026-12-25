# RSGA Time Table Studio — Windows 8 / 8.1 / 10

This desktop build packages the repository's sanitized timetable starter using Electron 22.3.27. Electron 22 is the last major release line with Windows 8/8.1 support. The installer is 32-bit and is intended to run on 32-bit Windows 8/8.1 and on 32-bit or 64-bit Windows 10.

## Build output
- RSGA-TimeTable-Setup.exe
- RSGA-TimeTable-Portable.exe

The GitHub Actions workflow builds both on pushes to desktop source or by manual dispatch. Download the artifact named RSGA-TimeTable-Windows8-Windows10-v1.0.1 from the completed run.

## Data safety
The public starter dataset has no teacher records, no class-teacher assignments, no lesson requests, and no timetable placements. This prevents school staff information from being exposed in the public repository. Import a JSON backup from the previous desktop app after first testing the new build. Keep the previous installation until the backup has been checked.

This application is local-only and is not connected to ERP or Firebase.

## Security
Electron 22 is end-of-support and no longer receives security updates. It is retained solely for Windows 8 compatibility. Prefer a currently supported Windows version for sensitive or internet-connected work.
