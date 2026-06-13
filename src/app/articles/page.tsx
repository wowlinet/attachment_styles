import Link from 'next/link';
import Image from 'next/image';
import { getAllArticles } from '@/lib/articles';

export const metadata = {
  title: 'Attachment Styles Explained – Guides & Quizzes',
  description: 'Explore articles on attachment styles in relationships. Learn about secure, avoidant, anxious, and disorganized types, plus take our free attachment style quiz.',
  openGraph: {
    title: 'Attachment Styles Explained',
    description: 'Explore articles on attachment styles in relationships. Learn about secure, avoidant, anxious, and disorganized types, plus take our free attachment style quiz.',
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

function ArticleCardPlaceholder({ title }: { title: string }) {
  const initial = title.charAt(0).toUpperCase();
  return (
    <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
      <span className="text-5xl font-bold text-blue-200/80">{initial}</span>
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

  const buildPageLink = (page: number) => (page === 1 ? '/articles' : `/articles?page=${page}`);

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              Attachment Styles Articles
            </h1>
            <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Explore expert insights on attachment theory, relationship patterns,
              and strategies for personal growth.
            </p>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {allArticles.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl">
            <p className="text-gray-600 text-lg">No articles available yet. Check back soon!</p>
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
              <p className="text-sm text-gray-500">
                Showing <span className="font-medium text-gray-700">{showingStart}–{showingEnd}</span> of{' '}
                <span className="font-medium text-gray-700">{allArticles.length}</span> articles
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {articles.map((article) => (
                <article
                  key={article.slug}
                  className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <Link
                    href={`/articles/${article.slug}`}
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-inset"
                    aria-label={article.title}
                  >
                    {article.image ? (
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    ) : (
                      <ArticleCardPlaceholder title={article.title} />
                    )}
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center text-xs text-gray-500 mb-3 tracking-wide">
                      <span>{formatDate(article.date)}</span>
                      <span className="mx-2 text-gray-300">•</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="text-xl font-bold text-gray-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors">
                      <Link href={`/articles/${article.slug}`} className="focus:outline-none focus:underline">
                        {article.title}
                      </Link>
                    </h2>

                    <p className="text-gray-600 mb-5 line-clamp-2 leading-relaxed flex-1">
                      {article.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                      <span className="text-sm text-gray-500">By {article.author}</span>
                      <Link
                        href={`/articles/${article.slug}`}
                        className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        Read More
                        <svg className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
                <Link
                  href={buildPageLink(safePage - 1)}
                  className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    safePage === 1
                      ? 'pointer-events-none opacity-50 border-gray-200 text-gray-400 bg-gray-50'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                  }`}
                  aria-disabled={safePage === 1}
                >
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </Link>

                <div className="hidden sm:flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Link
                      key={page}
                      href={buildPageLink(page)}
                      className={`min-w-[2.25rem] h-9 inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                        page === safePage
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      aria-current={page === safePage ? 'page' : undefined}
                    >
                      {page}
                    </Link>
                  ))}
                </div>

                <span className="sm:hidden text-sm text-gray-600">
                  Page {safePage} of {totalPages}
                </span>

                <Link
                  href={buildPageLink(safePage + 1)}
                  className={`inline-flex items-center px-3 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    safePage === totalPages
                      ? 'pointer-events-none opacity-50 border-gray-200 text-gray-400 bg-gray-50'
                      : 'border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300'
                  }`}
                  aria-disabled={safePage === totalPages}
                >
                  Next
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </nav>
            )}
          </>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Discover Your Attachment Style
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Take our free quiz to understand your attachment patterns and get
            personalized insights.
          </p>
          <Link
            href="/test"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-sm hover:shadow-md"
          >
            Take the Quiz
          </Link>
        </div>
      </div>
    </div>
  );
}
