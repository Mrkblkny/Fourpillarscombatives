# Redesign preservation report (December 5, 2026)

Covers both draft pull requests on branch `claude/project-thread-myl3mt`:
the public website (`Mrkblkny/Fourpillarscombatives` PR #36) and the Online
Training Academy (`Mrkblkny/Four-Pillars-Online-Training-`). Nothing is live.
Both need the owner's final approval before merge, and a merge of the website
PR is a production deploy.

## Website: before and after (compared with `main`)

| Page | Element ids | Links | Forms | Title, description, canonical, structured data | Prices |
|---|---|---|---|---|---|
| Home | 18 → 22, none removed | all kept | 0 → 0 | unchanged | unchanged |
| About | 3 → 4, none removed | all kept | 0 → 0 | unchanged | unchanged |
| Contact | 20 → 21, none removed | all kept | 1 → 1 (same Formspree form) | unchanged | unchanged |
| Group Classes | 11 → 11 | all kept | 0 → 0 | unchanged | unchanged |
| Personal Training | 6 → 6 | all kept | 0 → 0 | unchanged | unchanged |
| Pricing | 17 → 18, none removed | all kept | 0 → 0 | unchanged | unchanged |
| Private Lessons | 6 → 6 | all kept | 0 → 0 | unchanged | unchanged |
| Programs | 3 → 3 | all kept | 0 → 0 | unchanged | unchanged |
| Seminars | 7 → 7 | all kept | 0 → 0 | unchanged | unchanged |
| Curriculum | 8 → 8 | all kept | 0 → 0 | unchanged | unchanged |
| Women's Self-Defense | 3 → 3 | all kept | 0 → 0 | unchanged | unchanged |

The only links that changed are the five retired stylesheets, which
`assets/fpc-design.css` replaces. URLs, redirects (`_redirects`), headers,
the Worker, the visitor assistant logic, `site.js` behavior and seminar
"contact for pricing" are unchanged. The new "at a glance" cards repeat
prices and contact details that are already on the same page.

## Academy: before and after (compared with `main`)

| File | Element ids | Links | Change |
|---|---|---|---|
| `index.html` (sales page, login, member area) | 220 → 220 | 18 → 18 | theme slot added to header |
| `admin/index.html` | 189 → 189 | 7 → 7 | theme slot added to header |
| `community/index.html` | 83 → 83 | 6 → 6 | theme slot added to header |

JavaScript changes are limited to importing `fpc-theme.css` and the theme
selector (`src/theme-choice.js`). No API call, access check, entitlement,
Stripe, Supabase or Turnstile code changed. Colors in the three stylesheets
were converted to shared design tokens; success greens and black shadows were
left as they were.

## Test results (local, December 5, 2026)

- Website: `tests/site-audit.mjs` PASS (11 pages, 577 internal URLs and
  assets); `tests/assistant-audit.mjs` PASS; `tests/local-menu.spec.mjs` 6/6;
  no sideways scrolling on any page at 320 px.
- Academy: `npm test` 378/378; `e2e/mock-login.spec.mjs` 22/22 (fictional
  accounts, intercepted endpoints, no real data or payments); production
  build succeeds.
- Automated text contrast scan of the Academy sales page, login, dashboard,
  library, account, updates, community and admin login in both themes: no
  failures after fixes.
- Not verified: the live site and the Cloudflare previews cannot be reached
  from the build environment, and signed-in checks against real accounts wait
  on the QA logins described in the Academy's `docs/signed-in-mobile-qa.md`.

## Screenshots
Every website page and every Academy screen, phone and desktop, dark and
light: `/mnt/project-files/redesign/screenshots/2026-12-05-rollout/` in the
project files, with overview sheets one folder up.

## Open items
- Taverton companion apps section: needs each app's status, description and
  link from the owner before it is built, so nothing unreleased looks released.
- Photos still needed: awareness, emergency medical, seminar group, online
  training and an instructor portrait (`PHOTO_SHOT_LIST.md`).
- Proposed, not built: curriculum photo tiles in the Academy (waiting on the
  two missing section photos), bookmarks surfaced on the dashboard, and any
  gamification.
- Possible existing issue, not changed: `.assetsignore` excludes `*.txt`, so
  `robots.txt` may not be served on the live site.

## Rollback
- Before release: close the pull requests. Nothing is live.
- Website after release: `git revert -m 1 <merge commit>` on `main`; the
  deploy workflow republishes the previous design.
- Academy after release: revert the merge commit on `main`; Cloudflare Pages
  rebuilds the previous version. A saved `fpc-theme` value is harmless to the
  old design, which ignores it.
