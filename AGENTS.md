# AGENTS.md

> Agent-oriented guide for the **Attachment Styles Quiz** codebase.  
> This project also has a `CLAUDE.md` with similar guidance; `AGENTS.md` is the canonical reference for AI coding agents and covers the newer ECR-R assessment, API routes, and report-submission features that `CLAUDE.md` does not include.

## Project Overview

Attachment Styles Quiz is a free, SEO-optimized Next.js web application that helps users discover their attachment style through interactive quizzes and educational articles. The application is intentionally simple: it has no backend database and no user accounts. Quiz results and progress are stored in the browser's `localStorage`.

There are two quizzes:

1. **Attachment Styles Quiz** (`/test`) — a 12-question scenario-based quiz that produces a dominant style among `secure`, `anxious`, `avoidant`, and `fearful`.
2. **ECR-R Assessment** (`/ecr-r-test`) — a 36-question Likert-scale assessment based on the Experiences in Close Relationships-Revised (ECR-R) questionnaire. It produces separate attachment-anxiety and attachment-avoidance scores and a corresponding style.

The site also serves markdown-based educational articles (`/articles`) and includes privacy/terms pages.

## Technology Stack

- **Framework**: Next.js 15.5.4 with the App Router
- **Language**: TypeScript 5 (strict mode enabled)
- **Styling**: Tailwind CSS v4 with `@tailwindcss/postcss`
- **Font**: Inter via `next/font/google`
- **Markdown**: `react-markdown` + `remark-gfm` for article rendering; `gray-matter` for frontmatter parsing
- **Animation**: `canvas-confetti` for celebratory effects
- **Analytics**: Optional Google Analytics via `@next/third-parties/google`; optional Microsoft Clarity via a manual script in `layout.tsx`
- **AI Provider**: DeepSeek API (used only by `/api/ai-insights`)
- **Report Delivery**: Google Apps Script webhook (used only by `/api/submit-report`)
- **Package Manager**: npm (Node.js 20+)

## Project Structure

```
attachment_styles/
├── public/                     # Static assets, favicons, robots.txt
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout: fonts, metadata, nav, footer, analytics
│   │   ├── page.tsx            # Marketing landing page
│   │   ├── globals.css         # Tailwind import, theme, markdown styles, keyframes
│   │   ├── sitemap.ts          # Auto-generated sitemap
│   │   ├── test/               # 12-question attachment-style quiz
│   │   │   ├── page.tsx        # Client quiz UI + results
│   │   │   └── layout.tsx      # Page metadata + Quiz JSON-LD
│   │   ├── ecr-r-test/         # 36-question ECR-R assessment
│   │   │   ├── page.tsx        # Client ECR-R UI + results
│   │   │   └── layout.tsx      # Page metadata + Quiz JSON-LD
│   │   ├── articles/           # Article list and detail pages
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── report/             # Relationship report landing page
│   │   │   ├── page.tsx
│   │   │   └── layout.tsx
│   │   ├── api/                # Next.js API routes
│   │   │   ├── ai-insights/route.ts
│   │   │   └── submit-report/route.ts
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   ├── components/             # Shared React components
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── StructuredData.tsx  # JSON-LD schemas
│   ├── lib/                    # Business logic and utilities
│   │   ├── quiz.ts             # 12-question quiz scoring, localStorage, descriptions
│   │   ├── ecr-r.ts            # ECR-R scoring, localStorage, descriptions
│   │   ├── articles.ts         # Read markdown articles from disk
│   │   └── ai-insights.ts      # Prompt building + DeepSeek response normalization
│   ├── data/                   # Static data
│   │   ├── questions.ts        # 12-question quiz data
│   │   ├── ecr-r-questions.ts  # 36 ECR-R questions
│   │   └── articles/           # Markdown articles with YAML frontmatter
│   └── types/index.ts          # Shared TypeScript types
├── package.json
├── next.config.ts              # Default empty Next.js config
├── tsconfig.json
├── eslint.config.mjs           # Flat ESLint config extending Next.js rules
├── postcss.config.mjs          # Tailwind v4 PostCSS plugin
├── .env.example                # Public env var documentation
└── .env.local                  # Local secrets (not committed)
```

