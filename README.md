# DellType — Marketing Site

Production landing site for DellType ("AI Agents That Move Your Business Forward"),
built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Stack

- **Next.js 15** (App Router, Server Components by default)
- **TypeScript** (strict)
- **Tailwind CSS** with CSS-variable design tokens (light + dark)
- **Framer Motion** for subtle, reduced-motion-aware animation
- **next-themes** for persisted theme switching

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (next/core-web-vitals) |

## Deployment

The app is a standard Next.js 15 project — no static `export`, so hosts run
`next build` and serve it. Node **20+** (`.nvmrc`, `engines.node`).

### Environment variables

| Key | Scope | Required | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | recommended | Canonical URLs, sitemap, robots, OG tags. No trailing slash. |
| `CONTACT_WEBHOOK_URL` | server | optional | Endpoint the `/contact` form POSTs to. Unset → form shows an honest "not delivered" state. |

Set these in the host dashboard (see `.env.example`). Redeploy after changing them.

### Vercel

Zero-config. Import the repo → Framework preset **Next.js** is detected →
add the env vars → Deploy. `vercel.json` pins the framework and commands.
CLI: `npm i -g vercel && vercel` (preview) / `vercel --prod`.

### Netlify

`netlify.toml` sets the build command and Node version; Netlify auto-installs
`@netlify/plugin-nextjs`, which handles SSR/ISR, redirects, headers, and the
Image CDN. Import the repo → add the env vars → Deploy. Do **not** set a
publish directory — the plugin manages output.
CLI: `npm i -g netlify-cli && netlify deploy` / `netlify deploy --prod`.

### Other hosts (future)

Any platform that runs Node can host it: `npm ci && npm run build && npm run start`
(defaults to port 3000). Works on a container/VM, AWS Amplify, Render, Railway,
Cloudflare (via `@opennextjs/cloudflare`), or a self-managed Node server behind a
reverse proxy. Point `NEXT_PUBLIC_SITE_URL` at the live domain.

## Architecture

```
src/
├── app/                 # Routes, metadata, sitemap/robots/manifest, OG image
├── components/
│   ├── animations/      # Reveal, CountUp (client)
│   ├── layout/          # ThemeProvider, ThemeToggle, PageHeader
│   ├── navigation/      # Navbar, Footer, forms
│   ├── sections/        # Landing-page sections
│   └── ui/              # Design-system primitives + icons
├── data/                # Static content (agents, testimonials, pricing, …)
├── lib/                 # constants, metadata factory, utils
└── types/               # Shared TypeScript types
```

### Rendering & performance

All marketing pages render statically (no per-request work), so the site is served
from the CDN and scales to large traffic spikes with negligible server load.
Client JavaScript is limited to the navbar, theme toggle, scroll reveals, count-up
metrics, and the two forms. Forms validate locally; wiring them to an isolated API
route/queue is left as a deployment step so dynamic load scales separately.

### SEO

- Per-route metadata via `createMetadata()` (`src/lib/metadata.ts`)
- Canonical URLs, Open Graph, Twitter cards, generated OG image
- `sitemap.xml`, `robots.txt`, web manifest
- Organization JSON-LD on the homepage
- Semantic landmarks and a single `<h1>` per page

### Theming

Design tokens are HSL CSS variables in `globals.css` for both themes. `darkMode:
"class"` is driven by `next-themes` with `system` default and persistence.
