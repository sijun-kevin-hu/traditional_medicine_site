# Implementation roadmap

## Phase 0 — Plan and foundation

- [x] Document product requirements, project status and engineering guidelines.
- [x] Set up Astro, TypeScript, Tailwind CSS and reproducible package scripts.
- [x] Establish localized editorial designs, routes and shared components.

## Phase 1 — Public reading MVP

- [x] Implement home, article library, search, category filters, article detail and about pages in both languages.
- [x] Implement accessible navigation, newsletter UI, medical disclaimers and social sharing.
- [x] Add canonical metadata, language alternates, article schema, sitemap, robots and 404 handling.
- [x] Validate static builds and responsive behavior.

## Phase 2 — Authoring and newsletter

- [x] Add Sanity article and author schemas, Simplified Chinese Studio configuration and authenticated preview.
- [x] Read published article data and support independent language variants with stable translation identifiers.
- [x] Add a server-only Pages Function for Resend contacts with explicit consent and localized feedback.
- [x] Document provider setup, environment variables and required access configuration.

Local implementations are complete and provider-backed checks remain pending until accounts are configured.

## Phase 3 — Publication and launch

- [ ] Owner confirms name, domain, biography, credentials, articles, references, privacy notice, and imagery.
- [x] Connect GitHub and verify CI.
- [x] Connect the Sanity production dataset locally and verify published-content reads and local Studio CORS.
- [ ] Verify authenticated Sanity editing and publishing, then deploy the Studio.
- [x] Configure the Resend API key and newsletter segment locally, verify API access, and serve the signup form through a local Pages preview.
- [x] Deploy Cloudflare Pages on its free `pages.dev` subdomain, link GitHub, synchronize Wrangler settings and configure production newsletter secrets.
- [ ] Configure a verified Resend sending domain for newsletter broadcasts.
- [x] Create a production-only Sanity publishing webhook and Cloudflare deploy hook.
- [ ] Restrict hosted Sanity Studio access to invited authors and verify its credentialed origin.
- [ ] Verify real publish/update/unpublish, newsletter subscription/unsubscribe, mobile Studio editing and production SEO.
- [ ] Launch after owner review.

## Future enhancements

Optional AI-assisted proofreading and translation with author approval, publication analytics, and monetization foundations. No paid features will be added without approval.
