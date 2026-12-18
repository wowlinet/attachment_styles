import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS_DETAILS, RELATIONSHIP_REPORT_PRODUCT, formatProductPrice } from '@/lib/product';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description:
    'Refund and cancellation terms for AttachmentStyles.io digital relationship reports.',
};

export default function RefundPolicyPage() {
  return (
    <PolicyShell title="Refund Policy" updated="July 24, 2026">
      <p>
        This policy applies to the {formatProductPrice()} USD {RELATIONSHIP_REPORT_PRODUCT.name} (formerly the Personalized Attachment Relationship Report) sold by {BUSINESS_DETAILS.tradingName}.
        The report is a personalized digital product and no physical goods are
        shipped.
      </p>

      <h2>Before report generation begins</h2>
      <p>
        If payment has completed but report generation has not started, you may
        request cancellation and a full refund within 14 days of purchase.
      </p>

      <h2>After digital delivery</h2>
      <p>
        Because the report is personalized and made available immediately, purchases
        are generally not refundable once generation or delivery has begun, except
        where required by law or in the cases below.
      </p>

      <h2>When we will provide a refund</h2>
      <ul>
        <li>You were charged more than once for the same report.</li>
        <li>The report could not be generated or delivered because of our service.</li>
        <li>The delivered report is materially incomplete or technically unusable.</li>
        <li>The payment was unauthorized, subject to Waffo&apos;s investigation.</li>
        <li>Applicable consumer law gives you an additional right to a refund.</li>
      </ul>

      <h2>How to request a refund</h2>
      <p>
        Email{' '}
        <a href={`mailto:${BUSINESS_DETAILS.supportEmail}`}>
          {BUSINESS_DETAILS.supportEmail}
        </a>{' '}
        within 30 days of the transaction. Include the email used at checkout, the
        Waffo transaction or order ID, the purchase date, and a short description
        of the issue. We normally respond {BUSINESS_DETAILS.responseTime}. Approved
        refunds are returned to the original payment method; Waffo and your
        financial institution control final posting time.
      </p>

      <h2>Charge disputes</h2>
      <p>
        Please contact us first so we can investigate promptly. Nothing in this
        policy limits your rights under applicable Waffo purchase terms or
        applicable law.
      </p>
    </PolicyShell>
  );
}

function PolicyShell({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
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
          {title}
        </h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: {updated}</p>
        <div className="mt-10 space-y-5 text-base leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-blue-700 [&_a]:underline [&_h2]:pt-5 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-950 [&_li]:ml-6 [&_li]:list-disc">
          {children}
        </div>
      </div>
    </div>
  );
}
