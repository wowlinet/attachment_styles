import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Clock3,
  FileText,
  HeartHandshake,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  BUSINESS_DETAILS,
  formatProductPrice,
  RELATIONSHIP_REPORT_PRODUCT,
} from '@/lib/product';
import PayPalAcceptanceMark from '@/components/PayPalAcceptanceMark';

export const metadata: Metadata = {
  title: 'Personalized Attachment Relationship Report',
  description:
    'See what is included in the personalized AttachmentStyles.io relationship report, its price, digital delivery details, and refund terms.',
  alternates: {
    canonical: '/relationship-report',
  },
  openGraph: {
    title: 'Personalized Attachment Relationship Report — $3.99 USD',
    description:
      'One-time personalized digital report with attachment patterns, triggers, compatibility insights, and a practical growth roadmap.',
    url: '/relationship-report',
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
    title: 'Personalized Attachment Relationship Report — $3.99 USD',
    description:
      'A one-time personalized digital report generated from your completed attachment-style quiz.',
    images: ['/og.png'],
  },
};

const reportSections = [
  'Core attachment style and secondary pattern analysis',
  'Relationship strengths, triggers, and blind spots',
  'Communication needs and recurring conflict patterns',
  'Compatibility insights across attachment styles',
  'A practical growth roadmap and secure-attachment plan',
];

const sampleInsights = [
  {
    label: 'Relationship pattern',
    text: 'Understand the situations that activate your attachment system and how you tend to respond.',
  },
  {
    label: 'Communication guide',
    text: 'Translate your emotional needs into direct, respectful language you can actually use.',
  },
  {
    label: 'Growth roadmap',
    text: 'Follow concrete reflection prompts and small practices for building more secure patterns.',
  },
];

