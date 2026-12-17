import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import GuideQuizCTA from '../GuideQuizCTA';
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
      className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#a34126] hover:underline"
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

      <div className="content-page">
        <header className="content-hero px-5 pt-6 pb-20 sm:px-10 sm:pt-10 sm:pb-24">
          <div className="mx-auto max-w-[49rem]">
            <BackLink />
            <h1 className="mt-6 text-balance font-serif text-[clamp(2.1rem,5vw,3.7rem)] leading-[1.07] tracking-[-0.04em]">
              {article.title}
            </h1>
            <p className="mt-5 text-pretty leading-relaxed text-[#5c5461] sm:text-xl">{article.description}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#645d68]">
              <span>By <strong className="font-semibold text-[#302937]">{article.author}</strong></span>
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              <span className="rounded-full bg-white/70 px-3 py-1 text-[#685581]">{article.readTime}</span>
            </div>
          </div>
        </header>
        <div className="relative mx-auto -mt-10 max-w-[59rem] px-3 pb-14 sm:px-8">
          <article className="mb-10 rounded-[1.75rem] border border-[#f2e6df] bg-white px-5 py-8 shadow-[0_18px_55px_-28px_#76464629] sm:p-12">
            <div className="markdown-content">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{articleBody}</ReactMarkdown>
            </div>
            <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#efe1dc] pt-6">
              <p className="text-sm text-[#645d68]">Written by {article.author}</p>
              <BackLink />
            </footer>
          </article>
          <GuideQuizCTA showGuides />
        </div>
      </div>
    </>
  );
}
