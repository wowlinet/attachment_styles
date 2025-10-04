# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an **Attachment Styles Quiz** web application built with Next.js 15, TypeScript, and Tailwind CSS v4. The application helps users discover their attachment style through a 12-question quiz and provides educational articles about attachment theory.

## Tech Stack

- **Framework**: Next.js 15.5.4 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4 (using @tailwindcss/postcss)
- **Markdown**: react-markdown with remark-gfm
- **Frontend Matter**: gray-matter

## Development Commands

### Running the Development Server
```bash
npm run dev
# Runs Next.js with Turbopack at http://localhost:3000
```

### Building for Production
```bash
npm run build
# Creates optimized production build with Turbopack
```

### Starting Production Server
```bash
npm start
# Runs the production server
```

### Linting
```bash
npm run lint
# Runs ESLint on the codebase
```

## Project Structure

### Key Directories

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with navigation and footer
│   ├── page.tsx           # Home page with all sections
│   ├── test/              # Quiz test page
│   │   ├── page.tsx       # Quiz interface and results
│   │   └── layout.tsx     # Test page metadata
│   ├── articles/          # Articles section
│   │   ├── page.tsx       # Articles list page
│   │   └── [slug]/        # Dynamic article detail pages
│   └── sitemap.ts         # SEO sitemap generation
├── components/            # React components
│   ├── Navigation.tsx     # Header navigation (sticky)
│   ├── Footer.tsx         # Footer component
│   └── StructuredData.tsx # SEO structured data schemas
├── lib/                   # Utility functions
│   ├── quiz.ts            # Quiz calculation and localStorage logic
│   └── articles.ts        # Article file system operations
├── types/                 # TypeScript type definitions
│   └── index.ts           # Question, QuizResult, Article types
└── data/                  # Static data
    ├── questions.ts       # Quiz questions array
    └── articles/          # Markdown article files
        └── *.md           # Individual articles with frontmatter
```

## Architecture & Key Concepts

### Quiz Flow
1. **Questions** are defined in `src/data/questions.ts` with 4 options each
2. **Quiz Logic** (`src/lib/quiz.ts`):
   - `calculateResult()`: Scores answers across 4 attachment styles
   - `saveResult()`: Persists to localStorage
   - `getStoredResult()`: Retrieves previous results
   - `getStyleDescription()`: Returns style-specific information
3. **Client Component** (`src/app/test/page.tsx`): Manages quiz state, progress, and displays results

### Article System
1. **Markdown Files** stored in `src/data/articles/` with frontmatter:
   ```yaml
   ---
   title: "Article Title"
   description: "Brief description"
   date: "2024-01-15"
   author: "Author Name"
   readTime: "8 min read"
   ---
   ```
2. **Server-side** file reading via `src/lib/articles.ts`
3. **Static Generation** for all article pages using `generateStaticParams()`
4. **Markdown Rendering** with react-markdown and remark-gfm for GitHub Flavored Markdown

### SEO Strategy
- **Metadata** defined at layout and page levels
- **Structured Data** (JSON-LD) for WebSite, Quiz, and Article schemas
- **Sitemap** auto-generated from articles
- **robots.txt** configured for crawlers
- **OpenGraph** and Twitter card metadata

### State Management
- **Client-side only**: Uses React useState for quiz state
- **Persistence**: localStorage for quiz results (browser-only)
- **No external state library**: All state is component-local

## Component Patterns

### Client Components
Mark with `'use client'` when using:
- React hooks (useState, useEffect)
- Browser APIs (localStorage, window)
- Event handlers

### Server Components (Default)
Use for:
- Data fetching (articles)
- SEO metadata generation
- Static content rendering

## Styling Guidelines

### Tailwind CSS v4
- Uses `@import "tailwindcss"` in globals.css
- Theme customization via `@theme inline` directive
- Custom markdown styles in `.markdown-content` class
- Color palette: Blue primary (#2563eb), grays for text/backgrounds

### Responsive Design
- Mobile-first approach
- Breakpoints: `sm:`, `md:`, `lg:`
- Hamburger menu on mobile (Navigation component)

## Adding New Features

### Adding Quiz Questions
Edit `src/data/questions.ts`:
```typescript
{
  id: 13,
  text: "Your question text?",
  options: [
    { text: "Option 1", style: 'secure', score: 4 },
    { text: "Option 2", style: 'anxious', score: 4 },
    { text: "Option 3", style: 'avoidant', score: 4 },
    { text: "Option 4", style: 'fearful', score: 4 }
  ]
}
```

### Adding Articles
1. Create markdown file in `src/data/articles/`
2. Include frontmatter with required fields
3. Write content using markdown
4. Article automatically appears in list and generates detail page

### Modifying Attachment Style Descriptions
Edit `getStyleDescription()` in `src/lib/quiz.ts` to update:
- Style titles
- Descriptions
- Characteristics
- Recommendations

## Environment Variables

Create `.env.local` for local development:
```
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

For production, set your actual domain.

## Important Notes

- **localStorage** is used for quiz results - no backend database
- **No authentication** - completely anonymous usage
- **Static articles** - no CMS, articles are markdown files in repo
- **Client-side quiz** - all calculation happens in browser
- **SEO-optimized** - metadata, structured data, and sitemap included
- **Mobile-responsive** - tested across device sizes

## Common Tasks

### Update Home Page Sections
Edit `src/app/page.tsx` - sections are clearly commented

### Modify Navigation Links
Edit `src/components/Navigation.tsx` - update `links` array

### Change Color Scheme
Update Tailwind classes throughout components - primary color is blue-600

### Add New Page
1. Create directory in `src/app/`
2. Add `page.tsx` for content
3. Add `layout.tsx` for custom metadata (optional)
4. Update Navigation component to include link
