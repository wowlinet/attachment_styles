import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import GuideQuizCTA from './GuideQuizCTA';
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

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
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
    <div className="content-page">
      <header className="content-hero px-5 sm:px-10">
        <div className="relative mx-auto max-w-[68rem] py-12 text-center md:py-16 md:text-left lg:py-20">
          <div className="relative z-10 md:w-[67%]">
            <p className="inline-block rounded-full bg-[#ffebdc] px-5 py-2 text-sm font-medium text-[#a34126]">Learning Center</p>
            <h1 className="mt-5 font-serif text-[clamp(2rem,5.2vw,4rem)] leading-[1.06] tracking-[-0.045em]">
              Understand your patterns.
              <span className="block text-[#ac431e]">Build safer connections.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-[#645d68] sm:text-lg md:ml-0">
              Practical guides to attachment theory, relationship patterns, emotional healing, and personal growth.
            </p>
          </div>
          <Image src="/attachment-reflection.webp" alt="" width={500} height={400} priority
            className="absolute right-0 bottom-0 hidden w-[38%] mask-b-from-60% md:block" />
        </div>
      </header>

      <div className="mx-auto max-w-[73rem] px-5 py-12 sm:px-10 sm:py-16">
        {allArticles.length === 0 ? (
          <div className="pb-14 text-center">
            <h2 className="font-serif text-3xl">New guides are on the way</h2>
            <p className="mt-2 text-[#645d68]">Check back soon for thoughtful new reads.</p>
          </div>
        ) : (
          <>
            <div className="mb-7 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="font-serif text-3xl tracking-[-0.035em] sm:text-4xl">Latest relationship guides</h2>
              <p className="text-sm text-[#645d68]">Showing {showingStart}–{showingEnd} of {allArticles.length}</p>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {articles.map(article => (
                <article key={article.slug} className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#efe3db] bg-white/80 shadow-[0_12px_36px_-24px_#733c472e] transition-colors hover:border-[#edb08f]">
                  {article.image && (
                    <div className="relative aspect-video">
                      <Image src={article.image} alt="" fill unoptimized className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#645d68]">
                      <time dateTime={article.date}>{formatDate(article.date)}</time>
                      <span className="rounded-full bg-[#f3eefb] px-3 py-1 text-xs font-medium text-[#685581]">{article.readTime}</span>
                    </div>
                    <h3 className="mt-5 font-serif text-[1.65rem] leading-[1.15] tracking-[-0.025em] transition-colors group-hover:text-[#ac431e] sm:text-3xl">
                      <Link href={`/articles/${article.slug}`} className="after:absolute after:inset-0">{article.title}</Link>
                    </h3>
                    <p className="mt-3 mb-6 flex-1 text-[0.95rem] leading-relaxed text-[#645d68]">{article.description}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#f0e5df] pt-4 text-sm">
                      <span className="text-[#645d68]">By {article.author}</span>
                      <span className="font-semibold text-[#a34126] group-hover:underline">Read guide</span>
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
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-2 py-2 sm:px-4 text-sm font-semibold transition-colors ${
                    safePage === 1
                      ? 'pointer-events-none border-warm-200 bg-warm-50 text-warm-300'
                      : 'border-warm-200 bg-white text-warm-700 hover:border-peach-300 hover:text-[#ac431e]'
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
                          ? 'bg-[#bb4725] text-white shadow-[0_10px_20px_-12px_rgba(212,128,74,0.65)]'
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
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-2 py-2 sm:px-4 text-sm font-semibold transition-colors ${
                    safePage === totalPages
                      ? 'pointer-events-none border-warm-200 bg-warm-50 text-warm-300'
                      : 'border-warm-200 bg-white text-warm-700 hover:border-peach-300 hover:text-[#ac431e]'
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
        <div className="mt-12"><GuideQuizCTA /></div>
      </div>
    </div>
  );
}
