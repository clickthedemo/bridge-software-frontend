# Bridge frontend test handoff, January 1, 2027

## Test scope

- Use only the clickthedemo repositories and review branches. Never push to or modify dillon's repositories. Preserve unrelated local work. Do not merge into main or deploy to production.
- The user confirmed Render service `bridge-software-backend` is test-only even though its environment is labeled production; keep that setting. Vercel's public alias is also a user-confirmed test account. Supabase branch `vevfiwophiawyawmajeq` is dev; `msqxspzuykrbdkxdasle` is production and must remain untouched.
- Use the Playwright MCP for hosted browser checks. Use only dedicated synthetic dev accounts and tracked synthetic records. No external EIN/provider calls; reads of existing verification state are allowed. Do not contact real customers.
- No controlled email inbox is available. Real registration, confirmation, reset and invitation delivery remain BLOCKED. Do not disable confirmation or weaken authentication. The user specifically instructed not to retry or rephrase the previously auto-review-rejected contact-viewed mutation; in-app notifications and real email are separate results.
- No credentials, tokens, database export contents or signed upload URLs belong in handoff files, scripts, reports, Git or logs.

## Verified deployments

- [Frontend test alias](https://bridge-software-frontend.vercel.app/) served Vercel deployment `dpl_J9xd3VBXLHWKQTZJbCynqv5XSXrf`, READY at `961d3de4c43d4163e02a32bfcb2ac7f9634561f6`. The Git source was `clickthedemo/bridge-software-frontend` on `review/local-qa-2026-12-30`. The earlier logo and role tests used `69e8dcfbe6ce5927b8c5610f80d2c1e2c0dcddae`.
- [Backend test API](https://bridge-software-backend.onrender.com) remained live on manual Render deployment `dep-dcr4s4ec6qcc738fno8g` at `e2dac9f927bce8b5db7c6cfef17d62ab601090e0`. No backend deployment was requested or performed.
- Both are authorized test resources despite provider labels. Database checks targeted only Supabase dev `vevfiwophiawyawmajeq`. Later documentation commits are separate from the deployed revisions.

## Current QA status

- Milestone 5 remains open. The frontend report `docs/hosted-qa-2026-12-31.md` contains the matrix, measurements and evidence.
- Natural expiry passed on January 1. After the original access cookie expired at 07:52:52 UTC, the first identity request restored the same active retailer owner. The member feed and own profile remained accessible. Both other organizations and admin users returned 403. All six role sessions signed out successfully.
- A separate repeat session expired at 08:55:35 UTC. The exact observation time was missed. At 09:18 only the refresh cookie remained. The first protected check at 09:19 restored the identical user and permissions. Logout and subsequent denial passed. This adds to the earlier result.
- The deployed admin denial screen passed at 320, 375, 768, 1280 and 1440px. The ordinary member reached `/unauthorized` from `/admin/users`. The admin API returned 403.
- Default pagination passed with 41 isolated synthetic results. The SQL and service returned 20, 20 and 1. The deployed UI consumed those responses at 320px ascending and 1440px descending with the normal limit of 20 and correct cursors. Live dev had only six visible profiles, so its multi-page test used a reduced limit of 2. See the QA report for the distinction.
- Hosted logo cleanup passed. Do not repeat deletion. The 12 older uploads are outside this QA scope. Email receipt and link workflows remain BLOCKED. Additional profile review, write restrictions and browser coverage remain open.
- Local mobile and desktop regression tests reproduced a fresh-profile bug. Selecting the already active fallback business clears the loaded private email. The suite also needs a session fixture and updated report-button and saving-state selectors. Diagnostic edits were temporary. See the frontend matrix for exact counts.

## Frontend checks and follow-up

- The one-line `.auth-card h1` wrapping fix eliminated an 8px overflow measured at 320px. No CSS injection was used for the deployed retest. The earlier temporary browser check was separate.
- Frontend integration passed 123 tests and build-info passed three. npm 11.19.0 rejected the clean install because the lockfile lacks two transitive entries. In a temporary copy with dependencies resolved separately, type checking passed and lint reported 10 warnings and zero errors. The committed lockfile is unchanged.
- Community's signed-out sample feed carries stale copy about the backend contract. Verify the remaining authenticated flows without contacting real accounts or sending email.
- The backend handoff contains the four retired logo paths and local recovery details. No malware scanner or verdict gate was found in the reviewed upload flow. Format validation alone does not show malware detection.
- Local teardown of `bridge_logo_qa_20261231` and `bridge_logo_restore_20261231` remains BLOCKED. The expected local engine and port 54322 could not be found. No databases were deleted.
