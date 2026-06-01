# Security Specification - BeachFlow

## Data Invariants
- A `LogEntry` or `DayNote` can only be created/read/updated by the user who owns the parent `users/{userId}` document.
- The `userId` in the path must match `request.auth.uid`.
- Timestamps and IDs must be validated.
- All writes must match the schema defined in `firebase-blueprint.json`.

## The Dirty Dozen Payloads (Rejection Targets)
1. **Identity Spoofing**: Attempt to write to `users/different-uid/logs/2026-05-10` while authenticated as `user-1`.
2. **Shadow Field Injection**: Attempt to create a `LogEntry` with an extra field `isAdmin: true`.
3. **Invalid ID**: Attempt to create a document with ID `../../etc/passwd`.
4. **Type Poisoning**: Sending `isPaid: "yes"` (string) instead of `true` (boolean).
5. **State Skipping**: (Not applicable yet, no complex workflow, but maybe setting terminal states).
6. **Self-Promotion**: User trying to update their own `User` document to add permissions they shouldn't have.
7. **PII Leak**: Unauthenticated user trying to read `users/user-1`.
8. **Malicious Strings**: Sending a 2MB string as a `note` text.
9. **Unverified Email**: Writing data with an account that hasn't verified their email.
10. **Query Scraping**: Attempting a collection group query or blanket list without filtering by owner.
11. **Future Date Injection**: (If applicable) setting `date` to a year 3000.
12. **Orphaned Write**: (Not applicable here as everything is under user subcollections).

## Test Cases (Expected Denied)
- `get(/users/attacker/logs/2026-01-01)` -> DENY
- `create(/users/victim/notes/2026-01-01, {text: "Hacked"})` -> DENY
- `create(/users/me/logs/2026-01-01, {..., ghostField: true})` -> DENY
- `update(/users/me/logs/2026-01-01, {date: "2027-01-01"})` -> DENY (Immutability check)
