import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  HeartHandshake,
  UserRound,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArticleStructuredData } from '@/components/StructuredData';
import { getAllArticles, getArticleBySlug } from '@/lib/articles';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: `${article.title} | Attachment Styles Quiz`,
    description: article.description,
    authors: [{ name: article.author }],
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.date,
      authors: [article.author],
    },
  };
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function BackLink() {
  return (
    <Link
      href="/articles"
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-warm-200/80 bg-white/75 px-4 py-2 text-sm font-semibold text-warm-600 shadow-[0_10px_25px_-18px_rgba(74,63,50,0.35)] backdrop-blur-sm transition-colors hover:border-peach-300 hover:text-peach-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-peach-500"
    >
      <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
      Back to Learning Center
    </Link>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleBody = article.content.replace(/^\s*#\s+.*(?:\r?\n)+/, '');

  return (
    <>
      <ArticleStructuredData
        title={article.title}
        description={article.description}
        author={article.author}
        datePublished={article.date}
      />

      <main className="min-h-screen bg-cream text-warm-900">
        <header className="home-hero-gradient relative overflow-hidden px-5 pb-28 pt-12 sm:pb-32 sm:pt-16">
          <div className="home-grid-pattern absolute inset-0 opacity-35" aria-hidden="true" />
          <div
            className="absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-mint-200/45 blur-[75px]"
            aria-hidden="true"
          />
          <div
            className="absolute -right-16 top-4 h-64 w-64 rounded-full bg-peach-200/45 blur-[80px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-4xl">
            <BackLink />

            <div className="mt-10">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-peach-500">
                <BookOpen className="h-4 w-4" strokeWidth={1.7} />
                Attachment Styles Guide
              </p>
              <h1 className="mt-5 max-w-4xl text-balance text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-warm-900 sm:text-5xl lg:text-[3.75rem]">
                {article.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-warm-600 sm:text-xl">
                {article.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-warm-600">
                <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 backdrop-blur-sm">
                  <UserRound className="h-4 w-4 text-peach-400" strokeWidth={1.7} />
                  <span>
                    By <strong className="font-semibold text-warm-800">{article.author}</strong>
                  </span>
                </span>
                <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 backdrop-blur-sm">
                  <CalendarDays className="h-4 w-4 text-mint-500" strokeWidth={1.7} />
                  {formatDate(article.date)}
                </span>
                <span className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/80 bg-white/70 px-4 py-2 backdrop-blur-sm">
                  <Clock className="h-4 w-4 text-peach-400" strokeWidth={1.7} />
                  {article.readTime}
                </span>
              </div>
            </div>
          </div>
        </header>

        <article className="relative z-10 mx-auto -mt-14 max-w-4xl px-4 pb-16 sm:px-6 sm:pb-20">
          <div className="rounded-[1.75rem] border border-warm-200/70 bg-white px-6 py-9 shadow-[0_28px_70px_-42px_rgba(74,63,50,0.32)] sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
            <div className="markdown-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{articleBody}</ReactMarkdown>
            </div>

            <footer className="mt-12 flex flex-col gap-5 border-t border-warm-200/70 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-warm-400">
                  Written by
                </p>
                <p className="mt-1 font-semibold text-warm-800">{article.author}</p>
              </div>
              <BackLink />
            </footer>
          </div>
        </article>

        <section className="report-mint-section px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/85 px-6 py-12 text-center shadow-[0_25px_65px_-40px_rgba(74,63,50,0.3)] backdrop-blur-sm sm:px-12 sm:py-14">
              <div
                className="absolute -right-16 -top-20 h-48 w-48 rounded-full bg-peach-100"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-mint-100"
                aria-hidden="true"
              />

              <div className="relative mx-auto max-w-2xl">
                <HeartHandshake
                  className="mx-auto h-8 w-8 text-peach-500"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h2 className="mt-5 text-3xl font-medium tracking-[-0.035em] text-warm-900 sm:text-4xl">
                  Make the insight personal
                </h2>
                <p className="mx-auto mt-4 max-w-xl font-light leading-relaxed text-warm-600">
                  Take the free quiz to discover your attachment pattern and find a
                  compassionate starting point for healthier relationships.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link
                    href="/test"
                    className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-peach-500 px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_30px_-16px_rgba(212,128,74,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-peach-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-peach-500 focus-visible:ring-offset-2"
                  >
                    Take the free quiz
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                  </Link>
                  <Link
                    href="/articles"
                    className="inline-flex min-h-14 items-center justify-center rounded-full border border-warm-200 bg-white px-7 py-4 text-sm font-semibold text-warm-700 transition-colors hover:border-warm-300 hover:bg-warm-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-warm-400 focus-visible:ring-offset-2"
                  >
                    Explore more guides
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
