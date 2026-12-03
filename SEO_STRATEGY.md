# SEO strategy — main website

SEO is a high priority and ongoing. This file applies the owner's plan
([`docs/master-plan/SEO_AND_MARKETING.md`](docs/master-plan/SEO_AND_MARKETING.md))
to this repository. Last updated December 3, 2026.

**Rule:** never record or claim search volumes, rankings or traffic that were
not taken from a named tool on a stated date.

## Current technical baseline (from source, December 3, 2026)
| Item | Status |
|---|---|
| Unique titles and descriptions (≤180 chars) | All 11 pages, tested |
| Canonical URLs (extensionless) | All 11 pages, match sitemap |
| `sitemap.xml` | 11 pages + `/online-training/` |
| `robots.txt` | Allows all, links sitemap |
| Open Graph title, description, image | All 11 pages |
| Structured data | `LocalBusiness` on home; `Service` on 4 service pages; `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage` + `BreadcrumbList` on 6 pages |
| Legacy URL redirects | Permanent redirects in `_redirects` (tested) |
| Analytics | GA4 with a confirmed-inquiry `generate_lead` event |

Not yet measured: Search Console coverage and queries, Core Web Vitals,
backlinks, local pack visibility. These need owner access to the tools.

## Audience and areas
- **Local:** Pearl, Jackson Metro, Brandon, Flowood, Ridgeland, Madison, Rankin
  County, Central Mississippi. Confirm which areas are genuinely served before
  naming them on the site. No city doorway pages or fake locations.
- **Online academy:** national and worldwide learners for online self-defense,
  situational awareness and Eskrima. Handled mainly in the online training
  repository, which has its own public page metadata.

## Seed keywords (unverified demand)
Local: self-defense classes Pearl MS, martial arts Jackson MS, women's
self-defense Mississippi, private self-defense lessons, Eskrima training
Mississippi, self-defense seminars, combatives training.
Online: online self-defense training, online Eskrima, self-defense for
beginners, online situational awareness course.
Validate with Search Console query data before building content around them.

## Priorities
1. Get Search Console and Bing Webmaster access, submit the sitemap, record a
   dated baseline (impressions, clicks, top queries, indexed pages).
2. Review the Google Business Profile for accurate name, phone, service area,
   hours and website link.
3. Validate structured data in the Rich Results Test after release.
4. Add an educational articles section with original, owner-reviewed content
   and internal links to the matching service pages.
5. Add authentic photos with descriptive alt text (issue #25).
6. Measure Core Web Vitals with PageSpeed Insights and fix real problems.

## Review rhythm
- Weekly: Search Console errors, broken links, new inquiries.
- Monthly: compare with the baseline, update this file and `ROADMAP.md`.
