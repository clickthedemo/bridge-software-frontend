# Bridge test QA handoff — 2026-12-31

Work is paused at the user's request. Do not deploy anything during this handoff. Milestone 5 is not complete. See the backend `docs/HANDOFF.md` for the full recovery, migration, synthetic fixture and cleanup details; `docs/hosted-qa-2026-12-31.md` contains the broader QA matrix.

## Test targets and restrictions

- Frontend https://bridge-software-frontend.vercel.app/ is at `69e8dcfbe6ce5927b8c5610f80d2c1e2c0dcddae`; backend https://bridge-software-backend.onrender.com is at `e2dac9f927bce8b5db7c6cfef17d62ab601090e0`. Both are user-confirmed test resources despite provider environment labels. The backend Render deployment ID is `dep-dcr4s4ec6qcc738fno8g`.
- Dev Supabase branch is `vevfiwophiawyawmajeq`; production `msqxspzuykrbdkxdasle` must remain untouched. Use clickthedemo review branches only; never modify or push to dillon repositories. Do not merge into main. Use Playwright MCP for browser checks.
- Skip external EIN/provider calls; existing-state reads are allowed. Use only tracked synthetic dev fixtures and accounts. Do not contact real customers. Real email receipt remains BLOCKED until a controlled inbox is available; do not weaken confirmation settings. The user explicitly said not to retry or rephrase the rejected contact-viewed mutation.
- Preserve unrelated modified `public/build-info.json` and untracked `AGENTS.md`; do not commit them inadvertently. The QA report and this handoff are untracked. Do not include credentials, tokens, database export contents or signed upload URLs in files, screenshots, logs or Git.

## Completed and pending

The dev member-feed and logo lifecycle migrations are applied. Backend commit `e2dac9f` implements database-coordinated logo claims and reference guards, retained-version and pending-upload protection, retryable Storage API deletion, and durable tombstones. The pre-apply dry run proposed only the logo migration; its history row and privileges were verified. No additional migration is known pending, although no post-apply dry run was run. A protected pre-migration dev export was restore-tested locally and does not include Storage bytes.

Final local backend verification: type-check passed, 324 tests passed and 2 opt-in live suites were skipped. Eight database files passed (243 planned assertions); a separate two-transaction concurrency regression passed. Hosted logo upload, replacement, preview and removal succeeded; a separate unreferenced object was deleted by the live worker, a retained-version object was protected, and cross-organization logo read and removal returned 403. Signed-upload expiry, eventual cleanup of two images and scanning remain unverified. A queried Render warning/error log window was empty; this is not proof that no errors occurred.

The natural-expiry Playwright session remains in tab 1, isolated context `qa-expiry-observe`, with original access-cookie expiry **2026-12-31 13:08:14 UTC** (18:38:14 India time). If that exact context survives, check it only after expiry and verify refreshed identity and permissions. Otherwise start a new observation and mark the earlier attempt NOT TESTED. Prior deliberate cookie removal and invalid-refresh tests are separate and do not prove natural expiry. Do not change shared expiry settings.

## Fixture cleanup and handoff

The tracked synthetic logo organization is `da71cc01-1111-4111-8111-000000000001`; its profile is `da71cc03-1111-4111-8111-000000000003`. Two actual signed-upload fixtures remain protected until 14:46:15 and 14:46:57 UTC on 2026-12-31. One is referenced by a retained synthetic version, the other is unreferenced. After expiry, verify retained-version preservation and unreferenced cleanup, then remove only the test-owned version and fixture records and verify Storage cleanup. A second direct-upload synthetic object was awaiting its cleanup retry at 12:55:40 UTC. The backend handoff records the exact IDs, object basenames, safe cleanup order and local disposable databases. Use Storage API for deletion; never delete Storage metadata directly. Do not report fixture cleanup complete until verified.

Update the hosted QA matrix with observed results, real-email blockers and any remaining gaps. Preserve other existing business data and reusable fixtures.
