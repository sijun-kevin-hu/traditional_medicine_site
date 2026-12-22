# 和养笔记 · Harmony Notes

A bilingual Chinese medicine and culture publication. The name and starter content are provisional.

## Run locally

```sh
npm ci
npm run dev
```

Open the URL printed by Astro. Chinese lives at `/zh/`, English at `/en/`. The unconfigured site includes three sample article pairs and stays out of search indexing. Newsletter signup requires a configured Cloudflare Pages Function.

```sh
npm run check
npm run build
npm run preview
```

Read the [PRD](docs/PRD.md), [roadmap](docs/ROADMAP.md), [project status](PROJECT.md), and [deployment guide](docs/DEPLOYMENT.md).

## Authoring

After creating an approved Sanity project, copy `studio/.env.example` to `studio/.env` and configure the project ID and dataset. Then run:

```sh
npm --prefix studio ci
npm run studio
```

Copy the root `.env.example` to `.env` and set the same Sanity project/dataset to render published articles. Use only a read-only token if the dataset is private. The Studio has Chinese fields, draft autosave, image upload, a private article preview and publishing. English translations are separate documents.