export default function RelationshipReportProductPage() {
  const price = formatProductPrice();
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || 'https://attachmentstyles.io';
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
      url: `${baseUrl.replace(/\/$/, '')}/relationship-report`,
      priceCurrency: RELATIONSHIP_REPORT_PRODUCT.currency,
      price: RELATIONSHIP_REPORT_PRODUCT.price,
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  return (
    <div className="bg-cream text-warm-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <section className="relative overflow-hidden border-b border-warm-200/60">
        <div className="absolute -right-20 top-8 h-72 w-72 rounded-full bg-peach-100/70 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-blue-100/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-peach-200 bg-white/80 px-4 py-2 text-sm font-semibold text-peach-700">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              One-time digital purchase
            </div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-[-0.045em] text-warm-900 sm:text-5xl lg:text-6xl">
              Your attachment patterns, turned into a practical relationship guide
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-warm-600">
              The Personalized Attachment Relationship Report is generated from your
              completed quiz responses. It explains your patterns in plain language and
              gives you a focused plan for healthier communication and connection.
            </p>

            <div className="mt-8 flex flex-wrap items-end gap-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-warm-500">
                  Total price
                </p>
                <p className="mt-1 text-4xl font-bold tracking-tight text-warm-900">
                  {price}{' '}
                  <span className="text-base font-semibold text-warm-500">USD</span>
                </p>
              </div>
              <div className="pb-1 text-sm leading-6 text-warm-500">
                No subscription
                <br />
                No physical shipping
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/test"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#ff6a52] via-[#ff7650] to-[#ff8748] px-7 py-4 font-semibold text-white shadow-[0_18px_34px_-16px_rgba(255,106,82,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_38px_-15px_rgba(255,106,82,0.82)]"
              >
                <Sparkles className="h-5 w-5 shrink-0 fill-white text-white" strokeWidth={1.6} aria-hidden="true" />
                Take the quiz, then buy
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <a
                href="#sample"
                className="inline-flex items-center justify-center rounded-2xl border border-warm-300 bg-white px-7 py-4 font-semibold text-warm-800 transition hover:border-warm-400"
              >
                Preview what is included
              </a>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-6 text-warm-500">
              This is educational self-reflection content, not a medical or mental
              health diagnosis. Payment is processed securely by PayPal.
            </p>
            <div className="mt-5">
              <PayPalAcceptanceMark />
            </div>
          </div>

          <div className="rounded-[2rem] border border-warm-200/70 bg-white p-6 shadow-[0_30px_80px_-45px_rgba(55,40,28,0.35)] sm:p-8">
            <div className="flex items-center justify-between border-b border-warm-100 pb-5">
              <div>
                <p className="text-sm font-semibold text-peach-600">PERSONALIZED REPORT</p>
                <p className="mt-1 text-xl font-bold text-warm-900">
                  Attachment Relationship Blueprint
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-peach-100 text-peach-600">
                <HeartHandshake className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>
            <div className="mt-6 space-y-4">
              {reportSections.map((item) => (
                <div key={item} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[15px] leading-6 text-warm-600">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-warm-50 p-4">
                <FileText className="h-5 w-5 text-blue-600" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-warm-900">Personalized</p>
                <p className="mt-1 text-xs leading-5 text-warm-500">
                  Based on your quiz answers
                </p>
              </div>
              <div className="rounded-2xl bg-warm-50 p-4">
                <Clock3 className="h-5 w-5 text-blue-600" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-warm-900">Fast delivery</p>
                <p className="mt-1 text-xs leading-5 text-warm-500">
                  Usually ready in minutes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="sample" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">
            Product preview
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-warm-900 sm:text-4xl">
            A clear report you can return to
          </h2>
          <p className="mt-4 text-base leading-7 text-warm-600">
            Your report is organized into focused sections, with explanations and
            actions tailored to the patterns reflected in your answers.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {sampleInsights.map((item, index) => (
            <article
              key={item.label}
              className="rounded-3xl border border-warm-200/70 bg-white p-7 shadow-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">
                {index + 1}
              </div>
              <h3 className="mt-5 text-xl font-bold text-warm-900">{item.label}</h3>
              <p className="mt-3 text-sm leading-7 text-warm-600">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-warm-200/60 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-peach-600">
                How fulfillment works
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-warm-900">
                Quiz, pay, receive
              </h2>
              <p className="mt-4 text-base leading-7 text-warm-600">
                The report is a digital product personalized to one completed quiz.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ['1', 'Complete the free quiz', 'Your answers create the source profile.'],
                ['2', 'Pay once with PayPal', `${price} USD, with no recurring charge.`],
                ['3', 'Open your report', 'View it on screen and receive the delivery email.'],
              ].map(([number, title, text]) => (
                <div key={number} className="rounded-3xl bg-warm-50 p-6">
                  <p className="text-sm font-bold text-blue-600">STEP {number}</p>
                  <h3 className="mt-3 font-bold text-warm-900">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-warm-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-3xl border border-warm-200 bg-white p-6">
            <LockKeyhole className="h-6 w-6 text-blue-600" aria-hidden="true" />
            <h3 className="mt-4 font-bold text-warm-900">Secure payment</h3>
            <p className="mt-2 text-sm leading-6 text-warm-600">
              PayPal processes the payment. We do not receive or store your full
              card or PayPal account details.
            </p>
          </div>
          <div className="rounded-3xl border border-warm-200 bg-white p-6">
            <Mail className="h-6 w-6 text-blue-600" aria-hidden="true" />
            <h3 className="mt-4 font-bold text-warm-900">Digital delivery</h3>
            <p className="mt-2 text-sm leading-6 text-warm-600">
              No shipping is required. Reports are normally available on screen
              within minutes after payment.
            </p>
          </div>
          <div className="rounded-3xl border border-warm-200 bg-white p-6">
            <ShieldCheck className="h-6 w-6 text-blue-600" aria-hidden="true" />
            <h3 className="mt-4 font-bold text-warm-900">Published policies</h3>
            <p className="mt-2 text-sm leading-6 text-warm-600">
              Review our{' '}
              <Link href="/refund-policy" className="font-semibold text-blue-700 underline">
                refund policy
              </Link>{' '}
              and{' '}
              <Link href="/delivery-policy" className="font-semibold text-blue-700 underline">
                delivery policy
              </Link>{' '}
              before purchase.
            </p>
          </div>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-peach-200 bg-gradient-to-br from-peach-100/90 via-white to-mint-100/75 px-6 py-10 shadow-[0_24px_65px_-42px_rgba(117,73,45,0.38)] sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-peach-200/55 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-56 w-56 rounded-full bg-mint-200/45 blur-3xl" />

          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-peach-200 bg-white/75 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-peach-500 shadow-[0_8px_24px_-20px_rgba(212,128,74,0.55)]">
              <Sparkles className="h-4 w-4 fill-peach-500" strokeWidth={1.6} aria-hidden="true" />
              One-time purchase · {price} USD
            </div>
            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.035em] text-warm-900 sm:text-4xl">
              Ready for your personalized blueprint?
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-warm-600 sm:text-base">
              Complete the 12-question quiz, review your free results, and unlock
              your personalized relationship report securely with PayPal.
            </p>
          </div>
          <Link
            href="/test"
            className="group relative mt-8 inline-flex min-h-14 w-full shrink-0 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#ff6a52] via-[#ff7650] to-[#ff8748] px-7 py-4 font-semibold text-white shadow-[0_18px_34px_-16px_rgba(255,106,82,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_38px_-15px_rgba(255,106,82,0.82)] sm:w-auto lg:mt-0"
          >
            <Sparkles className="h-5 w-5 shrink-0 fill-white text-white" strokeWidth={1.6} aria-hidden="true" />
            Start the free quiz
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
