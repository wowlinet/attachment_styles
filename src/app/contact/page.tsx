import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS_DETAILS } from '@/lib/product';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact and merchant information for AttachmentStyles.io.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-600">
          Merchant support
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-warm-900">
          Contact {BUSINESS_DETAILS.tradingName}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-warm-600">
          Questions about a product, delivery, payment, refund, or privacy request?
          Contact us by email and include your PayPal order ID when the request
          concerns a purchase.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section className="rounded-3xl border border-warm-200 bg-white p-7">
            <h2 className="text-xl font-bold text-warm-900">Customer support</h2>
            <p className="mt-4 text-sm leading-7 text-warm-600">
              Email:{' '}
              <a
                href={`mailto:${BUSINESS_DETAILS.supportEmail}`}
                className="font-semibold text-blue-700 underline"
              >
                {BUSINESS_DETAILS.supportEmail}
              </a>
            </p>
            <p className="mt-2 text-sm leading-7 text-warm-600">
              Response time: {BUSINESS_DETAILS.responseTime}
            </p>
          </section>

          <section className="rounded-3xl border border-warm-200 bg-white p-7">
            <h2 className="text-xl font-bold text-warm-900">Merchant information</h2>
            <dl className="mt-4 space-y-3 text-sm leading-6 text-warm-600">
              <div>
                <dt className="font-semibold text-warm-900">Trading name (商用名)</dt>
                <dd>{BUSINESS_DETAILS.tradingName}</dd>
              </div>
              <div>
                <dt className="font-semibold text-warm-900">Website brand</dt>
                <dd>{BUSINESS_DETAILS.brandName}</dd>
              </div>
              {BUSINESS_DETAILS.legalName && (
                <div>
                  <dt className="font-semibold text-warm-900">Legal business name</dt>
                  <dd>{BUSINESS_DETAILS.legalName}</dd>
                </div>
              )}
              {BUSINESS_DETAILS.businessAddress && (
                <div>
                  <dt className="font-semibold text-warm-900">Business address</dt>
                  <dd>{BUSINESS_DETAILS.businessAddress}</dd>
                </div>
              )}
              {BUSINESS_DETAILS.supportPhone && (
                <div>
                  <dt className="font-semibold text-warm-900">Support phone</dt>
                  <dd>{BUSINESS_DETAILS.supportPhone}</dd>
                </div>
              )}
              <div>
                <dt className="font-semibold text-warm-900">Website</dt>
                <dd>{BUSINESS_DETAILS.website}</dd>
              </div>
              <div>
                <dt className="font-semibold text-warm-900">Products</dt>
                <dd>{BUSINESS_DETAILS.serviceType}</dd>
              </div>
              <div>
                <dt className="font-semibold text-warm-900">Business model</dt>
                <dd>Online-only digital service; no customer-facing premises</dd>
              </div>
              <div>
                <dt className="font-semibold text-warm-900">Seller type</dt>
                <dd>Individual seller operating under a trading name</dd>
              </div>
              <div>
                <dt className="font-semibold text-warm-900">Support channel</dt>
                <dd>Email support only</dd>
              </div>
            </dl>
          </section>
        </div>

        <div className="mt-8 rounded-3xl bg-white p-7 text-sm leading-7 text-warm-600">
          <h2 className="text-xl font-bold text-warm-900">Purchase support</h2>
          <p className="mt-3">
            For the fastest resolution, include the purchaser email, PayPal order or
            transaction ID, purchase date, and a description of the issue. Never send
            us your password, full card number, or PayPal login credentials.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link href="/relationship-report" className="font-semibold text-blue-700 underline">
              Product details
            </Link>
            <Link href="/delivery-policy" className="font-semibold text-blue-700 underline">
              Delivery policy
            </Link>
            <Link href="/refund-policy" className="font-semibold text-blue-700 underline">
              Refund policy
            </Link>
            <Link href="/privacy" className="font-semibold text-blue-700 underline">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
