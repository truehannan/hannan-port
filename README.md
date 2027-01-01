<div align="center">
  <h1>Manifest Portfolio</h1>
  <p>
    <strong>Manifest-driven personal portfolio template built with React, TypeScript, and Vite</strong>
  </p>
  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript" alt="TypeScript 5.8" />
    <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite" alt="Vite 7" />
    <img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License" />
  </p>
</div>

## Overview

A dark-themed portfolio where **every piece of personal content lives in JSON manifests** instead of being hardcoded inside components. Fill in the manifest files, drop your assets in `public/`, and the site renders itself: hero, bio, socials, work experience timeline, GitHub contribution graph, ventures (projects), and blogs.

### Features

- **Manifest-driven content** — hero profile, bio lines, community cards, socials, contact copy, nav links, footer quote/timezone, and SEO all come from `src/manifest/*.manifest.json`
- **Work Timeline** — expandable experience cards rendered from `experience.manifest.json`
- **Ventures gallery** — featured/all venture cards with stats, badges, sponsor icons, and tech stacks from `ventures.manifest.json`
- **Blog system** — card listing from `blogs.manifest.json`; internal posts render registered React components, external posts link out
- **GitHub Calendar** — contribution graph wired to the username in the site manifest
- **Runtime SEO** — title, description, Open Graph, Twitter card, canonical URL, and JSON-LD are injected from the manifest; `index.html` stays neutral
- **Click Spark** — canvas-based particle effect on click
- **Text Selection Toolbar** — copy, share, and search on text selection
- **Dark Theme** — custom scrollbar, glassmorphism, and a consistent design system
- **Responsive** — fully adaptive from 350px to ultrawide

## Tech Stack

| Category      | Technologies                             |
| ------------- | ---------------------------------------- |
| **Framework** | React 19, TypeScript 5.8                 |
| **Build**     | Vite 7                                   |
| **Routing**   | React Router v7                         |
| **Styling**   | CSS (co-located, no framework)          |
| **Icons**     | react-icons (mapped to manifest keys)    |
| **Fonts**     | Figtree, JetBrains Mono                  |
| **Deploy**    | Vercel                                   |

## Make It Yours

Everything personal is in `src/manifest/`:

| File                          | Controls                                                                                       |
| ----------------------------- | ---------------------------------------------------------------------------------------------- |
| `site.manifest.json`          | Name, username, email, location, canonical URL, SEO tags, avatar/QR paths, hero bio lines, "currently building" badge, social links, community cards (X / Discord style), contact copy, navbar links, footer quote + timezone, and daily avatar decorations |
| `experience.manifest.json`    | Work experience timeline entries (company, role, dates, status, logo, links, bullet points)      |
| `ventures.manifest.json`      | Ventures shown on the home page (`"featured": true`) and the `/ventures` page                    |
| `blogs.manifest.json`         | Blog listing cards. `type: "internal"` posts must be registered in `src/pages/blogs/registry.ts`; `type: "external"` posts link straight out |

Types for every field are documented in `src/manifest/types.ts`. Icon fields reference keys mapped to `react-icons` components in `src/manifest/icons.ts` — add a mapping there before using a new icon key in a manifest.

### Assets to replace

- `public/images/profile/avatar.jpg` — hero avatar
- `public/images/profile/qr-code.webp` — QR shown when toggling the avatar
- `public/images/ventures/*.webp` — venture banners (paths come from the ventures manifest)
- `public/blog/images/*` — blog card images (paths come from the blogs manifest)
- `public/og/og-image.png` — social sharing image (path/absolute URL from the site manifest `seo.ogImage`)
- `public/images/decorations/*` — daily avatar decorations (list lives in the site manifest)
- `public/robots.txt` and `public/sitemap.xml` — replace `https://your-domain.com` with your domain

### Adding an internal blog post

1. Create `src/pages/blogs/MyPost.tsx` using the blog components (`BlogTitle`, `BlogParagraph`, …).
2. Register it in `src/pages/blogs/registry.ts` under a slug.
3. Add a `"type": "internal"` entry with that slug to `blogs.manifest.json`.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- [pnpm](https://pnpm.io/) >= 8

### Installation

```bash
git clone <your-repo-url>
cd <repo>
pnpm install
```

### Development

```bash
pnpm dev
```

Starts the dev server at [http://localhost:3000](http://localhost:3000).

### Build

```bash
pnpm build
```

Produces optimized output in the `dist/` directory.

### Preview

```bash
pnpm preview
```

### Lint

```bash
pnpm lint
```

## Environment Variables

The site works without any environment variables. Optionally copy `.env.example` to `.env` to override the daily decoration image with `VITE_DECORATION_IMAGE`.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── blogs/           # Blog post components
│   ├── calendar/        # GitHub contribution calendar (manifest username)
│   ├── contactMe/       # Contact section (manifest socials)
│   ├── experience/      # Work experience timeline (manifest items)
│   ├── footer/          # Footer with manifest quote + clock
│   ├── heroSection/     # Hero/profile section (manifest profile + bio)
│   ├── loading/         # Loading screen
│   ├── navbar/          # Navbar with manifest links
│   ├── sectionTitle/    # Section title with decorations
│   ├── ventures/        # Venture cards and listings (manifest data)
│   └── textSelection/   # Text selection toolbar
├── manifest/            # THE place for your content
│   ├── types.ts         # Manifest field documentation
│   ├── icons.ts         # Icon key -> react-icons mapping
│   ├── seo.ts           # Runtime SEO from the site manifest
│   ├── index.ts          # Typed manifest loader + helpers
│   └── *.manifest.json  # site / experience / ventures / blogs
├── pages/               # Route-level page components
│   ├── blogs/           # Blog listing, post page, internal posts + registry
│   ├── home/            # Home page
│   └── notFound/        # 404 page
├── App.tsx              # Root component with routing + SEO bootstrap
├── App.css              # Global app styles
├── index.css            # CSS variables and resets
└── main.tsx             # Application entry point
```

## Routes

| Route             | Page                                                         |
| ----------------- | ------------------------------------------------------------ |
| `/`, `/home`      | Home (hero, experience, featured ventures, contact, footer)  |
| `/ventures`       | All ventures                                                 |
| `/blogs`          | Blog listing                                                 |
| `/blogs/:slug`    | Internal blog post (via the registry)                        |

## Deployment

The project is pre-configured for [Vercel](https://vercel.com/):

1. Push to a GitHub repository.
2. Import the project in Vercel.
3. Deploy — `vercel.json` handles SPA routing and asset caching headers.

## Use This as a Template

Replace the manifest JSON files and the `public/` assets listed above before publishing your copy. The MIT license covers the repository's code; it does not automatically grant rights to reuse bundled images or third-party assets. Verify asset permissions before publishing.

## Contributing

Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
