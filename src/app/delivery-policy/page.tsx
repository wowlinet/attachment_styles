import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS_DETAILS, RELATIONSHIP_REPORT_PRODUCT } from '@/lib/product';

export const metadata: Metadata = {
  title: 'Digital Delivery Policy',
  description:
    'Digital delivery timing and support information for AttachmentStyles.io relationship reports.',
};

export default function DeliveryPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link
          href="/pricing"
          className="text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to product details
        </Link>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-950">
          Digital Delivery Policy
        </h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: July 24, 2026</p>

        <div className="mt-10 space-y-5 text-base leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-blue-700 [&_a]:underline [&_h2]:pt-5 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-950 [&_li]:ml-6 [&_li]:list-disc">
          <p>
            The {RELATIONSHIP_REPORT_PRODUCT.name} is a digital product.
            There is no physical shipment, shipping fee, or recurring subscription.
          </p>

          <h2>Delivery method</h2>
          <p>
            After Waffo confirms payment, the report is generated from the completed
            quiz responses and made available in the buyer&apos;s browser. A private link
            is also sent to the email address entered at checkout.
          </p>

          <h2>Delivery time</h2>
          <p>
            Reports are normally available on screen within a few minutes. Email
            delivery may take up to 10 minutes. Network, email-provider, or AI-service
            delays can occasionally extend delivery time.
          </p>

          <h2>If delivery is delayed</h2>
          <ul>
            <li>Check the spam or junk folder for the delivery email.</li>
            <li>Keep the payment confirmation and Waffo order ID.</li>
            <li>
              Contact{' '}
              <a href={`mailto:${BUSINESS_DETAILS.supportEmail}`}>
                {BUSINESS_DETAILS.supportEmail}
              </a>{' '}
              if the report is not available within 24 hours.
            </li>
          </ul>

          <h2>Delivery requirements</h2>
          <p>
            The buyer must complete the Attachment Styles Quiz, provide a valid email
            address, use a supported modern browser, and keep the browser page open
            while the report is generated. The buyer is responsible for checking that
            the email address entered at checkout is accurate.
          </p>

          <h2>Failed delivery</h2>
          <p>
            If we cannot generate or deliver the report because of our service, we
            will attempt redelivery or provide a refund under our{' '}
            <Link href="/refund-policy">Refund Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
