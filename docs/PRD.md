# Product requirements

## Purpose

Create a bilingual, author-led Traditional Chinese Medicine (TCM) publication where readers can discover accessible educational writing, subscribe for updates, and return for new articles. The author's name, biography, credentials, and final publication name will be confirmed before launch.

## Audience and experience

- Readers who prefer Simplified Chinese or English, including people unfamiliar with TCM terminology.
- The author's primary workflow is writing and editing Chinese articles from a phone or computer, with English translations reviewed before publishing.
- Visual identity uses ivory paper, muted jade, ink-like typography, botanical imagery, and spacious editorial layouts.

## MVP

| Feature | Acceptance criteria |
| --- | --- |
| Home | Featured article, recent articles, clear navigation and newsletter invitation in both languages |
| Library | Search titles and summaries; filter by category; responsive accessible controls and empty state |
| Article | Readable rich text, cover and inline images with alt text, source references, related articles, language counterpart, share action and disclaimer |
| About | Author biography and credentials supplied by the author; no invented credentials |
| Localization | `/zh/` and `/en/` routes, consistent navigation and metadata, switch to matching article when available; independent translation publishing |
| Newsletter | Consent-based subscription, email validation, provider-backed persistence, localized success/error feedback and unsubscribe support through Resend |
| Editorial studio | Invite-only Sanity authentication; Simplified Chinese UI and fields; rich text, image upload, draft autosave, draft preview, publish and edit |
| Discovery | Canonical URLs, hreflang, Open Graph, structured article metadata, sitemap and robots.txt |
| Publishing | Cloudflare Pages builds from GitHub; published content changes trigger a deploy hook; drafts stay private |

## Architecture

Astro and TypeScript statically generate the public site from published Sanity content. Tailwind CSS provides styling. A separate Sanity Studio provides authenticated authoring and a private draft preview. A Cloudflare Pages Function handles newsletter requests server-side using Resend. Sanity webhooks trigger Cloudflare deploys on article changes. Local demonstration content is clearly labeled and disabled for production builds connected to Sanity.

## Editorial and privacy principles

- Educational material only; no diagnosis, personalized treatment, or unsupported outcome claims. Every article includes a medical disclaimer and supports source references.
- No fabricated author credentials, patient stories or claims of medical expertise. Author verifies sources and translations before publishing.
- Public content reads use the published perspective. Drafts and provider credentials remain private. The newsletter stores only needed contact information and consent, with an unsubscribe mechanism.
- Optional AI proofreading/translation is a later enhancement to draft editing, with explicit author review and approval before publication.

## Out of scope

Paid memberships, comments, commerce, consultations, medical records and automatic AI publication. Paid service provisioning requires owner approval.

## Success measures

The author can publish an article independently; readers can navigate, search, switch language, share and subscribe; the public site remains fast and affordable; published changes appear after a successful build.
