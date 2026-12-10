# Roadmap — Four Pillars Combatives website

Last reviewed: December 10, 2026. Based on the owner's master plan
([`docs/master-plan/`](docs/master-plan/MASTER_INSTRUCTIONS.md)) and a review of
this repository. Detailed status lives in
[`DEVELOPMENT_CHECKLIST.md`](DEVELOPMENT_CHECKLIST.md).

Items marked **Owner** need a decision or access from the owner before work can
finish.

## Now
- **Master Task Register.** Every open request, decision and blocker since
  December 5, 2026 is tracked in
  [`docs/MASTER_TASK_REGISTER.md`](docs/MASTER_TASK_REGISTER.md). Read it
  first when resuming work.
- **Full website and members area redesign** (owner request, Dec 5, 2026).
  Released December 5, 2026 (#36, #37; Academy #94). Remaining: Emergency
  Medical curriculum photo (**Owner** to supply), and bringing the Academy
  dashboard, library and lesson viewer closer to the owner's members-area
  mockup (in progress in the Academy repo).
- **Structured data on every page.** Done in source for About, Contact, Group
  Classes, Pricing, Programs and Curriculum (WebPage + BreadcrumbList). Needs
  validation in Google's Rich Results Test after release.
- **Project documentation.** AGENTS, ROADMAP, checklist, changelog and SEO
  strategy added.
- **Authentic training media** (issue #25): instructor photo, class footage,
  seminar gallery. **Owner** to supply photos and video with permission.

## Next
- **Contact form delivery check.** Send one clearly labeled test inquiry and
  confirm it reaches the inbox. **Owner** to approve and confirm receipt.
- **Search tools baseline.** Confirm access to Google Search Console, Google
  Business Profile, Google Analytics (GA4 is already on the site), Bing
  Webmaster Tools and Bing Places; submit the sitemap and record a dated
  baseline. **Owner** to grant access or share reports.
- **Breadcrumb structured data** for the remaining service pages (Women's
  Self-Defense, Private Lessons, Personal Training, Seminars).

## Later
- **Educational articles** (situational awareness, choosing a self-defense
  school, what to expect at a first class, benefits and limits of online
  training). Needs an articles section and owner review of each article.
- **FAQ page** built from the approved visitor-assistant answers.
- **Testimonials** with written permission only.
- **Privacy, terms and safety/liability pages** if the owner confirms they are
  needed; wording must come from or be approved by the owner.
- **Taverton companion apps section** (Warrior Within, Performance Ready, a
  skills app, Kitchen Pal). Not part of the 2026 redesign: the owner said on
  Dec 5, 2026 the apps are not ready for the public. Add only when he says an
  app is released, with his description and link.
- **Newsletter signup** if the owner approves a provider.
- **Core Web Vitals and image review** once PageSpeed Insights data is
  available for the live site.

## Owner decisions
- **December 5, 2026:** Full redesign approved and released ("Go live").
  Palette approved (see `AGENTS.md`). Group memberships $65 / $75 / $85 per
  month, household minimum $65. Free intro buttons read "Request Free Intro
  Lesson". Photos: owner's images plus stock for gaps; never describe them as
  real students or the real gym. Companion apps stay off the site until
  released.
- **December 4, 2026:** Four Pillars stays on its current GitHub account and
  Cloudflare account; Kitchen Pal's Worker moves out (Kitchen Pal project).
- **December 3, 2026:** Seminar pricing stays "contact for pricing" on the
  website. The master plan's per-person seminar table is for internal
  reference only and is not published.

## Online Training Academy
Tracked in its own repository (`Mrkblkny/Four-Pillars-Online-Training-`).
Open items there include five-role signed-in QA in a TEST environment
(issue #78) and Supabase leaked-password protection review.
