# Picsum Gallery in Next.js

A small Next.js application that lists images from the [Picsum Photos API](https://picsum.photos/) and shows the author's name when you click an image.

## What it does

1. **Image list** — the home page (`/`) fetches `https://picsum.photos/v2/list` on the server and renders a responsive grid of thumbnails.
2. **Author on click** — clicking a thumbnail navigates to `/images/[id]`, where the author's name is the page headline alongside a larger image.

## Stack

- **[Next.js](https://nextjs.org/) 16** (App Router) with React Server Components
- **React 19** + **TypeScript**
- **Node.js 23**
- **CSS Modules** (no styling framework — easy to read and extend)

## Getting started

```bash
nvm use            # picks up Node 23 from .nvmrc
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script           | What it does                                    |
| ---------------- | ----------------------------------------------- |
| `npm run dev`    | Start the Next.js dev server                    |
| `npm run build`  | Production build (also type-checks the project) |
| `npm run start`  | Run the production build                        |
| `npm run lint`   | Lint with ESLint (Next.js config)               |

## Architecture

```mermaid
flowchart LR
  U[User Browser] -->|GET /| H[Next.js Server]
  U -->|GET /images/:id| H
  H -->|Server Component<br/>fetch + cache| L[(lib/picsum.ts)]
  L -->|HTTPS| P[picsum.photos<br/>/v2/list]
  H -->|HTML + RSC payload| U
  U -->|next/image optimized<br/>image requests| P
```

- Pages are **Server Components** — data is fetched on the server and HTML streams to the browser; no client-side data fetching library is needed.
- `lib/picsum.ts` is the only place that knows about the Picsum API. Both pages call into it.
- Both pages call `getImages()` with the same limit, so Next.js's `fetch` cache (`{ next: { revalidate: 3600 } }`) deduplicates the underlying request between the home and detail pages within the revalidation window.
- Remote images are served through `next/image` after whitelisting `picsum.photos` in [`next.config.ts`](./next.config.ts).

## Sequence: viewing an image

```mermaid
sequenceDiagram
  actor User
  participant Browser
  participant Next as Next.js Server
  participant Lib as lib/picsum.ts
  participant Picsum as picsum.photos

  User->>Browser: Open /
  Browser->>Next: GET /
  Next->>Lib: getImages()
  Lib->>Picsum: GET /v2/list
  Picsum-->>Lib: PicsumImage[]
  Lib-->>Next: PicsumImage[]
  Next-->>Browser: HTML (gallery grid)

  User->>Browser: Click image
  Browser->>Next: GET /images/:id
  Next->>Lib: getImageById(id)
  Lib-->>Next: PicsumImage (cache hit)
  Next-->>Browser: HTML (author + full image)
```

## Project structure

```
.
├── app/
│   ├── layout.tsx              # Root layout: HTML shell, shared header + main container
│   ├── layout.module.css
│   ├── page.tsx                # Home → image list (Server Component)
│   ├── page.module.css
│   ├── globals.css             # Reset + design tokens (color, spacing, radius)
│   ├── not-found.tsx           # 404 (unknown image id)
│   ├── favicon.ico
│   └── images/
│       └── [id]/
│           ├── page.tsx        # Detail → shows author name
│           └── page.module.css
├── components/
│   ├── ImageCard.tsx           # Thumbnail card (wraps next/link)
│   ├── ImageCard.module.css
│   ├── ImageGrid.tsx           # Presentational grid
│   └── ImageGrid.module.css
├── lib/
│   └── picsum.ts               # getImages(), getImageById()
├── next.config.ts              # remotePatterns for picsum.photos
├── tsconfig.json
├── .nvmrc                      # 23
└── package.json
```

## Design choices

- **Server Components for data fetching.** No `useEffect`, no client-side loading spinners — the page arrives with data already rendered. Simpler code, faster first paint.
- **Single data module.** `lib/picsum.ts` is the only seam between the app and the Picsum API. Swapping the data source means editing one file.
- **`getImageById` reuses `getImages`.** Picsum's `/v2/list` is the endpoint the challenge calls out by name. Both pages issue the same fetch URL, so Next.js's `fetch` cache means the second call costs nothing within the revalidation window.
- **CSS Modules over a framework.** Zero extra dependencies and no framework-specific syntax to read — anyone with plain CSS knowledge can extend the styling on the fly.

