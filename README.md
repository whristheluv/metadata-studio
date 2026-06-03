# Metadata Studio

Metadata Studio is a production-ready Next.js 15 app for content editors and YouTube channel managers. It generates optimized YouTube titles, descriptions, tags, thumbnail hooks, and Shorts metadata from a video brief.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn/ui-style local primitives
- Local storage persistence
- Vercel-ready configuration

## Scripts

```bash
npm install
npm run dev
npm run build
```

Before pushing or deploying, run:

```bash
npm run deploy:check
```

## AI Configuration

The app uses the mock generator by default. To enable live Claude generation, set this environment variable in Vercel:

```bash
ANTHROPIC_API_KEY=your_real_key
```

Do not commit `.env.local`. Use `.env.local.example` as the shared template.

## Vercel

This project is ready for Vercel deployment with the default Next.js settings:

- Build command: `npm run build`
- Install command: `npm install`
- Framework preset: Next.js
- Environment variable: `ANTHROPIC_API_KEY` for live Claude generation
