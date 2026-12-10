# AGENTS.md — working rules for AI assistants and contributors

This file tells Claude (or any other assistant or contributor) how to work on the
Four Pillars Combatives main website. The owner's full requirements are in
[`docs/master-plan/`](docs/master-plan/MASTER_INSTRUCTIONS.md); read
`MASTER_INSTRUCTIONS.md` first. Where this file and the master plan differ, the
master plan and the owner's direct instructions win.

## What this repository is
- The public marketing website for https://fourpillarscombatives.com: 11 static
  HTML pages, shared assets in `assets/`, and a Cloudflare Worker in `worker/`
  (extensionless routes, visitor assistant endpoint).
- The Online Training Academy lives in a **separate** repository,
  `Mrkblkny/Four-Pillars-Online-Training-`, served at `/online-training/`
  through the routing Worker described in `ONLINE-TRAINING-ROUTING.md`. Do not
  move files between the two repositories.
- Keep this project separate from every other Taverton Software project.

## Deployment: a merge is a production release
`.github/workflows/deploy-main-site.yml` deploys to the live Cloudflare Worker on
every push to `main` that touches `*.html`, `assets/**`, `worker/**`,
`wrangler.toml`, `_redirects`, `_headers` or the audit scripts. **Merging a pull
request that changes those files publishes it.** Never merge without the
owner's approval. Documentation-only changes (`*.md`, `docs/**`) do not trigger
a deploy and are excluded from the published site by `.assetsignore`.

## Non-negotiable rules
- Keep the official logo unaltered. The owner requested a full redesign on
  December 5, 2026; its design system is `assets/fpc-design.css`. Owner-approved
  palette (Dec 5, 2026): near-black #0E0F10 / warm off-white #F6F3EC
  backgrounds, steel-gray secondary text, muted gold buttons (#C9A44C dark,
  #B8913A light) with black text, deep red #8E1B1B only for thin lines and
  small labels, olive #5B6140 only for the mission banner. Fonts: Barlow
  Condensed and Manrope. Use its tokens for every new style,
  support both themes, and keep the interface motion-free. Further major
  visual changes need owner approval.
- Do not invent prices, credentials, reviews, testimonials, policies, search
  data or test results. Prices on the site must match the owner-approved list
  in `README.md`. Seminars stay **"contact for pricing"** (owner
  decision, December 3, 2026); do not publish the master plan's seminar price
  table.
- No expenses, paid services, advertising or pricing changes without approval.
- Never commit secrets (Cloudflare, Formspree, Supabase, Stripe keys).
- Don't send real contact-form submissions or charge real cards when testing.
- Do not claim live verification when only local tests ran.

## Before you change anything
0. After any interruption, read `docs/MASTER_TASK_REGISTER.md` first: it holds
   every open request, owner decision and blocker. Update it with your work.
1. Read the page(s) you are changing and the related tests.
2. Run the checks below before and after your change.
3. Keep changes small and reviewable. Work on a branch and open a pull request.

## Checks
```sh
node tests/site-audit.mjs        # pages, links, metadata, structured data, redirects
node tests/assistant-audit.mjs   # visitor assistant answers and guardrails
node --check assets/site.js assets/assistant.js assets/assistant-knowledge.js worker/index.js
```
The browser audits (`tests/*.spec.mjs`) run in GitHub Actions; see
`.github/workflows/`.

## Themes
Every page loads a tiny inline `<head>` script that applies the saved theme
before paint, `assets/fpc-design.css`, and `assets/theme.js` (adds the
selector to the header). Colors come only from CSS custom properties; check
new work in both themes.

## Asset caching
Stylesheets and scripts use `?v=` query strings. When you change a shared CSS or
JS file, update the version string on every page; `tests/site-audit.mjs` checks
the expected value.

## Keep documentation current
Update these files in the same pull request as the work they describe:
`README.md` (business facts and setup), `ROADMAP.md` (priorities),
`DEVELOPMENT_CHECKLIST.md` (verified status), `CHANGELOG.md` (what changed),
`SEO_STRATEGY.md` (search work). Consolidate rather than adding duplicate files.
