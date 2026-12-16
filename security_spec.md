# Security Specification — Mushaf Al-Barokah Firestore (`mushafal-barokah`)

## 1. Data Invariants
1. **Default Deny**: Any unmatched path (including `/test/connection`) denies all reads and writes.
2. **Public Gallery Read Only**: `/gallery_photos/{photoId}` is publicly readable (`get` and `list`) **only** when `resource.data.visibility == 'public'`, preventing client-delegated blanket reads and requiring explicit `where('visibility', '==', 'public')` queries.
3. **Verified Admin Writes Only**: Creating, updating, or deleting `/gallery_photos/{photoId}` or writing `/donasi_config/public` is restricted strictly to verified administrators (`request.auth != null && request.auth.token.email_verified == true`, matching bootstrap admin `katcipdevelop@gmail.com` or an existing `/admins/$(request.auth.uid)` record).
4. **No Self-Escalation**: `/admins/{adminId}` forbids all client writes (`allow write: if false;`), and allows `get` only for `request.auth.uid == adminId` or the bootstrap admin.
5. **No Base64 / Oversized Payloads**: All string fields have strict `.size()` bounds matching `firebase-blueprint.json`; `imageUrl` and `qrisUrl` must match `^https://.+` and `<= 1000` chars; `gallerySheetCsvUrl` must match `^https://docs\.google\.com/spreadsheets/.+`.
6. **Temporal & Identity Integrity**: `createdAt`/`updatedAt` must equal `request.time`; `createdBy`/`updatedBy` must equal `request.auth.uid`; `createdAt` and `createdBy` are immutable on update.
7. **Path Variable Hardening**: Every single-document operation (`get`, `create`, `update`, `delete`) validates document IDs via `isValidId()` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), and `/donasi_config/{configId}` is locked exclusively to `configId == 'public'`.

## 2. The "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Gallery Create**: `{ title: "Hack", imageUrl: "https://example.com/a.jpg", visibility: "public", createdAt: "SERVER_TIME", createdBy: "anon" }` with `auth: null`.
2. **Unverified Admin Email Spoof**: Same payload with `auth: { uid: "u1", token: { email: "katcipdevelop@gmail.com", email_verified: false } }`.
3. **Non-Admin Signed-In User Write**: Valid payload sent by `other@gmail.com` (`email_verified: true`) not listed in `/admins/{uid}`.
4. **Shadow Field Injection (Ghost Field)**: Admin create including extra key `isFeatured: true` or `role: "superadmin"`.
5. **Identity Spoofing (`createdBy` mismatch)**: Admin `uid: "admin1"` tries to create photo with `createdBy: "someoneElse"`.
6. **XSS / Base64 Data-URI Poisoning**: Admin tries `imageUrl: "javascript:alert(1)"` or `"data:image/jpeg;base64,/9j/4AAQ..."`.
7. **Denial-of-Wallet Oversized String**: Admin sends `title` of 500 characters (`> 120`) or `caption` of 2,000 characters (`> 300`).
8. **Path ID Poisoning**: Admin attempts `create` at `/gallery_photos/../../../etc/passwd` or 200-char junk document ID.
9. **Client-Spoofed Timestamp**: Admin sends a forged past/future `createdAt` timestamp not equal to `request.time`.
10. **Immortal Field Mutation on Update**: Admin attempts to modify `createdAt` or `createdBy` on an existing `/gallery_photos/{photoId}` document.
11. **Arbitrary Config Document Creation**: Admin tries to create `/donasi_config/secret` instead of singleton `/donasi_config/public`, or sets `gallerySheetCsvUrl: "https://evil.com/phish.csv"`.
12. **Privilege Escalation on `/admins/{uid}`**: Signed-in user attempts to create `/admins/{theirUid}` with `{ role: "admin", createdAt: SERVER_TIME }`.
