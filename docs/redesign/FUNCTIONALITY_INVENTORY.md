# Redesign baseline: functionality inventory (December 5, 2026)

This is the "before" record for the full website and members area redesign Mark
requested on December 5, 2026. It lists what exists today so every item can be
checked off again after the redesign. Status column meanings:

- **Exists** — found in the code and covered by an existing automated check, or read directly in the code.
- **Not present** — Mark's brief lists it, but it does not exist today. Treated as a *proposed enhancement*, not something to restore.
- **Unverified** — exists in code but could not be exercised from this workspace (live data, signed-in sessions, payments).

Source of truth: `main` of `Mrkblkny/Fourpillarscombatives` at `f2ae514` and
`main` of `Mrkblkny/Four-Pillars-Online-Training-` at `5b77c3e`.

## 1. Baseline checks (before any change)

| Check | Result |
|---|---|
| Main site `node tests/site-audit.mjs` | PASS (11 pages, 574 internal URLs/assets, metadata, redirects) |
| Main site `node tests/assistant-audit.mjs` | PASS |
| Training app `npm test` (Node test runner) | PASS, 378 of 378 |
| Training app `npm run build` (Vite, 3 entry points) | PASS |
| Live site reachability from this workspace | Not reachable (outbound proxy blocks it); live checks run in GitHub Actions |
| Signed-in checks | Not possible yet: QA logins and `qa-production` / `qa-test` secrets are not set up (training repo PR 93) |

## 2. Public website (`fourpillarscombatives.com`)

Static HTML on a Cloudflare Worker (`fourpillarscombatives`), extensionless URLs.
Merging to `main` deploys to production.

### Pages and routes

| URL | File | Main sections (H1/H2) |
|---|---|---|
| `/` | index.html | Hero "Self-defense is more than fighting"; How do you want to train (4 paths); Experience behind the training; four pillars band; What we teach (7 service cards); Online training (public beta, 3 steps, five sections panel); Learn together/train together (community); Avoid the fight; Firearm doesn't replace fighting skills; Pricing (3 memberships + drop-in, 4-class pass, family discount, private lesson); Five sections, one purpose (expandable details); Train where life happens; Start where you are + Google review excerpts; Visitor FAQ (8 questions); closing CTA |
| `/lessons` | lessons.html | Group classes and pricing; class calendar (`#class-calendar`, month view JS); memberships (`#group-memberships`); private and small group lessons |
| `/pricing` | pricing.html | All prices; `#live-video`; online training prices loaded from the live training API |
| `/womens-self-defense` | womens-self-defense.html | Prevent/Respond/Escape; four ways to book |
| `/private-lessons` | private-lessons.html | Coaching; `#combat-sports` (boxing, Muay Thai, MMA, grappling); `#eskrima-private-lessons`; firearm section; rates; packages |
| `/personal-training` | personal-training.html | Cardio kickboxing and boot camps; one-on-one fitness coaching; rates |
| `/programs` | programs.html | All training options; available by request |
| `/training` | training.html | Curriculum: five sections; `#close-range-and-firearms`; `#combat-sports-vs-self-defense`; `#skill-is-perishable`; `#curriculum-skills`; how to study |
| `/seminars` | seminars.html | Bring FPC to your area; `#professional-training`; topics; hosting; contact-for-pricing (owner decision) |
| `/about` | about.html | Instructor (Mark): three decades of training, credentials wording rules |
| `/contact` | contact.html | Inquiry form (`#inquire`, Formspree), phone, email, good-to-know |
| `/online-training/*` | (training repo) | Proxied by Worker `fpc-online-training-router` to Pages `fpc-student-portal` |

**Pages in Mark's brief that are not separate pages today:** Live Video Lessons
(section `/pricing#live-video`), Combat Sports (section
`/private-lessons#combat-sports`), Get Started (nav button goes to
`/contact#inquire`), Registration and Student Login (live in the training app),
FAQ (homepage section `#visitor-faq` plus training app `#faq`), Privacy Policy
and Terms (no public pages exist; the mockup footers show links). Creating
separate pages for any of these is a proposed enhancement that needs Mark's OK
and must not break the current anchors.

### Redirects (`_redirects`)
29 permanent redirects for retired Wix-era URLs and blog posts, including
anchor targets on `/training` and `/private-lessons`. These anchors must keep
existing after the redesign. `site-audit.mjs` checks them.

### Shared features and scripts
| Feature | Where | Notes |
|---|---|---|
| Header with Training dropdown (8 links), Curriculum, Seminars, Online Training, About, Contact, Get Started | every page | `details.nav-dropdown`; mobile menu via `.menu-toggle` in `assets/site.js` |
| Member Login link | injected by `site.js` after Online Training | one login for Free, Member, Founding, VIP |
| Admin Login | footer only, never in nav | rule in site.js and AGENTS.md |
| Facebook icon in header and footer | every page | only social account on the site (no YouTube/Instagram links exist) |
| Online training ribbon (public beta) | every page except home | |
| Marketing source label | `site.js` | sessionStorage only, no cookies or IDs |
| Live training status/prices | `site.js` reads `/online-training/api/config` | shows only active tier price, safe fallback |
| Contact form | contact.html + `site.js` | Formspree `mljjagkr`, JS submit with HTML fallback, status messages, email fallback and copy button |
| GA4 lead event | `site.js` | loaded only after a successful inquiry, no personal data |
| Class calendar | lessons/pricing | month view of Monday/Wednesday classes, prev/next |
| Visitor assistant | `assets/assistant*.js`, Worker `/api/visitor-assistant` | guided answers; AI off unless `ASSISTANT_AI_ENABLED`; rate limited |
| TrustedSite badge | `cdn.ywxi.net` script on most pages | |
| Structured data | JSON-LD on every page | LocalBusiness and page types |
| SEO metadata | title, description, canonical, Open Graph on every page; `sitemap.xml`; `robots.txt` | |
| Security headers | `_headers` | nosniff, frame-ancestors self, HSTS, etc. |
| Skip link and `<main id="main">` | every page | |

