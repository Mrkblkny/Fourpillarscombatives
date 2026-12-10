# Retrospective audit: December 5–10, 2026

Requested by Mark on 2026-12-10. Scope: every accessible conversation and work
session in the **Four Pillars Combatives** Claude project from 2026-12-05
through 2026-12-10, reconciled against both repositories, CI, Cloudflare and
project files. Open items are tracked in
[`../MASTER_TASK_REGISTER.md`](../MASTER_TASK_REGISTER.md) (IDs T-xx, D-xx).

## What was reviewed

| Source | Coverage |
|--------|----------|
| Project chat (Mark and the coordinator) | Every message, Dec 3 – Dec 10, read in full |
| Thread "Redesign the full website and members area" (Dec 5) | All 61 messages, including every coordinator relay and decision card |
| Thread "Recommend Online Academy improvements" (Dec 3) | Checked for activity after Dec 5: none. Open asks carried forward |
| Thread "Keep Four Pillars on its current accounts" (resolved Dec 4) | No activity after Dec 5. Open ask (Kitchen Pal Worker) carried forward |
| Threads "Apply the master plan", "Propose next website tasks" (Dec 3, resolved) | No activity after Dec 5 |
| Project memory | Redesign, accounts, master plan, instructor bio notes |
| Project files | `master-plan/`, `redesign/` (inventory, preservation report, shot list, 96 screenshots), all 53 uploads |
| Main site repo | Commits since Dec 4, open/closed PRs, issues, Actions runs, page source |
| Academy repo | Commits since Dec 4, open PRs, issues, dashboard and library source |
| Cloudflare (connector) | Worker list and last-modified times |
| Scheduled tasks | The Dec 8 usage-limit auto-continue task |

## Not accessible (not assumed empty)

- **Other Taverton Software projects**: Kitchen Pal, Studio & Operations,
  Marketing & Growth, Finance & Profitability, Future Applications, Official
  Website, Warrior Within, Performance Ready, the martial arts skills app and
  Kingdom Quest. They are separate Claude projects that this project cannot
  read. Any requests made there since Dec 5 must be audited from those
  projects.
- **The coordinator's own working transcript for Dec 8.** It was cut off by a
  usage limit at 13:24 UTC with no visible message from Mark before it (T-21).
- **The live site and signed-in Academy.** This workspace's network blocks
  fourpillarscombatives.com and pages.dev, so live checks rely on the GitHub
  Actions live audits and Cloudflare deploy records.
- **Supabase FPC projects** are not in the organization the Supabase connector
  can see.
- Conversations outside Claude projects (for example standalone chats or
  mobile sessions) are not readable from here.

## Date by date

### December 5, 2026 (Saturday)

**Requests, instructions and decisions found (in order):**
1. 13:32 Full redesign brief (public site, Academy, members area, community,
   admin), with mockups. Hard rule: preserve all functionality.
2. 13:34 Photo source decision: "Mix: mine plus stock gaps".
3. 13:35 theshivworksnetwork.com as style inspiration; 13:38 ShivWorks
   members-area screenshots; 13:38 "Members area guide" mockup = primary
   members-area guide.
4. 13:41 "I currently don't have any [photos]": shot list requested.
5. 13:44–13:52 Four uploads of AI-looking photos for hero, pillars, women's
   self-defense, focus mitts, knife.
