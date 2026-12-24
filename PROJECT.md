# Project status

## Overview

Working name: 和养笔记 / Harmony Notes (placeholder pending owner approval).

Bilingual, author-led TCM publication using Astro 5, TypeScript, Tailwind CSS 4, Sanity Studio, Resend and Cloudflare Pages.

## Current milestone

Initial MVP is deployed on [Cloudflare Pages](https://traditional-medicine-site.pages.dev). Demo content is replaced by published Sanity data. GitHub repository is connected on the public `main` branch. Project checks passed on GitHub Actions. Sanity is connected to the public production dataset in the local environment. Studio authentication and publishing remain to be tested. Resend API access and the dedicated newsletter segment are configured locally. Official Cloudflare agent skills and the Codex Cloudflare MCP are installed, with OAuth verified. The Pages project is Git-connected to `main`; `wrangler.toml` is synchronized from the dashboard. Production newsletter secrets are configured. A Sanity webhook is enabled for published article and author changes. The Resend sending domain and live publishing verification remain pending.

## Implemented

- Chinese and English home, article library, article details, about and privacy pages.
- Article-first browsing with compact introductions, searchable topic groups, linked topic filters, estimated reading times, related articles, social sharing, references and disclaimers.
- Responsive ivory-and-jade editorial styling, consistent article cards, improved reading typography and generated local WebP imagery.
- Canonical URLs, article language alternates, Open Graph, structured article metadata, sitemap, robots and 404 page.
- Published-only Sanity content adapter, Chinese-first Studio with article and author schemas, draft preview, image uploads and language-specific article templates.
- Cloudflare Pages subscription function using Resend contacts and a dedicated segment, with consent, validation and localized feedback.
- [Provider configuration and launch guide](docs/DEPLOYMENT.md).

## Verification

- Astro type check and 16-page static build passed.
- GitHub repository and successful Project checks workflow verified at commit `96980b1`.
- Sanity Studio type check and production bundle passed with the configured Sanity project. Fixed a reserved reference-type naming conflict and verified with the Sanity CLI schema validator (zero errors and warnings). Fixed missing IDs for Chinese Studio navigation and preview views. Local checks validate the schema, serialize all four navigation panes, and verify each language filter and article template. The checks are included in the GitHub workflow for the next push. The public Sanity API returned an empty article collection, Astro successfully built 10 pages using live data, and credentialed CORS for the local Studio origin was verified.
- Redesigned library and homepage smoke tested at 1200px and 390px: topic groups, direct topic links, search and empty states, responsive width, article reading times and disclaimers passed.
- Initial browser smoke test passed at 390px: no horizontal overflow, image loading, category filters, search and empty state, matched translation link and article disclaimer. Desktop and Chinese mobile homepage visuals inspected.
- Resend authenticated successfully and the dedicated newsletter segment was verified by a read-only API request. The local Cloudflare Pages preview compiled and served the site, and rejected invalid newsletter requests with HTTP 400. The owner confirmed a successful local consent-based signup through the Pages preview. Duplicate signup, unsubscribe, and production signup remain to be tested.
- Newsletter request checks passed with mocked provider responses, including invalid input, missing credentials, cross-origin rejection, new contact creation, existing unsubscribe preservation and provider failure.
- Cloudflare Pages production deployment succeeded. Both language homepages and the sitemap returned HTTP 200 with the correct canonical domain, and the hosted newsletter endpoint rejected invalid input with HTTP 400.
- Resend production credentials were uploaded as encrypted Pages secrets. Sanity publishing webhook is enabled for create, update and delete events in production, filtered to article and author documents; draft and version triggers are disabled.
- Hosted Studio access, an author-approved publishing cycle, production signup/unsubscribe, and the email sending domain remain unverified.

## Decisions

- Chinese is the default language route. English and Chinese article documents publish independently and share a stable translation key.
- Static site generation handles reader pages. Cloudflare Pages Functions handle server-only newsletter requests.
- Sanity Studio is separate from the public site. Only invited author accounts may edit content.
- Demonstration content is clearly labeled, excluded from search engines, and automatically replaced by Sanity data when configured.
- The illustrative site artwork was produced with the built-in image generation tool and compressed to WebP. Asset prompts are recorded below.
- The owner created Sanity and Resend projects on the free-plan setup path. No paid plans or domains have been provisioned.
- Optional AI proofreading and translation are deferred until an author-reviewed draft workflow and provider costs are evaluated.

## Artwork

- `public/images/editorial.webp` — editorial photograph of a blank Chinese thread-bound notebook, jade tea bowl, linen, dried stems and filtered sunlight.
- `public/images/botanical.webp` — close-up of ginkgo leaves, botanical stems, handmade ivory paper and ceramic dish in soft sidelight.
- `public/images/notebook.webp` — cloth-bound journal, jade cup, stacked notebooks, linen and dark wood in afternoon light.

All prompts specified realistic premium editorial photography with a warm, muted palette, no typography, logos, people or branding, and landscape composition.

## Open launch inputs

Publication name and optional custom domain; author name, biography and credentials; author-approved article content and images; hosted Sanity Studio access and an author-approved published article; Resend production newsletter signup test and a verified sending domain for actual newsletter broadcasts. Configure bot protection and confirm real newsletter subscription, delivery, and unsubscribe before public launch.
