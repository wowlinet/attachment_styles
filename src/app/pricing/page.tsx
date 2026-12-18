import GuideSample from '@/components/GuideSample';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Compass, MessageCircle, Sprout } from 'lucide-react';
import {
  BUSINESS_DETAILS,
  formatProductPrice,
  RELATIONSHIP_REPORT_PRODUCT,
} from '@/lib/product';

export const metadata: Metadata = {
  title: `Pricing | ${RELATIONSHIP_REPORT_PRODUCT.name}`,
  description:
    'See what is included in the personalized AttachmentStyles.io relationship report, its price, digital delivery details, and refund terms.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: `${RELATIONSHIP_REPORT_PRODUCT.name} — ${formatProductPrice()} ${RELATIONSHIP_REPORT_PRODUCT.currency}`,
    description:
      'One-time personalized digital report with attachment patterns, triggers, compatibility insights, and a practical growth roadmap.',
    url: '/pricing',
    type: 'website',
    siteName: 'AttachmentStyles.io',
    images: [
      {
        url: '/og.png',
        width: 1731,
        height: 909,
        alt: 'AttachmentStyles.io personalized relationship report',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: `${RELATIONSHIP_REPORT_PRODUCT.name} — ${formatProductPrice()} ${RELATIONSHIP_REPORT_PRODUCT.currency}`,
    description:
      'A one-time personalized digital report generated from your completed attachment-style quiz.',
    images: ['/og.png'],
  },
};

const freeFeatures = [
  '12 questions about real relationship situations',
  'Your primary attachment style',
  'A score breakdown across all four styles',
  'A personalized preview of your patterns',
];

const reportFeatures = [
  'Your answers, needs and four-step relationship cycle',
  'What to try at each step, with three trigger scenarios',
  'Three conversations with follow-up messages',
  'Seven daily exercises and a printable PDF workbook',
];

const reportSections = [
  {
    title: 'Patterns & triggers',
    description: 'See what tends to activate your attachment pattern and how it shapes the way you respond to closeness, distance, or conflict.',
    icon: Compass,
    tone: 'bg-[#ffebe0] text-[#ba4c21]',
  },
  {
    title: 'Communication & compatibility',
    description: 'Practice three conversations, then use the check-in questions to see how your needs are being met.',
    icon: MessageCircle,
    tone: 'bg-[#f0eafa] text-[#685899]',
  },
  {
    title: 'Your growth roadmap',
    description: 'Track seven days of practice on this device or print the workbook to write your reflections by hand.',
    icon: Sprout,
    tone: 'bg-[#e9f2eb] text-[#347259]',
  },
];

const purchaseSteps = [
  {
    title: 'Take the free quiz',
    description: 'Complete the 12 questions and review your results.',
  },
  {
    title: 'Get the full guide',
    description: 'Enter your delivery email and make a one-time payment.',
  },
  {
    title: 'Open your guide',
    description: 'Read it online when it’s ready or return to it through the private link in your email.',
  },
];

export default function PricingPage() {
  const price = formatProductPrice();
  const currency = RELATIONSHIP_REPORT_PRODUCT.currency;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://attachmentstyles.io';
  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: RELATIONSHIP_REPORT_PRODUCT.name,
    description: RELATIONSHIP_REPORT_PRODUCT.description,
    sku: RELATIONSHIP_REPORT_PRODUCT.sku,
    brand: {
      '@type': 'Brand',
      name: BUSINESS_DETAILS.brandName,
    },
    offers: {
      '@type': 'Offer',
      url: new URL('/pricing', baseUrl).href,
      priceCurrency: currency,
      price: RELATIONSHIP_REPORT_PRODUCT.price,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  return (
    <div className="content-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <section className="content-hero px-4 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-balance font-serif text-[clamp(2.5rem,5vw,4rem)] leading-[1.06] tracking-[-0.045em]">
              Discover your <span className="text-[#ac431e]">attachment style</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-balance leading-relaxed text-[#645d68] sm:text-lg">
              Start with the free quiz. Go deeper with a personal guide based on your answers and practice focus.
            </p>
          </div>
          <div className="mx-auto mt-9 grid max-w-lg gap-6 md:max-w-none md:grid-cols-2">
            {[
              { title: 'Attachment Styles Quiz', features: freeFeatures, paid: false },
              { title: RELATIONSHIP_REPORT_PRODUCT.name, features: reportFeatures, paid: true },
            ].map(({ title, features, paid }) => (
              <article key={title} className={`flex flex-col rounded-[1.75rem] border p-6 sm:p-8 lg:p-10 ${paid
                ? 'border-[#f0aa84] bg-linear-to-br from-white via-[#fff9f4] to-[#ffebdf] shadow-[0_18px_48px_-24px_#cc633952]'
                : 'border-white bg-white/80 shadow-[0_14px_44px_-28px_#61374e42]'
              }`}>
                <h2 className="font-serif text-[1.7rem] leading-tight tracking-[-0.03em] md:min-h-[2.5em] lg:text-3xl">{title}</h2>
                <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <p className={`text-4xl font-semibold tracking-tight ${paid ? 'text-[#ad4321]' : 'text-[#252331]'}`}>
                    {paid ? price : 'Free'}
                    {paid && <span className="ml-2 text-sm font-medium tracking-normal">{currency}</span>}
                  </p>
                  <p className="text-sm text-[#645d68]">{paid ? 'One-time purchase' : 'Instant results'}</p>
                </div>
                <ul className="my-6 flex-1 list-disc space-y-3 border-t border-[#eedfd8] pt-6 pl-5 text-[0.95rem] leading-6 text-[#554c5b] marker:text-[#d96032]">
                  {features.map(feature => <li key={feature} className="pl-1">{feature}</li>)}
                </ul>
                {paid ? (
                  <Link href="/test?report=1" className="coral-action">Get My Guide</Link>
                ) : (
                  <Link href="/test" className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#dc8762] bg-white font-semibold text-[#aa421f] hover:bg-[#fff4ec]">
                    Take the Free Quiz
                  </Link>
                )}
              </article>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-[#645d68]">
            <span>Secure checkout</span>
            <span>No account needed</span>
            <a href="#sample" className="font-medium text-[#a34126] underline underline-offset-4">Explore the guide</a>
          </div>
        </div>
      </section>

      <section id="sample" className="mx-auto max-w-[73rem] scroll-mt-20 px-5 py-12 sm:px-10 sm:py-16">
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <div className="max-w-xl">
            <h2 className="text-balance font-serif text-4xl leading-[1.08] tracking-[-0.04em] lg:text-5xl">Inside your relationship guide</h2>
            <p className="mt-4 text-pretty leading-7 text-[#645d68] sm:text-lg">
              Explore what your answers reveal about connection, communication, and the changes you want to make.
            </p>
          </div>
          <Image src="/result_deep_icon_rt.png" alt="" width={413} height={349} className="w-44 sm:mr-8 sm:w-56 lg:w-64" />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reportSections.map(({ title, description, icon: Icon, tone }) => (
            <article key={title} className="rounded-3xl border border-[#efe3db] bg-white/80 p-6 sm:p-7">
              <span className={`grid h-11 w-11 place-items-center rounded-full ${tone}`}>
                <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-2xl tracking-tight">{title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-[#645d68]">{description}</p>
            </article>
          ))}
        </div>
        <details className="mx-auto mt-8 max-w-2xl">
          <summary className="cursor-pointer text-center font-semibold text-[#973c23]">Preview sample guide pages</summary>
          <GuideSample />
        </details>
      </section>

      <section className="border-t border-[#eee1dc] bg-linear-to-br from-[#fff4eb] to-[#f6f1fc] px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-4xl tracking-[-0.04em] sm:text-5xl">How it works</h2>
            <p className="mt-4 max-w-md leading-7 text-[#645d68]">
              Your report is usually ready within minutes of payment. For details, see the{' '}
              <Link href="/delivery-policy" className="font-medium text-[#a9502b] underline decoration-peach-300 underline-offset-4 hover:decoration-current">delivery</Link>
              {' '}and{' '}
              <Link href="/refund-policy" className="font-medium text-[#a9502b] underline decoration-peach-300 underline-offset-4 hover:decoration-current">refund policies</Link>.
            </p>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#645d68]">
              The quiz and report are educational and do not provide a clinical diagnosis.
            </p>
          </div>
          <ol className="divide-y divide-warm-200 rounded-[2rem] border border-[#efe3db] bg-white/80 px-5 sm:px-7">
            {purchaseSteps.map(({ title, description }, index) => (
              <li key={title} className="flex items-start gap-4 py-5 sm:gap-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ffebdf] font-medium text-[#ad4321]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#645d68]">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