6. 14:09 "I don't like the colors"; 14:10 palette proposal; "Do it".
7. 14:22 "Approved, keep going" on the revised palette.
8. 15:09 Button text "Request Free Intro Lesson".
9. 15:10 "Apps aren't ready for public yet".
10. 15:10 "Go live" (final approval for #36 and #94).
11. 15:30 "Fix this with an actual photo" (community/dashboard preview).
12. 15:30 Screenshots of empty Awareness and Emergency Medical cards.
13. 15:31 Prices to $65 / $75 / $85; 15:32 "Make sure you change those prices
    on the whole website".
14. 15:32 "Put a picture there" (curriculum cards).
15. 15:33 Members-area mockup sent again (target for both the public preview
    and the Academy).
16. 16:01 Household minimum $65: "No it's good".

**Completed and verified:** items 1–3 (inventory, design system, palette,
both themes, theme selector, all 11 pages, Academy restyle), 4 (shot list),
5 (photos placed, descriptive alt text), 6–7, 8 (15 buttons), 9 (no app
mentions; roadmap entry), 10 (#36 and #94 merged; deploy and live audit
passed), 11 (real photo), 13 (no old prices remain in pages; savings math
correct), 16. Evidence in the register (D-01 to D-09).

**Missed or partial:**
- Item 14: Awareness got a photo, but Emergency Medical got a drawn cross,
  not a picture, because no supplied image fits (T-01, needs Mark).
- Item 15 and the brief's members-area sections: only the dashboard's photo
  welcome card was built. The mockup's photo section tiles in the dashboard
  and library were dropped from the checklist without being reported (T-02).
- Bug introduced or left by the restyle: the library's "SECTION 01" tags are
  nearly invisible (muted text on gold) in the Dec 5 screenshots (T-03).
- Lesson viewer layout from the mockup was not attempted (T-04).
- Mark was asked to check the Academy on his phone; no answer recorded (T-05).
- Docs left stale after release: CHANGELOG said "not yet released", ROADMAP
  said "awaiting sign-off", the inventory listed the old prices as facts
  that must not change.

### December 6 and 7, 2026

No messages, commits, uploads, deploys or Actions runs in either repository.

### December 8, 2026

No message from Mark. The coordinator session was cut off by a usage limit
at 13:24 UTC while running; an automatic continue task was scheduled and
fired on Dec 10 at 04:03 UTC. What it was working on is not visible from
this thread (T-21). No commits or deploys.

### December 9, 2026

No messages, commits, uploads or deploys.

### December 10, 2026 (this audit)

Mark requested this audit at 04:12 UTC.

## Carried forward from before December 5 (still open)

PR #93 merge, QA logins and secrets, test-mode practice purchase, TEST branch
update, Kitchen Pal Worker move (verified still in the shared account on
Dec 10), old draft PRs, backups, sales-tax permit, issue #25 media, contact
form test, search tools baseline. See T-06 to T-18.

## Conflicting instructions reconciled (latest approved decision wins)

| Topic | Earlier | Latest (applies) |
|-------|---------|------------------|
| Colors | Master plan: keep current colors | Dec 5 redesign brief and approved revised palette |
| Group prices | $75 / $85 / $95 | $65 / $75 / $85 (Dec 5) |
| Household minimum | $75 | $65 (Dec 5, confirmed) |
| Intro button | "Request a Free Local Intro" | "Request Free Intro Lesson" (Dec 5) |
| Companion apps | Brief §15: add section | Dec 5: not public yet; leave out |
| GitHub separation | Dec 3 plan to move to an org | Dec 4: stay on the personal account |
| Cloudflare separation | Move Four Pillars out | Dec 3/4: Four Pillars stays; Kitchen Pal moves |
| Seminar pricing | Master plan price table | Dec 3: "contact for pricing" |
| Empty curriculum photo panels | Coordinator: collapse cleanly | Mark: "Put a picture there" |

## Corrective actions taken on December 10

1. Created the Master Task Register (this repo, project files, project memory).
2. Corrected stale docs: CHANGELOG release section, ROADMAP, development
   checklist, AGENTS resume rule, inventory prices.
3. Resumed T-02 and T-03: Academy PR #95 adds the mockup's section photos,
   fixes the photo scrim (it covered only the left 190 px), hides the logo
   watermark over photos, keeps cover titles readable in light mode, and makes
   the library section tags readable. 380/380 tests pass; build passes; local
   browser check in phone dark, desktop light and desktop dark. Not merged.
