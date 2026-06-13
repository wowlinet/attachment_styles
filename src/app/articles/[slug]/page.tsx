import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getArticleBySlug, getAllArticles } from '@/lib/articles';
import { ArticleStructuredData } from '@/components/StructuredData';
import type { Metadata } from 'next';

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
      className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors font-medium"
    >
      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
      Back to Articles
    </Link>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <ArticleStructuredData
        title={article.title}
        description={article.description}
        author={article.author}
        datePublished={article.date}
      />
      <div className="bg-white min-h-screen">
        {/* Article Header */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-5 leading-tight tracking-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center text-sm sm:text-base text-gray-600 gap-x-4 gap-y-2">
              <span>By <span className="font-medium text-gray-900">{article.author}</span></span>
              <span className="hidden sm:inline text-gray-300">|</span>
              <span>{formatDate(article.date)}</span>
              <span className="hidden sm:inline text-gray-300">|</span>
              <span className="inline-flex items-center">
                <svg className="w-4 h-4 mr-1.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {article.readTime}
              </span>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="markdown-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {article.content}
            </ReactMarkdown>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <BackLink />
          </div>
        </article>

        {/* Related Actions */}
        <div className="bg-gray-50 py-12 sm:py-16 mt-8">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Want to Know Your Attachment Style?
              </h2>
              <p className="text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
                Take our free quiz to discover your attachment style and get personalized
                insights for building healthier relationships.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/test"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-sm hover:shadow-md"
                >
                  Take the Quiz
                </Link>
                <Link
                  href="/articles"
                  className="inline-block bg-white border border-gray-200 hover:bg-gray-50 text-gray-800 font-semibold px-8 py-3 rounded-lg transition-colors"
                >
                  Read More Articles
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
