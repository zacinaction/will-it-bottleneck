# Will It Bottleneck?

A static Next.js 15 website for calculating PC performance bottlenecks and providing hardware optimization resources.

## Features

- **PC Bottleneck Calculator**: Calculate performance imbalances between CPU and GPU
- **Markdown Blog System**: SSG-powered blog with support for multiple posts
- **Fully Static**: Configured for static export (no server required)
- **OpenLiteSpeed Ready**: Includes `.htaccess` for CyberPanel deployment

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS with Typography plugin
- gray-matter & remark for markdown processing

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
```

This creates a static export in the `/out` directory.

### Deployment

Use the provided `deploy.sh` script:

```bash
./deploy.sh
```

This will:
1. Build the static export
2. Copy `.htaccess` to `/out`
3. Create a zip file ready for CyberPanel upload

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx             # Home page (Calculator)
│   ├── not-found.tsx        # 404 page
│   ├── about/page.tsx       # About page
│   ├── contact/page.tsx     # Contact page
│   └── blog/
│       ├── page.tsx         # Blog index
│       └── [slug]/page.tsx  # Blog post (dynamic)
├── components/
│   ├── BottleneckCalculator.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
├── lib/
│   └── blog.ts              # Blog utilities
└── content/
    └── posts/               # Markdown blog posts
```

## Blog Posts

Add markdown files to `content/posts/` with the following frontmatter:

```markdown
---
title: "Your Post Title"
date: "2025-01-01"
excerpt: "A brief description of your post."
---

Your content here...
```

## Configuration

### Static Export

The site is configured for static export in `next.config.mjs`:

- `output: 'export'` - Enables static export
- `trailingSlash: true` - Required for OpenLiteSpeed clean URLs
- `images: { unoptimized: true }` - Disables image optimization (required for static export)

### Tailwind CSS

Tailwind is configured with:
- Dark mode (class-based)
- Typography plugin for blog content
- Custom prose styling

## License

MIT
