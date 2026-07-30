import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  CircleHelp,
  CircleX,
  Clock3,
  Mail,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BUSINESS_DETAILS } from '@/lib/product';

export const metadata: Metadata = {
  title: 'Payment Status',
  description: 'Review the status of your relationship report payment and next steps.',
  robots: {
    index: false,
    follow: false,
  },
};

type PaymentStatus = 'success' | 'failed' | 'cancelled' | 'unknown';

interface ThankYouPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const STATUS_CONTENT: Record<
  PaymentStatus,
  {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
    icon: typeof CheckCircle2;
    iconClass: string;
    iconWrapClass: string;
    badgeClass: string;
    primaryLabel: string;
    primaryHref: string;
  }
> = {
  success: {
    eyebrow: 'Payment confirmed',
    title: 'Thank you for your purchase.',
    description:
      'Your personalized relationship report is being prepared from your quiz responses.',
    note: 'Your report is normally available on screen within a few minutes. A delivery email may take up to 10 minutes.',
    icon: CheckCircle2,
    iconClass: 'text-mint-500',
    iconWrapClass: 'border-mint-200 bg-mint-100',
    badgeClass: 'border-mint-200 bg-mint-100 text-[#347a60]',
    primaryLabel: 'View my report',
    primaryHref: '/report',
  },
  failed: {
    eyebrow: 'Payment unsuccessful',
    title: 'We couldn’t complete your payment.',
    description:
      'Your report order was not completed. You can safely return and try the checkout again.',
    note: 'A failed payment should not create a completed order. Check your PayPal activity before retrying if you are unsure.',
    icon: CircleX,
    iconClass: 'text-rose-400',
    iconWrapClass: 'border-rose-200 bg-rose-100',
    badgeClass: 'border-rose-200 bg-rose-100 text-[#a85f6b]',
    primaryLabel: 'Try payment again',
    primaryHref: '/test',
  },
  cancelled: {
    eyebrow: 'Checkout cancelled',
    title: 'Your checkout was cancelled.',
    description:
      'No completed purchase was created. Your quiz result remains available when you are ready to return.',
    note: 'You have not been charged for a cancelled checkout. You can review the report details or restart payment at any time.',
    icon: X,
    iconClass: 'text-peach-500',
    iconWrapClass: 'border-peach-200 bg-peach-100',
    badgeClass: 'border-peach-200 bg-peach-100 text-[#a65f35]',
    primaryLabel: 'Return to my result',
    primaryHref: '/test',
  },
  unknown: {
    eyebrow: 'Payment status',
    title: 'Thank you for checking in.',
    description:
      'We could not determine the final payment status from this link.',
    note: 'Check your PayPal activity and confirmation email. If a payment completed but your report is unavailable, contact support with your PayPal order ID.',
    icon: Clock3,
    iconClass: 'text-[#6d8792]',
    iconWrapClass: 'border-[#d7e4e9] bg-[#edf3f6]',
    badgeClass: 'border-[#d7e4e9] bg-[#edf3f6] text-[#557784]',
    primaryLabel: 'Return to my result',
    primaryHref: '/test',
  },
};

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function resolvePaymentStatus(value: string | undefined): PaymentStatus {
  const status = value?.toLowerCase();

  if (status && ['success', 'approved', 'completed', 'paid'].includes(status)) {
    return 'success';
  }

  if (status && ['failed', 'failure', 'error', 'declined'].includes(status)) {
    return 'failed';
  }

  if (status && ['cancelled', 'canceled', 'cancel'].includes(status)) {
    return 'cancelled';
  }

  return 'unknown';
}

