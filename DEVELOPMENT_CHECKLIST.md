# Development checklist — main website

Status of the master plan's checklist
([`docs/master-plan/IMPLEMENTATION_CHECKLIST.md`](docs/master-plan/IMPLEMENTATION_CHECKLIST.md))
for this repository. Mark an item done only with evidence. Last updated
December 10, 2026. Open items: [`docs/MASTER_TASK_REGISTER.md`](docs/MASTER_TASK_REGISTER.md).

Legend: ✅ verified · 🟡 partly done · ⬜ not started · 🔒 blocked on owner

## Phase 1 — Baseline
- ✅ Repository, branch and deployment mapping: `main` auto-deploys to the
  existing `fourpillarscombatives` Cloudflare Worker (`deploy-main-site.yml`);
  online training served from a separate repo at `/online-training/`.
- ✅ Page inventory: 11 pages (home, training, programs, lessons, pricing,
  women's self-defense, private lessons, personal training, seminars, about,
  contact); legacy URL redirects in `_redirects`.
- ✅ Every page has a title, meta description, canonical URL, Open Graph image,
  a main H1, skip link and language attribute (`tests/site-audit.mjs`).
- 🟡 SEO, accessibility and performance baseline: source checks pass; no dated
  Search Console, PageSpeed or ranking baseline recorded yet. 🔒 Needs owner
  access to search tools.

## Phase 2 — Quality and security
- ✅ Internal links, assets and fragments checked on every pull request
  (`audit-site.yml`).
- ✅ Visitor assistant guardrails and rate limits tested
  (`tests/assistant-audit.mjs`).
- 🔒 Real contact-form delivery not yet proven (needs a labeled test inquiry
  approved by the owner).

## Phase 3 — Website usability
- ✅ Clear calls to action on the homepage: free intro lesson and online
  training.
- ✅ Redesign released December 5, 2026 (#36, #37): both themes, theme
  selector, all 11 pages; deploy and live browser audit workflows passed.
- 🟡 Photos: owner-supplied images on the homepage and photo headers;
  Emergency Medical card still needs a photo. 🔒 Authentic photos, class
  footage and seminar gallery (issue #25).
- ⬜ Testimonials with permission.

## Phase 4 — SEO
- ✅ Sitemap and robots.txt list all public pages with canonical URLs.
- ✅ Structured data on all 11 pages (added for the last six on December 3,
  2026; parsed and checked by `tests/site-audit.mjs`). Released December 3,
  2026 (#34); Rich Results Test validation still pending.
- ⬜ Breadcrumb data on the four service pages that only have `Service` data.
- 🔒 Google Search Console, Business Profile, Bing Webmaster Tools and Bing
  Places review.
- ⬜ Keyword and competitor research with a dated baseline.

## Phase 7–8 — Content and recruitment
- ⬜ Educational articles section.
- ⬜ FAQ page.
- ✅ Seminar pricing: owner decided December 3, 2026 to keep "contact for
  pricing"; no seminar prices are published.

## Phase 9 — Release gate (every release)
- Run `node tests/site-audit.mjs` and `node tests/assistant-audit.mjs`.
- Confirm colors, logo, prices and branding unchanged unless approved.
- Owner approval before merging changes that deploy.
- After release, confirm the live browser audit workflow passes.

## Phase 10 — Ongoing
- Weekly: broken links, SEO errors, form and assistant checks.
- Monthly: review this checklist, the roadmap and the SEO strategy.