## Build, Development, and Test Commands

```bash
# Install dependencies
npm install

# Run the development server with Turbopack (http://localhost:3000)
npm run dev

# Create a production build with Turbopack
npm run build

# Start the production server
npm start

# Run ESLint
npm run lint
```

There are currently **no automated unit or integration tests** in the repository. Verification is done through `npm run lint` and `npm run build`. Both commands pass as of the latest exploration.

## Runtime Architecture

### Server Components (default)

Most pages are Next.js Server Components:

- `/`
- `/articles`
- `/articles/[slug]`
- `/privacy`
- `/terms`
- `/sitemap.ts`

These read markdown files from `src/data/articles` at build/request time, generate metadata, and inject JSON-LD structured data.

### Client Components

Mark files with `'use client'` when they use hooks, browser APIs, or event handlers:

- `src/app/test/page.tsx`
- `src/app/ecr-r-test/page.tsx`
- `src/components/Navigation.tsx`

### API Routes

- `POST /api/ai-insights` — accepts `{ result, answers }`, calls the DeepSeek API, and returns `{ aiInsights: { emotional_triggers, relationship_pattern, growth_focus } }`. Requires `DEEPSEEK_API_KEY`. Falls back to `deepseek-chat` if `DEEPSEEK_MODEL` is unset.
- `POST /api/submit-report` — accepts `{ email, snapshot }` and forwards it to a hard-coded Google Apps Script webhook that emails the user a personalized report.

### State & Persistence

- All quiz state is local React state (`useState`/`useEffect`).
- Results and in-progress responses are persisted to `localStorage`:
  - 12-question quiz: `attachmentStyleResult`, `attachmentStyleAnswers`, `attachmentStyleAIInsights`
  - ECR-R quiz: `ecrr_result`, `ecrr_progress`
- There is no server-side session, database, or authentication.

## Code Style and Conventions

### TypeScript

- Strict mode is enabled in `tsconfig.json`.
- Path alias `@/*` maps to `./src/*`.
- Prefer explicit types for props and API payloads. Unknown API responses are narrowed before use (see `normalizeAIInsights`).

### React / Next.js

- Use Server Components by default.
- Add `'use client'` only when hooks, event handlers, or browser APIs are required.
- Page metadata is defined in `layout.tsx` or `page.tsx` using Next.js `Metadata`.
- Dynamic article pages use `generateStaticParams()` for static generation at build time.

### Styling (Tailwind CSS v4)

- Tailwind is imported via `@import "tailwindcss"` in `globals.css`.
- Theme tokens are declared with `@theme inline`.
- Custom markdown styles live in the `.markdown-content` class.
- Common color conventions:
  - Primary action/brand: `blue-600` / `#2563eb`
  - Secure: green family
  - Anxious: amber/yellow family
  - Avoidant: blue family
  - Fearful: violet/purple family
- Animations are defined as CSS keyframes in `globals.css` and consumed via custom utility classes (e.g., `animate-fade-in-up`).

### Component Style

- Tailwind classes are written inline; no CSS-in-JS library is used.
- Mobile-first responsive design with `sm:`, `md:`, `lg:` breakpoints.
- SVG icons are embedded directly as JSX.

## Content Management

### Quiz Questions

Edit the data files directly:

- `src/data/questions.ts` — 12-question quiz
- `src/data/ecr-r-questions.ts` — ECR-R 36-item questionnaire

For the 12-question quiz, each option maps to one of the four `AttachmentStyle` values and contributes a `score`.

For ECR-R, each item has:

- `scale`: `'anxiety'` (items 1–18) or `'avoidance'` (items 19–36)
- `reverse: true` for reverse-scored items

### Articles

Articles are Markdown files in `src/data/articles/` with YAML frontmatter:

```yaml
---
title: "Article Title"
description: "Brief description"
date: "2024-01-15"
author: "Author Name"
readTime: "5 min read"
image: "optional-image-path"
---
```