function getOrderReference(searchParams: Record<string, string | string[] | undefined>) {
  const value =
    firstValue(searchParams.orderId) ||
    firstValue(searchParams.order_id) ||
    firstValue(searchParams.token);

  return value && /^[A-Z0-9-]{8,40}$/i.test(value) ? value : null;
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const params = await searchParams;
  const status = resolvePaymentStatus(
    firstValue(params.status) || firstValue(params.payment)
  );
  const content = STATUS_CONTENT[status];
  const orderReference = getOrderReference(params);
  const StatusIcon = content.icon;

  return (
    <div className="relative min-h-[calc(100vh-8rem)] overflow-hidden bg-cream px-5 py-12 text-warm-900 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-mint-200/35 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-peach-200/40 blur-[110px]" />
      <div className="home-grid-pattern pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative mx-auto max-w-3xl">
        <div className="overflow-hidden rounded-[2rem] border border-warm-200 bg-white shadow-[0_32px_80px_-45px_rgba(74,63,50,0.38)]">
          <div className="border-b border-warm-200 bg-warm-50/80 px-6 py-5 sm:px-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] ${content.badgeClass}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                {content.eyebrow}
              </span>
              <span className="inline-flex items-center gap-2 text-xs text-warm-500">
                <ShieldCheck className="h-4 w-4 text-mint-500" strokeWidth={1.8} />
                Secure payment by PayPal
              </span>
            </div>
          </div>

          <div className="px-6 py-9 sm:px-10 sm:py-12">
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-[1.35rem] border ${content.iconWrapClass}`}
            >
              <StatusIcon className={`h-8 w-8 ${content.iconClass}`} strokeWidth={1.7} />
            </div>

            <h1 className="mt-7 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-warm-900 sm:text-5xl">
              {content.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base font-light leading-8 text-warm-600 sm:text-lg">
              {content.description}
            </p>

            {status === 'success' && (
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  ['1', 'Payment received'],
                  ['2', 'Report prepared'],
                  ['3', 'Delivered by email'],
                ].map(([number, label], index) => (
                  <div
                    key={number}
                    className={`flex items-center gap-3 rounded-2xl border p-4 ${
                      index === 0
                        ? 'border-mint-200 bg-mint-100/65'
                        : 'border-warm-200 bg-warm-50'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        index === 0
                          ? 'bg-mint-500 text-white'
                          : 'bg-white text-warm-400'
                      }`}
                    >
                      {index === 0 ? <Check className="h-4 w-4" /> : number}
                    </span>
                    <span className="text-xs font-semibold leading-5 text-warm-700">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 rounded-2xl border border-warm-200 bg-warm-50 p-5">
              <div className="flex items-start gap-3">
                <CircleHelp className="mt-0.5 h-5 w-5 shrink-0 text-peach-500" strokeWidth={1.8} />
                <div>
                  <p className="text-sm leading-7 text-warm-600">{content.note}</p>
                  {orderReference && (
                    <p className="mt-3 text-xs text-warm-500">
                      PayPal order reference:{' '}
                      <span className="font-mono font-semibold text-warm-700">
                        {orderReference}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={content.primaryHref}
                className="group inline-flex min-h-14 flex-1 items-center justify-center rounded-full bg-gradient-to-r from-[#ff6a52] via-[#ff7650] to-[#ff8748] px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_34px_-16px_rgba(255,106,82,0.72)] transition-all hover:-translate-y-0.5"
              >
                {content.primaryLabel}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/relationship-report"
                className="inline-flex min-h-14 flex-1 items-center justify-center rounded-full border border-warm-300 bg-white px-7 py-4 text-sm font-semibold text-warm-700 transition-all hover:-translate-y-0.5 hover:bg-warm-50"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Report details
              </Link>
            </div>
          </div>

          <div className="border-t border-warm-200 bg-warm-50/70 px-6 py-5 sm:px-10">
            <p className="flex flex-col gap-2 text-xs leading-6 text-warm-500 sm:flex-row sm:items-center sm:justify-between">
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-warm-400" />
                Need help with payment or delivery?
              </span>
              <a
                href={`mailto:${BUSINESS_DETAILS.supportEmail}`}
                className="font-semibold text-peach-500 transition-colors hover:text-peach-400"
              >
                {BUSINESS_DETAILS.supportEmail}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
