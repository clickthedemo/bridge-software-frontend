# Bridge frontend test handoff, January 1, 2027

## Test scope

- Use only the clickthedemo repositories and review branches. Never push to or modify dillon's repositories. Preserve unrelated local work. Do not merge into main or deploy to production.
- The user confirmed Render service `bridge-software-backend` is test-only even though its environment is labeled production; keep that setting. Vercel's public alias is also a user-confirmed test account. Supabase branch `vevfiwophiawyawmajeq` is dev; `msqxspzuykrbdkxdasle` is production and must remain untouched.
- Use the Playwright MCP for hosted browser checks. Use only dedicated synthetic dev accounts and tracked synthetic records. No external EIN/provider calls; reads of existing verification state are allowed. Do not contact real customers.
- No controlled email inbox is available. Real registration, confirmation, reset and invitation delivery remain BLOCKED. Do not disable confirmation or weaken authentication. The user specifically instructed not to retry or rephrase the previously auto-review-rejected contact-viewed mutation; in-app notifications and real email are separate results.
- No credentials, tokens, database export contents or signed upload URLs belong in handoff files, scripts, reports, Git or logs.

## Verified deployments

- [Frontend test alias](https://bridge-software-frontend.vercel.app/) served Vercel deployment `dpl_FKGuYrYcXDjwAWKNf6saXXa7TEna`, READY at `2d58c839af2eef17fab107215510923d494f3ce0` from `clickthedemo/bridge-software-frontend`, branch `review/local-qa-2026-12-30`. It includes the mobile fix originally tested on `961d3de4c43d4163e02a32bfcb2ac7f9634561f6`. The earlier logo and role checks used `69e8dcfbe6ce5927b8c5610f80d2c1e2c0dcddae`.
- [Backend test API](https://bridge-software-backend.onrender.com) remained live on manual Render deployment `dep-dcr4s4ec6qcc738fno8g` at `e2dac9f927bce8b5db7c6cfef17d62ab601090e0`. No backend deployment was requested or performed.
- Both are authorized test resources despite provider labels. Database checks targeted only Supabase dev `vevfiwophiawyawmajeq`. Later documentation commits are separate from the deployed revisions.

## Current QA status

- Milestone 5 remains open. The frontend report `docs/hosted-qa-2026-12-31.md` contains the matrix, measurements and evidence.
- Natural expiry passed on January 1. After the original access cookie expired at 07:52:52 UTC, the first identity request restored the same active retailer owner. The member feed and own profile remained accessible. Both other organizations and admin users returned 403. All six role sessions signed out successfully.
- A separate repeat session expired at 08:55:35 UTC. The exact observation time was missed. At 09:18 only the refresh cookie remained. The first protected check at 09:19 restored the identical user and permissions. Logout and subsequent denial passed. This adds to the earlier result.
- The deployed admin denial screen passed at 320, 375, 768, 1280 and 1440px. The ordinary member reached `/unauthorized` from `/admin/users`. The admin API returned 403.
- Hosted default-size pagination passed with 35 tracked synthetic fixtures. The transcript accurately records that this pass inserted synthetic EIN `verified` items/cases; independent cleanup confirmed zero rows remain in every fixed fixture prefix, and this approach must not be repeated. The backend returned 20,20,1 in name-asc and name-desc with 41 distinct slugs. The deployed UI loaded 20,40,41 and removed Load more. Cleanup removed all fixed-prefix fixture rows and the public baseline returned to six profiles. No email path was invoked.
- Hosted logo cleanup passed. Do not repeat deletion. The 12 older uploads are outside this QA scope. Email receipt and link workflows remain BLOCKED. Additional profile review, write restrictions and browser coverage remain open.
- The fallback business fix passed on the test alias at 320, 375 and 1440px. The effective business now retains saved and edited values on reselection. Switching businesses or organizations loaded the correct contact. Three outside-member reads returned 403 and three mismatched organization/business reads returned 404 without data. No hosted contact writes occurred. The temporary organizations, memberships and businesses were removed and verified absent.
- All local Chromium suites passed (213 passes and one intentional skip). Regression tests include late responses, mismatched records, explicit edits and exact save payloads. The browser fixtures now answer session reads and match the actual accessible labels.

## Frontend checks and follow-up

- The one-line `.auth-card h1` wrapping fix eliminated an 8px overflow measured at 320px. No CSS injection was used for the deployed retest. The earlier temporary browser check was separate.
- Fresh checkouts on Node 24.20.0/npm 11.19.0 and Node 22.22.0/npm 10.9.4 passed plain npm ci, type checking, 124 integration tests, three build-info tests and build. Lint produced 10 warnings and zero errors. The lockfile update changed only transitive `js-yaml` 4.3.2 to 4.3.3. Full and production `npm audit` now report zero findings.
- Community's stale live-contract copy was replaced in pushed source commit `ef9922a0a66d8ce7652dba85bbe387c69f706db6` and deployed from clean descendant `8a334a37f40e3821353876cb235d1382082288ef`. Vercel team/project: `greencubes` / `bridge-software-frontend`. Deployment `dpl_J1mrKYeiHeW5xnr3QBQ9itXnvw8e` at `bridge-software-frontend-188dnsovm-greencubes.vercel.app` is Ready and aliases `https://bridge-software-frontend.vercel.app`. Browser verification shows `Review build · sample news and promotions; published member posts are labeled as yours`. Public build-info exposed `commitSha: null`, so source mapping is the clean deployed worktree/HEAD, not build-metadata proof.
- Supabase dev branch access is restored for `vevfiwophiawyawmajeq` through parent project `msqxspzuykrbdkxdasle`. Migration dry-run reports up to date and migration history matches. Hosted profile lifecycle remains blocked by signed-out browser/auth state: `/my-profile` returned identity 401. Needed input is dedicated synthetic organization-owner and platform-admin email/password pairs, or an authenticated browser session for those roles. No real account, email or EIN/provider call was made.
- The backend handoff contains the four retired logo paths and recovery details. Verification evidence scanning is specified in the integration contract. Technical confirmation remains pending and no logo-specific sign-off was located. The scanner and required verdict check are missing. See the QA report for the proposed private staging and release flow.
- Local teardown of `bridge_logo_qa_20261231` and `bridge_logo_restore_20261231` remains BLOCKED. The expected local engine and port 54322 could not be found. No databases were deleted.
