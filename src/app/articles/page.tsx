import Link from 'next/link';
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

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Attachment Styles Articles
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Explore expert insights on attachment theory, relationship patterns,
              and strategies for personal growth.
            </p>
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {articles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No articles available yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden"
              >
                {article.image && (
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100" />
                )}
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <span>{new Date(article.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</span>
                    <span className="mx-2">•</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                    <Link href={`/articles/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-gray-700 mb-4 line-clamp-3">
                    {article.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">By {article.author}</span>
                    <Link
                      href={`/articles/${article.slug}`}
                      className="text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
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
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Take the Quiz
          </Link>
        </div>
      </div>
    </div>
  );
}
