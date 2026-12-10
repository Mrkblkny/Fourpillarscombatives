# Master Task Register — Four Pillars Combatives

The durable list of every open request, decision and blocker for the main
website (`Mrkblkny/Fourpillarscombatives`) and the Online Training Academy
(`Mrkblkny/Four-Pillars-Online-Training-`). **Read this first when resuming
work after any interruption.** Update it in the same change as the work.

- Last updated: **2026-12-10** (retrospective audit, see
  [`audit/2026-12-10-retrospective-audit.md`](audit/2026-12-10-retrospective-audit.md)).
- Mirrors: project file `audit/MASTER_TASK_REGISTER.md` and project memory
  `four-pillars-task-register.md`.
- Approval gates (always): no expenses, pricing changes, payment activation,
  refunds, production deploys or merges without Mark's explicit approval.
  Merging to `main` in either repo deploys to production.

Status: **OPEN** (work can proceed) · **IN PROGRESS** · **OWNER** (only Mark
can clear it) · **PROPOSED** (needs Mark's yes before work) · **DONE**
(verified, with evidence).

## Resume point
1. T-02/T-03: Academy PR #95 (section photos and readable section tags),
   380/380 tests, build and local browser check passed. Waiting on Mark's OK
   to merge (merge = production deploy).
2. Docs PR #38 on the main site (this register and the audit). Docs only, no
   deploy. Waiting on Mark's review.
3. Everything else open is OWNER or PROPOSED below.

## Open items

| ID | Item | Source (date) | Status | Next action |
|----|------|---------------|--------|-------------|
| T-01 | Emergency Medical curriculum card needs a photo. Mark said "Put a picture there"; it shows a drawn cross because no supplied image fits. | Redesign thread (Dec 5) | OWNER | Mark uploads a wide shot of a tourniquet or CPR drill on a training partner; then swap it in (homepage + Academy). |
| T-02 | Academy dashboard and library closer to the members-area mockup ("Members area guide" is the primary guide). Only the photo welcome card was built on Dec 5; the mockup's photo section tiles were not. | Redesign thread (Dec 5, coordinator relay 15:33 "use the mockup as the target for both") | OWNER | Built in Academy PR #95 (Dec 10). Needs Mark's OK to merge. |
| T-03 | Bug found in audit: Academy library section tags ("SECTION 01" etc.) render muted text on gold, close to invisible. | Audit of Dec 5 screenshots (Dec 10) | OWNER | Fixed in Academy PR #95. Needs Mark's OK to merge. |
| T-04 | Academy lesson viewer layout from the mockup (overview / key points / drills / notes tabs, resources sidebar, previous/next). New layout, not built. | Redesign brief §11 (Dec 5) | PROPOSED | Propose to Mark after T-02 is reviewed. Must not add new completion rules. |
| T-05 | Mark to look at the live Academy on his phone and report anything off (we cannot see the signed-in Academy from here). | Redesign thread (Dec 5 15:17) | OWNER | No reply recorded. |
| T-06 | Merge Academy PR #93 (signed-in QA per role, practice-purchase checklist). | Academy thread (Dec 3) | OWNER | Mark's OK to merge. |
| T-07 | Create QA logins and the `qa-production` GitHub environment secrets (FREE, MEMBER, ADMIN). | Academy thread (Dec 3); issue #78 | OWNER | Mark, ~15 min; steps in that thread. |
| T-08 | Stripe test-mode practice purchase (Founding $199.99, VIP $449.99, one test refund) on the TEST site. | Academy thread (Dec 3) | OWNER | After T-07; runbook `docs/test-mode-purchase-check.md` in PR #93. |
| T-09 | Update the TEST sandbox branch `vip-sandbox-only-20261106` (about 50 commits behind). | Academy thread (Dec 3) | PROPOSED | Needs Mark's OK. |
| T-10 | Move Kitchen Pal's Worker `taverton-whats-for-dinner` out of the shared Cloudflare account. Verified still present on Dec 10. | Project chat (Dec 4) | OWNER | Done from the Kitchen Pal project, not here. Never touch it from Four Pillars. |
| T-11 | Close outdated Academy draft PRs #4 and #12 (old "325 seats / $35 per month" pricing). PRs #14 and #16 are sandbox-only. | Academy recommendations (Dec 3) | PROPOSED | Mark's yes. |
| T-12 | Turn on encrypted daily backups (built, switched off). | Academy recommendations (Dec 3) | PROPOSED | Mark's yes; free local option documented in the Academy repo. |
| T-13 | Mississippi sales-tax permit for online sales (repo notes say none yet). | Academy recommendations (Dec 3) | OWNER | Mark to check with his accountant. |
| T-14 | Authentic media: instructor photo, class footage, seminar gallery; remaining shot-list photos (group class, instructing, private lesson, seminar, online, portrait). | Issue #25; `redesign/PHOTO_SHOT_LIST.md` (Dec 5) | OWNER | Mark supplies photos with permission. |
| T-15 | Contact form delivery test (one labeled test inquiry). | Roadmap (Dec 3) | OWNER | Mark approves and confirms receipt. |
| T-16 | Search tools baseline (Search Console, Business Profile, GA4, Bing) and Rich Results validation of structured data. | Roadmap (Dec 3) | OWNER | Mark grants access or shares reports. This workspace cannot reach the live site. |
| T-17 | Breadcrumb structured data on Women's Self-Defense, Private Lessons, Personal Training, Seminars. | Roadmap (Dec 3) | OPEN | Small PR when next touching those pages. |
| T-18 | Master-plan docs not yet present: `SECURITY.md`, `TESTING.md`, `SEO_CHECKLIST.md`, `CONTENT_ROADMAP.md` (plan says consolidate rather than duplicate). | Master plan (Dec 3) | OPEN | Add short, fact-based files or fold into existing docs. |
| T-19 | Taverton companion apps section. | Redesign brief §15; Mark (Dec 5): apps not public yet | ON HOLD | Only when Mark says an app is released, with his description and link. |
| T-20 | Gamification (points, ranks, leaderboards) seen in ShivWorks screenshots. | Coordinator relay (Dec 5) | PROPOSED | Proposal only; not built unless Mark asks. |
| T-21 | The coordinator was cut off by a usage limit on Dec 8 13:24 UTC with no visible message from Mark before it. Its own transcript is not readable from a thread. | Project chat (Dec 8) | OWNER | Ask Mark whether he sent anything Dec 6–9 that never got an answer. |

## Done since December 5, 2026 (verified Dec 10)

| ID | Item | Evidence |
|----|------|----------|
| D-01 | Functionality inventory, photo shot list, preservation report | `docs/redesign/`; identical copies in project files |
| D-02 | Redesign released, main site | PR #36 merged 5bf27a0 (Dec 5 15:12); deploy + live browser audit workflows succeeded; Worker `fourpillarscombatives` modified Dec 5 15:39 |
| D-03 | Redesign released, Academy | PR #94 merged 2e42883 (Dec 5 15:13) |
| D-04 | Approved palette | Tokens in `assets/fpc-design.css` and Academy `src/fpc-theme.css`; recorded in `AGENTS.md` |
| D-05 | Theme selector shared across site and Academy | `fpc-theme` key in `assets/theme.js` and Academy `src/theme-choice.js` |
| D-06 | "Request Free Intro Lesson" wording | 15 buttons across all 11 pages; no "Free Local Intro" left |
| D-07 | Prices $65 / $75 / $85, household minimum $65 | PR #37 (aedb40c); no $95, $900, $1,140 or $570 left in pages; savings math checked; README updated; Mark confirmed $65 minimum |
| D-08 | Community preview real photo; Awareness card photo | PR #37 |
| D-09 | Companion apps left out, noted on roadmap | No app names in any page; `ROADMAP.md` Later |
| D-10 | Stale docs corrected (CHANGELOG, ROADMAP, checklist, inventory prices) | Audit docs PR, Dec 10 |