New `.md` files automatically appear in the article list and get their own detail page at `/articles/[slug]`.

### SEO

- Global metadata in `src/app/layout.tsx`
- Per-page metadata in page/layout files
- JSON-LD structured data via `src/components/StructuredData.tsx`:
  - `WebSite` schema on every page
  - `Quiz` schema on `/test` and `/ecr-r-test`
  - `Article` schema on article detail pages
- Auto-generated `sitemap.ts`
- `public/robots.txt` allows all crawlers

## Environment Variables

Create `.env.local` from `.env.example` for local development:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_GA_ID=                          # Optional Google Analytics ID
NEXT_PUBLIC_CLARITY_ID=                     # Optional Microsoft Clarity ID
DEEPSEEK_API_KEY=                           # Required for /api/ai-insights
DEEPSEEK_MODEL=deepseek-chat                # Optional DeepSeek model override
```

Important:

- `NEXT_PUBLIC_*` variables are inlined into the client bundle.
- `.env.local` is listed in `.gitignore` and must never be committed.
- The production build must set `NEXT_PUBLIC_BASE_URL` to the real domain so metadata, sitemap, and robots.txt use correct URLs.

## Security Considerations

- **No authentication or authorization** is implemented. Treat the app as fully public.
- **Do not commit secrets**. `DEEPSEEK_API_KEY` and any analytics IDs belong only in `.env.local` or the hosting provider's environment variables.
- **AI Insights disclaimer**: the prompt explicitly instructs the model not to diagnose and to use non-deterministic language. The UI also states the quiz is for educational purposes only.
- **Third-party report endpoint**: `/api/submit-report` forwards the user's email and quiz snapshot to an external Google Apps Script URL. Ensure that endpoint's privacy practices are documented and compliant.
- **Client-side storage**: quiz data lives in `localStorage`. It is not encrypted and is scoped to the device/browser.
- **Input validation**: API routes validate JSON shape and required fields but do not implement rate limiting. If deployed publicly, consider adding rate limiting or an API gateway.

## Deployment

The project is a standard Next.js application and can be deployed on Vercel, Netlify, or any Node.js host. There are no custom Docker files, GitHub Actions, or platform-specific configuration files in the repository.

Recommended steps:

1. Set environment variables on the hosting platform before building.
2. Run `npm run build`.
3. Start with `npm start` (or use the platform's default Next.js start command).

Because `sitemap.ts` and article pages read files from `src/data/articles` at build time, deployments will automatically include new articles that are committed to the repo.

## Useful Files for Common Changes

| Task | File(s) |
|------|---------|
| Update homepage content | `src/app/page.tsx` |
| Change quiz questions | `src/data/questions.ts` |
| Change ECR-R questions | `src/data/ecr-r-questions.ts` |
| Update style descriptions | `src/lib/quiz.ts`, `src/lib/ecr-r.ts` |
| Add/edit articles | `src/data/articles/*.md` |
| Update navigation | `src/components/Navigation.tsx` |
| Update footer | `src/components/Footer.tsx` |
| Update global SEO/metadata | `src/app/layout.tsx`, `src/components/StructuredData.tsx` |
| Change brand colors | `src/app/globals.css` and Tailwind classes throughout components |
| Update AI prompt | `src/lib/ai-insights.ts` and `docs/ai_analysic_prompt.md` |
| Update relationship report landing page | `src/app/report/page.tsx` and `src/app/report/layout.tsx` |

## Notes for AI Agents

- When adding interactive UI, remember to add `'use client'` at the top of the file.
- When adding pages that read from the file system, keep them as Server Components and use `lib/articles.ts` helpers.
- Keep the existing separation of concerns: data in `src/data/`, logic in `src/lib/`, UI in `src/app/` or `src/components/`.
- Maintain the educational/disclaimer tone of the app; do not present quiz output as clinical diagnosis.
- Run `npm run lint` and `npm run build` before finishing any non-trivial change.
