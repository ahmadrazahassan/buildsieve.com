# Decisions

## 2026-10-28 Build all phases in one pass

- Decision: build the complete site now instead of stopping after each phase.
- Reason: the owner asked for the complete website in one go.
- Risk: brand, color, logo and score weights were chosen provisionally without owner approval. All of them live in `site.config.ts`, `app/globals.css`, `components/logo.tsx` and `lib/facts.ts` and can be changed in one place.
- Revisit: at the owner's review.

## 2026-10-28 Stack (versions checked live with `npm view`)

Next.js 16.4.3 (Turbopack, Cache Components on), React 19.3.0, Tailwind CSS 4.3.3, TypeScript 5.9.3, Zod 4.6.7, nuqs 2.10.2, Fuse.js 7.5.0, cmdk 1.1.1, lucide-react 1.62.0, Vitest 5.0.5, Node 24.16.0, pnpm 12.15.0.

- Content Collections not used. Instead `scripts/build-content.ts` parses YAML with `yaml`, validates with Zod `strictObject`, runs the guards and writes `.generated/content.json`. Reason: one fewer dependency, no silent skips or stale cache (pitfall in Section 4.2), errors fail the build. Revisit if content volume grows past a few hundred files.
- Vendor data is stored inside each tool file (`vendor:` block) instead of separate vendor files. Revisit when two tools share a vendor.
- `motion`, react-hook-form, Radix and shadcn/ui not installed: CSS covers the motions, and there are no forms yet. Add them when forms or complex menus arrive.
- `dynamicParams` is not available with Cache Components, so `proxy.ts` rewrites unknown slugs to a path without a route. Verified: unknown URLs return 404.
- Tailwind preflight copied to `app/preflight.css` with system font stacks removed; default theme reset (`--color-*: initial` etc.).
- `@fontsource-variable/inter` 5.3.0 and `@fontsource-variable/google-sans-flex` 5.3.2 used only as the source of the Latin WOFF2 files, which are copied into `app/fonts` and loaded with `next/font/local`. Licenses copied next to them.

## 2026-10-28 Primary color: petrol `#0E7490`

From the three candidates in the brief. Deep green `#0B7A5C` was rejected because it is too close to the positive green used for pros. Contrast (WCAG 2.x), all checked with `lib/contrast.ts`:

| Pair | Ratio |
| --- | --- |
| white on primary `#0E7490` | 5.36 |
| white on primary hover `#0B5A70` | 7.75 |
| primary on bg `#F1F1F1` | 4.74 |
| primary on tint `#E3EFF3` | 4.57 |
| white on ink `#191919` | 17.58 |
| muted `#5C5C5C` on bg | 5.92 |
| positive `#1E7A3A` on white | 5.38 |
| negative `#B42318` on white | 6.57 |
| on-ink muted `#A3A3A3` on ink | 6.97 |

## 2026-10-29 Official vendor logos

Downloaded one official mark per vendor from the vendor's own website, docs site or brand page (sources and dates in `docs/LOGOS.md`), unmodified, stored in `public/logos`. SVGs were checked for scripts and event handlers (none) and are only rendered through `<img>`, which does not run SVG scripts. Replit's main site sits behind a bot check, which we did not try to bypass; its mark comes from docs.replit.com. Revisit: replace app icons with press-kit wordmarks where vendors publish them.

## 2026-10-29 Every outbound vendor link goes through /go/[slug]

- Decision: all "Visit" buttons link to our own `/go/[slug]?from=&pos=` redirect, whether or not an affiliate program exists. The route answers 307 to the affiliate URL when a link in `content/affiliate-links` is active and the `affiliateLinks` flag is on, otherwise to the vendor's website without tracking. Unknown slugs go to the home page, and targets only come from content data, so the route cannot be used as an open redirect.
- Affiliate URLs are written to `.generated/affiliate-links.json`, which only the route handler imports. Page HTML never contains them.
- The "Affiliate link" label and `rel="sponsored nofollow noopener"` appear only when that tool's click can earn a commission; other buttons use `rel="nofollow noopener"`.
- Change from the brief: the brief falls back to the profile for inactive slugs. The owner asked that vendor links always go through the site's redirect, so a visitor who clicks "Visit" still reaches the vendor.

## 2026-10-29 Base44 through Impact, sponsored banners

- First approved program: Base44 on Impact. `affiliateLinks` is on. The default link is the owner's vanity link `https://base44.pxf.io/X4jrz3` (Visit buttons); eight English text links from the Impact ads export are listed as `ads` in `content/affiliate-links/base44.yaml`. Non-English and seasonal ads were left out.
- The export contains only text links, no image creatives, so there was nothing image-based for Impact to host. Banners are our own components with Impact's own tracking links: `/go/base44?from=&pos=&ad=` answers 307 to the listed ad URL with `subId1=<place>-<slot>`, so Impact counts each click on its side and reports which slot converts. `ad` only selects from the list, and the build rejects ads on any domain other than the program link's, so the redirect cannot be pointed elsewhere.
- Banner links are plain `<a>` (no `next/link` prefetch, which would fire a tracked click), `rel="sponsored nofollow noopener"`, labeled "Sponsored" and "Affiliate link", and link to our Base44 profile. Copy uses only sourced facts and the computed cheapest price.
- Placement: home (3), category pages (2), tool profiles (sidebar card, plus a strip on other tools), alternatives, comparisons without Base44, best-for pages, guides and glossary. Not in comparison tables, the Finder, the cost calculator or legal pages, per Section 8. Scores, rankings and Finder results ignore them.
- Open: Base44's program terms on Impact are not yet logged (brand bidding, coupon and wording rules). The owner should read them before paid search.
- 2026-10-29: Base44's customer Terms of Service (updated June 22, 2026) were read. They contain no affiliate rules. Relevant to us: benchmarking the platform needs Base44's written approval, which fits our research-only method (we never run tests). Health and payment card data need a separate agreement, so no banner promotes the health use-case ad. Findings (refunds, auto-renewal, credit expiry, data license, arbitration) were added to the Base44 profile with the terms as source.

