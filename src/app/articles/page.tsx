import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  HeartHandshake,
} from 'lucide-react';
import { getAllArticles } from '@/lib/articles';

export const metadata = {
  title: 'Attachment Styles Explained – Guides & Quizzes',
  description:
    'Explore articles on attachment styles in relationships. Learn about secure, avoidant, anxious, and disorganized types, plus take our free attachment style quiz.',
  openGraph: {
    title: 'Attachment Styles Explained',
    description:
      'Explore articles on attachment styles in relationships. Learn about secure, avoidant, anxious, and disorganized types, plus take our free attachment style quiz.',
    type: 'website',
  },
};

const PAGE_SIZE = 15;

const placeholderThemes = [
  {
    surface: 'bg-mint-100',
    accent: 'bg-mint-200/80',
    icon: 'text-mint-500',
    number: 'text-mint-500/35',
  },
  {
    surface: 'bg-peach-100',
    accent: 'bg-peach-200/80',
    icon: 'text-peach-500',
    number: 'text-peach-500/30',
  },
  {
    surface: 'bg-warm-100',
    accent: 'bg-warm-200/80',
    icon: 'text-warm-500',
    number: 'text-warm-500/30',
  },
  {
    surface: 'bg-rose-100',
    accent: 'bg-rose-200/70',
    icon: 'text-rose-400',
    number: 'text-rose-400/30',
  },
];

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function ArticleCardPlaceholder({ index }: { index: number }) {
  const theme = placeholderThemes[index % placeholderThemes.length];

  return (
    <div
      className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden ${theme.surface}`}
    >
      <div
        aria-hidden="true"
        className={`absolute -right-10 -top-10 h-36 w-36 rounded-full ${theme.accent}`}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/45"
      />
      <span
        aria-hidden="true"
        className={`absolute bottom-3 right-5 text-7xl font-semibold tracking-[-0.08em] ${theme.number}`}
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <span
        className={`relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/75 shadow-[0_16px_35px_-18px_rgba(74,63,50,0.25)] ${theme.icon}`}
      >
        <BookOpen className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
      </span>
    </div>
  );
}

type SearchParams = Promise<{ page?: string }>;

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { page: pageParam } = await searchParams;
  const allArticles = getAllArticles();

  const currentPage = Math.max(1, parseInt(pageParam || '1', 10) || 1);
  const totalPages = Math.max(1, Math.ceil(allArticles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * PAGE_SIZE;
  const endIndex = startIndex + PAGE_SIZE;
  const articles = allArticles.slice(startIndex, endIndex);

  const showingStart = allArticles.length === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(endIndex, allArticles.length);

  const buildPageLink = (page: number) =>
    page === 1 ? '/articles' : `/articles?page=${page}`;

  return (
    <main className="min-h-screen bg-cream text-warm-900">
      <section className="home-hero-gradient relative overflow-hidden px-5 py-20 sm:py-24">
        <div className="home-grid-pattern absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="absolute -left-24 top-10 h-64 w-64 rounded-full bg-mint-200/45 blur-[80px]"
          aria-hidden="true"
        />
        <div
          className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-peach-200/50 blur-[80px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-warm-200/80 bg-white/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-warm-600 shadow-[0_8px_30px_-18px_rgba(74,63,50,0.35)] backdrop-blur-sm">
            <BookOpen className="h-3.5 w-3.5 text-peach-500" strokeWidth={1.8} />
            Learning Center
          </div>
          <h1 className="text-balance text-4xl font-medium leading-[1.08] tracking-[-0.04em] text-warm-900 sm:text-5xl lg:text-6xl">
            Understand your patterns.
            <span className="block text-peach-500">Build safer connections.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-light leading-relaxed text-warm-600 sm:text-xl">
            Thoughtful, practical guides to attachment theory, relationship patterns,
            emotional healing, and personal growth.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          {allArticles.length === 0 ? (
            <div className="rounded-[2rem] border border-warm-200/70 bg-white px-6 py-20 text-center shadow-[0_24px_60px_-36px_rgba(74,63,50,0.2)]">
              <BookOpen
                className="mx-auto h-8 w-8 text-peach-500"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-warm-900">
                New guides are on the way
              </h2>
              <p className="mt-2 text-warm-500">Check back soon for thoughtful new reads.</p>
            </div>
          ) : (
            <>
              <div className="mb-9 flex flex-col gap-3 border-b border-warm-200/70 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-peach-500">
                    Explore the collection
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-warm-900 sm:text-3xl">
                    Latest relationship guides
                  </h2>
                </div>
                <p className="text-sm text-warm-500">
                  Showing{' '}
                  <span className="font-semibold text-warm-700">
                    {showingStart}–{showingEnd}
                  </span>{' '}
                  of <span className="font-semibold text-warm-700">{allArticles.length}</span>
                </p>
              </div>

              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article, index) => (
                  <article
                    key={article.slug}
                    className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-warm-200/70 bg-white shadow-[0_18px_45px_-30px_rgba(74,63,50,0.28)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_55px_-30px_rgba(74,63,50,0.34)]"
                  >
                    <Link
                      href={`/articles/${article.slug}`}
                      className="block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-peach-500"
                      aria-label={`Read ${article.title}`}
                    >
                      {article.image ? (
                        <div className="relative aspect-[16/10] overflow-hidden bg-warm-100">
                          <Image
                            src={article.image}
                            alt=""
                            fill
                            unoptimized
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-warm-900/20 to-transparent" />
                        </div>
                      ) : (
                        <ArticleCardPlaceholder index={startIndex + index} />
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-warm-500">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays
                            className="h-3.5 w-3.5 text-peach-400"
                            strokeWidth={1.7}
                          />
                          {formatDate(article.date)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock
                            className="h-3.5 w-3.5 text-mint-500"
                            strokeWidth={1.7}
                          />
                          {article.readTime}
                        </span>
                      </div>

                      <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em] text-warm-900 transition-colors group-hover:text-peach-500">
                        <Link
                          href={`/articles/${article.slug}`}
                          className="rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-peach-500"
                        >
                          {article.title}
                        </Link>
                      </h3>

                      <p className="mt-3 line-clamp-3 flex-1 text-[15px] font-light leading-relaxed text-warm-600">
                        {article.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-warm-100 pt-5">
                        <span className="text-xs font-medium text-warm-500">
                          By {article.author}
                        </span>
                        <Link
                          href={`/articles/${article.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-sm font-semibold text-peach-500 transition-colors hover:text-peach-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-peach-500"
                        >
                          Read guide
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                            strokeWidth={1.8}
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <nav
                  className="mt-14 flex items-center justify-center gap-2"
                  aria-label="Article pagination"
                >
                  <Link
                    href={buildPageLink(safePage - 1)}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      safePage === 1
                        ? 'pointer-events-none border-warm-200 bg-warm-50 text-warm-300'
                        : 'border-warm-200 bg-white text-warm-700 hover:border-peach-300 hover:text-peach-500'
                    }`}
                    aria-disabled={safePage === 1}
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.8} />
                    Previous
                  </Link>

                  <div className="hidden items-center gap-1 sm:flex">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Link
                        key={page}
                        href={buildPageLink(page)}
                        className={`inline-flex h-11 min-w-11 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                          page === safePage
                            ? 'bg-peach-500 text-white shadow-[0_10px_20px_-12px_rgba(212,128,74,0.65)]'
                            : 'text-warm-600 hover:bg-warm-100 hover:text-warm-900'
                        }`}
                        aria-current={page === safePage ? 'page' : undefined}
                      >
                        {page}
                      </Link>
                    ))}
                  </div>

                  <span className="px-2 text-sm text-warm-500 sm:hidden">
                    {safePage} / {totalPages}
                  </span>

                  <Link
                    href={buildPageLink(safePage + 1)}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      safePage === totalPages
                        ? 'pointer-events-none border-warm-200 bg-warm-50 text-warm-300'
                        : 'border-warm-200 bg-white text-warm-700 hover:border-peach-300 hover:text-peach-500'
                    }`}
                    aria-disabled={safePage === totalPages}
                  >
                    Next
                    <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                  </Link>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      <section className="px-5 pb-20 sm:pb-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-warm-900 px-6 py-12 text-center text-white shadow-[0_30px_70px_-38px_rgba(26,23,21,0.55)] sm:px-12 sm:py-16">
          <div
            className="absolute -left-16 -top-20 h-56 w-56 rounded-full bg-mint-400/20 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -right-12 h-64 w-64 rounded-full bg-peach-400/25 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <HeartHandshake
              className="mx-auto h-8 w-8 text-peach-300"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <h2 className="mt-5 text-3xl font-medium tracking-[-0.035em] sm:text-4xl">
              Turn insight into a clearer next step
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-light leading-relaxed text-warm-200">
              Take the free quiz to discover your attachment pattern and receive a
              thoughtful starting point for healthier relationships.
            </p>
            <Link
              href="/test"
              className="mt-8 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-peach-500 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-peach-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-peach-200 focus-visible:ring-offset-2 focus-visible:ring-offset-warm-900"
            >
              Take the free quiz
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
