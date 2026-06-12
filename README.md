# Attachment Styles Quiz

A modern, SEO-optimized web application for discovering your attachment style through an interactive quiz. Built with Next.js 15, TypeScript, and Tailwind CSS v4.

## Features

- ✨ **Interactive Quiz** - 12 carefully designed questions to determine your attachment style
- 📊 **Instant Results** - Get detailed breakdown of your scores across all four attachment styles
- 💾 **Local Storage** - Results are saved in your browser for future reference
- 📚 **Educational Articles** - Learn about attachment theory with markdown-based articles
- 🎨 **Modern UI** - Clean, responsive design with Tailwind CSS v4
- 🔍 **SEO Optimized** - Complete metadata, structured data, and sitemap
- 📱 **Mobile Responsive** - Works seamlessly on all device sizes

## Attachment Styles Covered

1. **Secure Attachment** - Comfortable with intimacy and independence
2. **Anxious-Preoccupied** - Craves closeness but worries about rejection
3. **Dismissive-Avoidant** - Values independence, uncomfortable with intimacy
4. **Fearful-Avoidant** - Desires closeness but fears getting hurt

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Markdown**: react-markdown with remark-gfm
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd attachment_styles
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your domain and optional analytics IDs:
```
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_CLARITY_ID=x5oeuua81r
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── test/              # Quiz page
│   ├── articles/          # Articles section
│   └── sitemap.ts         # SEO sitemap
├── components/            # React components
├── lib/                   # Utility functions
├── types/                 # TypeScript definitions
└── data/                  # Static data & articles
```

## Adding Content

### Adding Quiz Questions

Edit `src/data/questions.ts`:

```typescript
{
  id: 13,
  text: "Your question?",
  options: [
    { text: "Option 1", style: 'secure', score: 4 },
    { text: "Option 2", style: 'anxious', score: 4 },
    { text: "Option 3", style: 'avoidant', score: 4 },
    { text: "Option 4", style: 'fearful', score: 4 }
  ]
}
```

### Adding Articles

Create a new markdown file in `src/data/articles/`:

```markdown
---
title: "Your Article Title"
description: "Brief description"
date: "2024-01-15"
author: "Author Name"
readTime: "5 min read"
---

# Your Article Content

Write your article content here in markdown...
```

The article will automatically appear in the articles list.

## SEO Features

- ✅ Meta tags for all pages
- ✅ Open Graph tags
- ✅ Twitter Card tags
- ✅ Structured data (JSON-LD)
- ✅ Auto-generated sitemap
- ✅ robots.txt configuration
- ✅ Semantic HTML

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Privacy

- No user accounts required
- No data sent to servers
- All quiz results stored locally in browser
- No cookies or tracking

## License

This project is licensed under the MIT License.

## Acknowledgments

- Attachment theory by John Bowlby and Mary Ainsworth
- Quiz questions based on established attachment research
- Built with modern web technologies

## Support

For issues or questions, please open an issue on GitHub.
