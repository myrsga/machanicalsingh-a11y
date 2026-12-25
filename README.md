# RSGA Time Table Studio — isolated staging build

This branch contains the standalone timetable application. It is intentionally separate from the RSGA ERP repository.

## Data separation
The application reads and writes only these Firestore paths:
- `timetable_users/{uid}`
- `timetable_tt/main`
- `timetable_arr/{YYYY-MM}`

It does not use the ERP's existing `users`, `tt`, or `arr` paths. No timetable backup/export JSON or school timetable dataset is committed here.

## Firebase configuration
`config.js` contains the Firebase web-app configuration for the existing `rsga-fa89f` project. These web configuration values are not service-account credentials. Never add service-account JSON, private keys, passwords, or OTPs to this repository.

## IMPORTANT — staging only; do not publish for school use yet
A prior RSGA security audit found a broad Firestore rule equivalent to `allow read, write: if true`. If that rule is still active, these new collection names are also publicly readable and writable. Collection-name separation prevents the app from touching ERP documents, but it does not by itself secure the new data.

Before enabling GitHub Pages or merging this branch:
1. Inspect the currently deployed Firestore Rules in Firebase Console.
2. Remove any broad wildcard rule that grants public read/write; overlapping Firestore allows are ORed, so a narrow rule cannot override a broad permissive rule.
3. Merge timetable-specific rules with the real ERP rules and test both applications in Rules Simulator. Do not replace the ERP rules with a guessed ruleset.
4. Create the first Firebase Authentication account, then create its `timetable_users/{uid}` document manually as `{ login: "...", role: "admin", teacherId: "" }` using the verified UID. Normal admin-created accounts can then be managed in the app.
5. Test admin, incharge, teacher, unauthenticated access, and ERP regression before production.

The existing `404.html` maintenance page is deliberately retained unchanged on this staging branch.
