import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, ClipboardList, Compass, HeartHandshake, LockKeyhole, Mail, MessageCircle, Sprout } from 'lucide-react';
import {
  BUSINESS_DETAILS,
  formatProductPrice,
  RELATIONSHIP_REPORT_PRODUCT,
} from '@/lib/product';

export const metadata: Metadata = {
  title: 'Pricing | Personalized Attachment Report',
  description:
    'See what is included in the personalized AttachmentStyles.io relationship report, its price, digital delivery details, and refund terms.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: `Personalized Attachment Relationship Report — ${formatProductPrice()} ${RELATIONSHIP_REPORT_PRODUCT.currency}`,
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
    title: `Personalized Attachment Relationship Report — ${formatProductPrice()} ${RELATIONSHIP_REPORT_PRODUCT.currency}`,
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
  'Primary and secondary attachment patterns',
  'Relationship strengths, triggers, and blind spots',
  'Communication needs and compatibility insights',
  'A practical roadmap for more secure connection',
];

const reportSections = [
  {
    title: 'Patterns & triggers',
    description: 'See what tends to activate your attachment pattern and how it shapes the way you respond to closeness, distance, or conflict.',
    icon: Compass,
    tone: 'bg-peach-100 text-warm-700',
  },
  {
    title: 'Communication & compatibility',
    description: 'Explore how you express your needs and where different attachment styles may complement or challenge yours.',
    icon: MessageCircle,
    tone: 'bg-mint-100 text-[#326650]',
  },
  {
    title: 'Your growth roadmap',
    description: 'Find reflection prompts and small practices for building more secure habits in everyday relationships.',
    icon: Sprout,
    tone: 'bg-rose-100 text-[#915050]',
  },
];

const purchaseSteps = [
  {
    title: 'Take the free quiz',
    description: 'Complete the 12 questions and review your results.',
    icon: ClipboardList,
  },
  {
    title: 'Unlock the full report',
    description: 'Enter your delivery email and make a one-time payment through Waffo.',
    icon: LockKeyhole,
  },
  {
    title: 'Open your report',
    description: 'Read it online when it’s ready or return to it through the private link in your email.',
    icon: Mail,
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
    <div className="overflow-hidden bg-cream text-warm-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <section className="home-hero-gradient relative border-b border-warm-200/60 px-5 pb-14 pt-13 sm:pb-20 sm:pt-18">
        <div aria-hidden="true" className="home-grid-pattern pointer-events-none absolute inset-0 opacity-45" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-mint-200/40 blur-[90px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 bottom-6 h-80 w-80 rounded-full bg-peach-200/40 blur-[90px]" />

        <div className="relative mx-auto max-w-5xl">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-balance text-[2.65rem] font-medium leading-[1.08] tracking-[-0.05em] sm:text-6xl">
              Discover your <span className="text-[#a9502b]">attachment style</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-7 text-warm-600 sm:text-lg">
              Start with the free quiz. Go deeper with a personalized relationship report based on your answers.
            </p>
          </div>

          <div className="mx-auto mt-9 grid max-w-lg gap-5 md:mt-11 md:max-w-none md:grid-cols-2 md:gap-6">
            <article className="flex flex-col rounded-[2rem] border border-warm-200/80 bg-white/90 p-6 shadow-[0_20px_58px_-44px_rgba(74,63,50,0.4)] sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint-100 text-[#326650]">
                <Compass className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-semibold tracking-tight">Attachment Styles Quiz</h2>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-4xl font-semibold tracking-[-0.05em]">Free</p>
                <p className="text-sm text-warm-600">Instant results</p>
              </div>
              <ul className="mt-6 flex-1 space-y-3.5 border-t border-warm-100 pt-6">
                {freeFeatures.map(feature => (
                  <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-warm-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#326650]" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/test" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full border border-warm-300 bg-white px-5 py-3 text-center text-sm font-semibold text-warm-800 transition-colors hover:border-warm-400 hover:bg-warm-50">
                Take the free quiz
              </Link>
            </article>

            <article className="flex flex-col rounded-[2rem] border border-peach-300 bg-gradient-to-br from-white via-warm-50 to-peach-100 p-6 shadow-[0_25px_65px_-39px_rgba(169,80,43,0.38)] sm:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach-100 text-[#a9502b]">
                <HeartHandshake className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-semibold tracking-tight">Personalized Relationship Report</h2>
              <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-4xl font-semibold tracking-[-0.05em]">{price} <span className="text-sm font-semibold tracking-normal text-warm-600">{currency}</span></p>
                <p className="text-sm text-warm-600">One-time purchase</p>
              </div>
              <ul className="mt-6 flex-1 space-y-3.5 border-t border-peach-200/80 pt-6">
                {reportFeatures.map(feature => (
                  <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-warm-700">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#a9502b]" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/test?report=1" className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#a9502b] px-5 py-3 text-center text-sm font-semibold text-white shadow-[0_12px_24px_-14px_rgba(169,80,43,0.65)] transition-colors hover:bg-[#8b4021]">
                Get my report
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
              </Link>
            </article>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-sm text-warm-600">
            <span className="inline-flex items-center gap-2">
              <LockKeyhole className="h-4 w-4 text-warm-600" strokeWidth={1.7} aria-hidden="true" />
              Secure checkout with Waffo
            </span>
            <span>No account needed</span>
            <a href="#sample" className="font-medium text-[#a9502b] underline decoration-peach-300 underline-offset-4 hover:decoration-current">
              Explore the report
            </a>
          </div>
        </div>
      </section>

      <section id="sample" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Inside your relationship report</h2>
          <p className="mt-4 text-pretty leading-7 text-warm-600">
            Explore what your answers reveal about connection, communication, and the changes you want to make.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reportSections.map(({ title, description, icon: Icon, tone }) => (
            <article key={title} className="rounded-3xl border border-warm-200/80 bg-white p-6 sm:p-7">
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}>
                <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-warm-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-warm-200/60 bg-warm-50 px-5 py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <h2 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl">How it works</h2>
            <p className="mt-4 max-w-md leading-7 text-warm-600">
              Your report is usually ready within minutes of payment. For details, see the{' '}
              <Link href="/delivery-policy" className="font-medium text-[#a9502b] underline decoration-peach-300 underline-offset-4 hover:decoration-current">delivery</Link>
              {' '}and{' '}
              <Link href="/refund-policy" className="font-medium text-[#a9502b] underline decoration-peach-300 underline-offset-4 hover:decoration-current">refund policies</Link>.
            </p>
            <p className="mt-5 max-w-md text-sm leading-6 text-warm-600">
              The quiz and report are educational and do not provide a clinical diagnosis.
            </p>
          </div>
          <ol className="divide-y divide-warm-200 rounded-[2rem] border border-warm-200/80 bg-white px-5 sm:px-7">
            {purchaseSteps.map(({ title, description, icon: Icon }) => (
              <li key={title} className="flex items-start gap-4 py-5 sm:gap-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-warm-100 text-warm-700">
                  <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-warm-600">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
