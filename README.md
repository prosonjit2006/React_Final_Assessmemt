# Website Meta Tag Scraper

A small tool that scrapes a website's Open Graph / Twitter / basic meta tags,
lets you edit them, and shows a live preview of how the link will look when
shared on Facebook, Twitter, Discord, and Instagram — then lets you copy the
generated `<meta>` tags out.

Inspired by [opengraph.xyz](https://www.opengraph.xyz/).

**Live demo:** _add your deployed URL here_
**Repo:** _add your GitHub repo URL here_

---

## Features

- **URL input with validation** — only accepts a properly formed `http(s)://` URL before allowing a scrape.
- **Scrape on demand** — clicking "Check Website" fetches the target page server-side and extracts its `og:title`, `og:description`, `og:image`, `og:url`, `og:site_name`, Twitter fallback tags, and favicon.
- **Auto-filled editor** — the meta tag editor is pre-populated with the scraped data.
- **Live preview** — any edit made in the editor is reflected immediately in the preview tab (no re-scrape needed).
- **Copy meta tags** — one click copies a ready-to-paste `<meta>` tag block to the clipboard.
- **Multi-platform preview** — Facebook, Twitter, Discord, and Instagram preview cards, styled to resemble each platform's real link-preview layout.

## Tech Stack

| Layer                   | Choice                                            |
| ----------------------- | ------------------------------------------------- |
| Framework               | Next.js (App Router)                              |
| Language                | TypeScript                                        |
| Data fetching / caching | TanStack Query (`@tanstack/react-query`)          |
| Client state            | Zustand                                           |
| Styling                 | Tailwind CSS + shadcn/ui                          |
| Forms & validation      | React Hook Form + Zod                             |
| HTML parsing            | Cheerio (server-side, inside a Next.js API route) |
| HTTP client             | Axios                                             |

> The scrape happens through a Next.js API route (`/api/scrape`) rather than a third-party
> API, so there's no API key to manage and no client-side CORS issue when fetching
> arbitrary websites.

## Getting Started

### Prerequisites

- Node.js 18+
- npm (or yarn/pnpm)

### Setup

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd <repo-folder>

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

No environment variables are required — the scraper uses your own server-side
API route, not a paid third-party service.

### Scripts

```bash
npm run dev      # start the dev server
npm run build    # production build
npm run start    # run the production build locally
npm run lint     # run eslint
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx                 # main page — input, editor, generated tags, preview
│   └── api/scrape/route.ts      # server-side scraper (fetch + cheerio)
├── components/
│   ├── UrlInpput.tsx             # validated URL input + "Check Website" button
│   ├── MetaEditor.tsx            # editable fields, auto-filled from the scrape
│   ├── GeneratedMetaTags.tsx     # generated <meta> block + copy button
│   └── PreviewSection.tsx        # Facebook / Twitter / Discord / Instagram tabs
├── hooks/
│   └── useScrapeWebsite.ts       # TanStack Query mutation wrapping the scrape call
├── store/
│   └── useMetaStore.ts           # Zustand store — scraped + editable meta state
├── services/validation/
│   └── urlValidation.ts          # Zod schema for the URL input
├── lib/
│   └── generateMetaTags.ts       # builds the copyable HTML <meta> block
└── types/interface/
    └── scrape.interface.ts       # shared TypeScript types
```

## How It Works

1. You enter a URL. It's validated client-side (must be a well-formed `http(s)://` link) before submission is allowed.
2. On submit, a TanStack Query mutation POSTs the URL to `/api/scrape`.
3. The API route fetches the target page's HTML server-side and parses it with Cheerio, reading `og:*` tags first and falling back to `twitter:*` tags, then plain `<title>` / meta description / favicon.
4. The result hydrates the Zustand store, which auto-fills the editor.
5. Editing any field updates the same store, so the preview tab re-renders instantly with no extra request.
6. "Copy Meta Tags" serializes the current (possibly edited) fields into an HTML block and writes it to the clipboard.

## Known Limitations

- Some sites block server-side/bot requests (Cloudflare, etc.) — the scrape will return a clear error message rather than partial or fake data in that case.
- No caching layer on repeated scrapes of the same URL — fine for demo use; would add a short-TTL cache for production traffic.

## Deployment

Deployed on Vercel:

1. Push the repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. No environment variables needed — deploy as-is.
4. Vercel auto-detects the Next.js app and builds/deploys it.
