export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Attachment Styles Quiz',
    description: 'Free online attachment styles quiz to discover your attachment style and improve your relationships.',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'https://yourdomain.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://yourdomain.com'}/articles?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function QuizStructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: 'Attachment Styles Quiz',
    description: 'Discover your attachment style with our comprehensive 12-question quiz',
    educationalLevel: 'Adult',
    learningResourceType: 'Assessment',
    isAccessibleForFree: true,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function ArticleStructuredData({
  title,
  description,
  author,
  datePublished,
  dateModified
}: {
  title: string;
  description: string;
  author: string;
  datePublished: string;
  dateModified?: string;
}) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    author: {
      '@type': 'Person',
      name: author,
    },
    datePublished: datePublished,
    dateModified: dateModified || datePublished,
    publisher: {
      '@type': 'Organization',
      name: 'Attachment Styles Quiz',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