## 2026-10-29 Domain live, Vercel Web Analytics on

- buildsieve.com is registered by the owner and added to the Vercel project.
- `@vercel/analytics` 2.0.1 renders `<Analytics />` from the root layout behind the `analytics` flag, now on. It is cookieless, so it is not in the consent service list and no banner appears. The privacy policy names it with what it records.
- `indexing` stays off: the legal pages still show 15 open owner placeholders and the brief puts "switch indexing on" after launch content and lawyer review.

## 2026-10-28 Webflow left out of the first batch

webflow.com/pricing failed twice (timeout, then a header overflow error). Rather than publish a profile from memory, Webflow waits for the next research pass.

## 2026-10-28 Wix shows no price

The Wix plans page served to our location showed GST-inclusive prices and "USD prices displayed for reference only". Per the no-conversion rule, the profile shows no price and explains why; its price part of the score is 0.

## 2026-10-28 Contradictions named, not resolved

- Durable: plan cards show $25 and $49, the comparison table $22 and $41, with no label for billing. Card values stored, both named.
- v0: Plus shows "$30" next to "$90" with no label. $30 stored, both named.

## 2026-10-28 Affiliate links off

No programs approved, so no affiliate URLs exist yet. Superseded on 2026-10-29: buttons now go through `/go/[slug]`.

## 2026-12-04 pdfFiller added as the first PDF editor, with Awin

- Decision: the owner asked for a pdfFiller review with its logo and affiliate link. pdfFiller is a PDF editor, not an AI website or app builder, so it gets a new category, `pdf-editors`, with its own fact list (`lib/facts.ts`, written for PDF editors in general, not from pdfFiller's feature list) and a price ceiling of $30 a month (`lib/score.ts`, shown on /methodology).
- The existing rule stays: a category goes live only with five published profiles. Until then the category has no page and no navigation entry; the profile (/reviews/pdffiller and its pricing page) is reachable through search, the sitemap and direct links. Its alternatives page returns 404 and its Alternatives section is hidden, because there is nothing to list yet.
- Categories gain `builder` (default true). `pdf-editors` sets it to false, so its tools stay out of the Builder Finder, the home page "Builders we cover" row and count, "Highest Research Score", best-for lists and Base44 banners. The comparison tool lists only tools in live categories. `output` is optional and `documents` is a new build type, both for non-builder tools.
- Affiliate: Awin, advertiser 94003, link supplied by the owner and checked on 2026-12-04 (302 to pdffiller.com). Sub id goes in Awin's `clickref` parameter as `<place>-<slot>`. The How we make money page lists the partner and the privacy policy names Awin and Impact in the same commit.
- Open: the Awin program terms for pdfFiller (brand bidding, coupon and wording rules) are not yet logged. The owner should read them before paid search.
- Contradiction named, not resolved: the pricing FAQ promises full refunds "within 180 days of subscription cancellation", while the terms limit refund policies to first-time online self-service purchases. The profile states both and advises written confirmation.
- Revisit: when four more PDF editors are researched, the category page goes live automatically; check the home page and navigation wording ("builders") then.

## 2026-12-04 PDF editors category goes live with five profiles

- Added Sejda, Xodo, iLovePDF and Foxit PDF Editor to reach the five-profile threshold, so `/best/pdf-editors`, the Categories menu entry, alternatives and the comparison tool now include PDF editors.
- Picked by whether a US price could be verified from our location. Left out for now: Smallpdf (prices stayed as placeholders), Adobe Acrobat (the browser was refused), DocHub (blank pricing page), Nitro (euro prices only). Revisit with a US connection.
- Foxit: plan cards showed PKR. Its FAQ states US list prices "as of July 2026", so only PDF Editor+ ($159.99 per user a year) is stored, with a `pricingGap` naming what is missing. No conversion.
- Xodo: a limited-time 55% first-year discount on the Suite is stored as the intro price ($80.95 for year one) with the standard $179.88 renewal, which is exactly what the true cost model is for.
- Sejda: the $5 Web Week Pass does not renew and has no monthly term, so it is described in the review and `pricingGap` instead of being a plan.
- The fact `download_after_cancel` is relabeled "Files retrievable after you cancel": yes when files can be downloaded after canceling or when the vendor never holds them (Sejda, iLovePDF delete files within hours).
- Home page: "Builders by category" and its tab list show builder categories only; PDF editors appear in the hero category links and the Categories menu.
