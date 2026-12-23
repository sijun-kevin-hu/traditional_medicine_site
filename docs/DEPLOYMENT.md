# Provider configuration and launch

These steps connect the local implementation to approved service accounts. No services have been provisioned.

## Sanity

1. Create a project and production dataset with a plan approved by the owner. Use Sanity's authenticated Studio and invite only the author's account and any approved administrator.
2. Set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` (see `studio/.env.example`). Start the Studio locally with `npm run studio`. Add the Studio's actual origin under API CORS settings and enable credentials for it. Do not allow wildcard credentialed origins.
3. Publish the author singleton and an article using the Chinese UI. The translation key must match between Chinese and English versions. Use unique slugs within each language.
4. Deploy the separate Studio with `npm --prefix studio run deploy` once the project, hostname and access permissions are confirmed. Studio displays draft previews internally, protected by Sanity authentication. Confirm mobile editing, image uploads and published/unpublished states with the author.
5. Set root build variables `SANITY_PROJECT_ID`, `SANITY_DATASET` and `SITE_URL`. If the dataset is private, configure a read-only `SANITY_READ_TOKEN` in the build environment. Public site queries use published perspective and fresh non-CDN responses.

## Cloudflare Pages and GitHub

1. Create a GitHub repository and connect it to Cloudflare Pages after owner approval. Set framework to Astro, build command `npm run build`, output directory `dist`, project root to this repository, and Node 22 or newer.
2. Set the Sanity build variables and production `SITE_URL` to the final HTTPS domain. Do not use localhost in production.
3. Set up production & preview environments separately. Configure a Cloudflare Pages deploy hook for the production branch.
4. Configure a Sanity webhook for the production dataset. Select create, update and delete. Use GROQ filter `_type in ["article", "author"]`, exclude drafts and versions, and target the private Pages deploy hook URL. Store the URL only in provider settings.
5. Verify builds after publish, edit and unpublish. Confirm translated article routes, canonical metadata, sitemap and that draft content does not appear publicly.

References: [Cloudflare Pages deploy hooks](https://developers.cloudflare.com/pages/configuration/deploy-hooks/), [Sanity webhooks](https://www.sanity.io/docs/content-lake/webhooks), [Sanity Studio localization](https://www.sanity.io/docs/studio/localizing-studio-ui).

## Resend newsletter

1. Verify an approved sending domain and create a dedicated newsletter segment.
2. Create a Resend API key suitable for managing contacts. Store `RESEND_API_KEY` and `RESEND_NEWSLETTER_SEGMENT_ID` as Cloudflare Pages Function environment secrets. Never add them to public build variables or source.
3. The endpoint `POST /api/subscribe` checks consent, email, origin and a honeypot before creating contacts. Existing globally unsubscribed contacts remain unsubscribed. Use Resend Broadcasts to send manually with unsubscribe links. Review bot protection/rate limits and a confirmed re-subscription workflow before public launch.
4. Test a real signup, duplicate signup, unsubscribe, and failure. Configure ignored `.dev.vars` for local testing and run `npm run preview:pages` to build and serve the site with its Pages Function at `http://localhost:8788`.

References: [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/get-started/), [Resend contacts](https://resend.com/docs/api-reference/contacts/create-contact).

## Launch checks

- Approval of publication name, bio, credentials, article(s), translations, images, references, and privacy language.
- Real provider integrations, secure Studio access, webhook deployments and newsletter behavior confirmed.
- Check the site's mobile experience and actual canonical URLs with the production domain.
- Build succeeds with source content. Starter sample content is excluded whenever Sanity is configured.