### Business facts that must not change (from README.md)
Group classes Mon and Wed 5:30–6:50 PM; memberships $65 / $75 / $85 per
month (owner price change, Dec 5, 2026; were $75 / $85 / $95); drop-in $30;
four-class pass $100 (60 days); household discount up to $10/month ($65
minimum); private lessons $40/$150/$290/$420; semi-private
$65/$250/$490/$720; small group $90/$115; personal training $35/$140/$280/$420;
live video $25; seminars contact for pricing; phone 601-213-7419; email
info@fourpillarscombatives.com; Pearl, MS / Jackson Metro.

## 3. Online Training Academy (`/online-training/`)

Vite app with three entry points (`index.html`, `admin/index.html`,
`community/index.html`), Cloudflare Pages Functions under `functions/api/`,
Supabase (auth + database + storage), Stripe one-time checkout.

### Roles and access
| Role | How granted | Access (from `functions/_lib/access.js`, `section-access.js`) |
|---|---|---|
| Visitor | not signed in | public sales page, published free lesson previews |
| Free (registered) | free sign-up | free lessons, Community Events, opt-in Messages, Find Training Partners |
| Member (admin-assigned) | admin grant | sections the admin enables per student |
| Founding | Stripe one-time purchase + signed webhook | full core library, paid community |
| VIP | Stripe VIP purchase | Founding access + VIP lounge, VIP forum, quarterly written Q&A, video feedback |
| Admin | `ADMIN_USER_IDS` allowlist checked server-side | admin dashboard, previews, moderation |

### Student app screens (`index.html`, `src/main.js`)
Public sales page (hero, three ways to start, five sections, membership cards
Free/Founding/VIP with live tier price, instructor, community benefits,
roadmap, FAQ, closing); account view (sign in, register, password reset,
new password form, Turnstile bot check); dashboard with member navigation:
**Dashboard** (welcome, resume/next session, free start guide, training
status, five sections progress, recommended next, library highlights, what's
new, upcoming events, community card), **Training Library** (search, filter by
completed/not completed/video/PDF, progress bar, continue training, empty
state, lesson list by section incl. Eskrima and MMA & Combat Sports),
**Updates** (filter, mark read, mark all read, unread badge), **Community Hub**
link, **My Account** (summary, account settings, training and access,
in-app notification settings, name/profile/privacy, support requests form),
mobile bottom navigation, sign out.

Lesson features: YouTube video, PDF handouts (served through
`/api/lesson-pdf`), mark complete (`/api/progress`), saved video position
(`/api/video-position`), personal lesson journal/notes
(`/api/student-journal`).

**Not present today (proposed enhancements only):** bookmarks/favorites,
experience-level filters, separate course/module pages (lessons are grouped by
section), training history page, certificates.

### Community Hub (`community/index.html`, `src/community.js`)
Screens: Overview, Feed (discussions), Groups, Members, Messages (opt-in),
Partners (Find Training Partners), Events, Challenges, Videos (video feedback
requests), Profile, Admin (moderation). Photos in discussions with retention
rules; reporting; hidden discussions; VIP-only forum.

### Admin dashboard (`admin/index.html`, `src/admin.js`)
Tabs: **Overview** (training and membership status, quick actions, needs
attention: reports, student requests, video feedback; change history; backup
and recovery readiness; registration and membership growth; member activity;
Supabase connection check), **Payments** (enrollment monitoring, read-only
readiness), **Students** (directory with search, member access settings,
grants), **Lessons** (library editor, PDF upload/preview, lesson insights,
reorder), **Preview** (member experience preview by tier), **Updates**
(announcements), **Community** (video feedback inbox, reports, hidden
discussions, optional Facebook group links for paid and VIP).

### API endpoints
Public/member: `checkout`, `vip-checkout`, `stripe-webhook`, `config`,
`lessons`, `registered-lessons`, `lesson-pdf`, `progress`, `video-position`,
`student-journal`, `student-requests`, `updates`, `notification-preferences`,
`membership`, `member-access`, `member-activity`, `marketing-visit`, `portal`,
`community`, `community-hub`, `community-media`, `vip-community`.
Admin (all server-checked): `access`, `attention`, `change-history`,
`community`, `connection`, `lesson-insights`, `lessons`, `marketing-funnel`,
`me`, `member-activity`, `member-grants`, `overview`, `payment-readiness`,
`pdf-preview`, `pdf-upload`, `recovery-readiness`, `reorder-lessons`,
`student-preview`, `students`, `updates`, `vip-community`.

The redesign changes **only HTML structure, CSS and presentation JavaScript**.
No endpoint, SQL, entitlement rule, Stripe setting or Supabase data is changed.

### Integrations
Supabase (prod and TEST projects), Stripe (live one-time Founding $199.99 tier
and VIP $449.99 tier, webhook), Cloudflare Turnstile, YouTube unlisted videos,
optional Facebook groups, encrypted offsite backup workflow, several live
verification workflows in GitHub Actions.

## 4. What could not be inventoried from here
- Live lesson count, course content and student records (Supabase production
  is not reachable from this workspace, and we should not read member data).
- Signed-in screens on the live site (needs the QA logins from PR 93).
- Email delivery (Supabase auth emails and Formspree), which needs a manual
  test by Mark.
