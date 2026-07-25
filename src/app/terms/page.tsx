import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BUSINESS_DETAILS,
  formatProductPrice,
  RELATIONSHIP_REPORT_PRODUCT,
} from '@/lib/product';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms for using AttachmentStyles.io quizzes, content, and paid personalized relationship reports.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-semibold text-blue-700 hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-950">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: July 24, 2026</p>

        <div className="mt-10 space-y-5 text-base leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-blue-700 [&_a]:underline [&_h2]:pt-5 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-950 [&_li]:ml-6 [&_li]:list-disc">
          <p>
            These Terms govern use of {BUSINESS_DETAILS.tradingName}, including its
            free quizzes, educational articles, AI-generated previews, and paid
            personalized digital reports. By using the service or placing an order,
            you agree to these Terms.
          </p>
          <p>
            {BUSINESS_DETAILS.tradingName} is the public trading name used by the
            individual seller operating the {BUSINESS_DETAILS.brandName} website.
            Identity, address, and other verification information provided privately
            to payment processors must match the account holder&apos;s official
            documents.
          </p>

          <h2>Service and merchant</h2>
          <p>
            {BUSINESS_DETAILS.tradingName} provides{' '}
            {BUSINESS_DETAILS.serviceType.toLowerCase()} through{' '}
            {BUSINESS_DETAILS.website}. Merchant support is available at{' '}
            <a href={`mailto:${BUSINESS_DETAILS.supportEmail}`}>
              {BUSINESS_DETAILS.supportEmail}
            </a>
            .
          </p>

          <h2>Free and paid services</h2>
          <p>
            The core Attachment Styles Quiz and its standard result are free. The{' '}
            {RELATIONSHIP_REPORT_PRODUCT.name} is an optional one-time digital
            purchase priced at {formatProductPrice()} USD. The checkout page shows
            the total before you authorize payment. There is no recurring
            subscription and no physical shipping.
          </p>

          <h2>Order and payment</h2>
          <p>
            PayPal processes payment. An order is accepted only after PayPal confirms
            completed payment. We may reject or refund an order when payment cannot
            be verified, the quiz is incomplete, fraud is suspected, or fulfillment
            is not reasonably possible.
          </p>

          <h2>Digital delivery</h2>
          <p>
            The paid report is generated from the completed quiz responses and
            delivered on screen, with an email delivery request sent to the address
            entered at checkout. Typical timing and troubleshooting steps are
            described in our <Link href="/delivery-policy">Digital Delivery Policy</Link>.
          </p>

          <h2>Refunds and cancellations</h2>
          <p>
            Refund eligibility, time limits, and the process for reporting duplicate,
            unauthorized, incomplete, or failed delivery are described in our{' '}
            <Link href="/refund-policy">Refund Policy</Link>. Those terms do not
            restrict non-waivable consumer rights.
          </p>

          <h2>Educational purpose</h2>
          <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-5 text-amber-950">
            The quizzes, previews, articles, and reports are educational
            self-reflection content. They are not a clinical assessment, diagnosis,
            medical advice, mental health treatment, or crisis service.
          </div>
          <p>
            Results depend on self-reported responses and may be incomplete or
            inaccurate. Do not use the service as a substitute for professional care
            or to make medical, safety, employment, legal, or other high-stakes
            decisions.
          </p>

          <h2>Eligibility and acceptable use</h2>
          <p>
            You must be at least 13 to use the site and legally able to make the
            purchase in your jurisdiction. If you are under the age of legal
            majority, use the service only with permission from a parent or guardian.
            You agree not to:
          </p>
          <ul>
            <li>Use the service unlawfully or to harm another person.</li>
            <li>Attempt to bypass payment or access controls.</li>
            <li>Disrupt, scrape, reverse engineer, or overload the service.</li>
            <li>Misrepresent quiz output as professional or clinical advice.</li>
            <li>Infringe our or another party&apos;s intellectual property rights.</li>
          </ul>

          <h2>Intellectual property and personal license</h2>
          <p>
            The service, quiz content, design, and original materials belong to
            {` ${BUSINESS_DETAILS.tradingName}`} or its licensors. A paid report is
            licensed to the purchaser for personal, non-commercial use. You may save
            or print your own report, but may not resell, publish, or commercially
            distribute the service or its content.
          </p>

          <h2>AI-generated content</h2>
          <p>
            Personalized content may be generated with artificial intelligence. It
            can contain errors, omissions, or language that does not fit your
            situation. Use your judgment and consult a qualified professional when
            appropriate.
          </p>

          <h2>Availability and changes</h2>
          <p>
            We may maintain, update, suspend, or discontinue features. If a service
            interruption prevents fulfillment of a paid order, the remedies in our
            Refund Policy apply.
          </p>

          <h2>Disclaimer and limitation of liability</h2>
          <p>
            To the extent permitted by law, the service is provided “as is” and
            “as available.” We do not guarantee that quiz or report content will be
            error-free or suitable for a particular purpose. To the extent permitted
            by law, our aggregate liability relating to a paid order will not exceed
            the amount paid for that order. This limitation does not apply where the
            law does not permit it.
          </p>

          <h2>Privacy</h2>
          <p>
            Our <Link href="/privacy">Privacy Policy</Link> explains how quiz,
            delivery, payment-status, and technical information is handled by us and
            our service providers.
          </p>

          <h2>Changes to these Terms</h2>
          <p>
            We may update these Terms. The date above identifies the current version.
            Changes apply prospectively unless law requires otherwise.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these Terms or a purchase can be sent to{' '}
            <a href={`mailto:${BUSINESS_DETAILS.supportEmail}`}>
              {BUSINESS_DETAILS.supportEmail}
            </a>
            . We aim to respond {BUSINESS_DETAILS.responseTime}. See the{' '}
            <Link href="/contact">Contact page</Link> for merchant information.
          </p>
        </div>
      </div>
    </div>
  );
}
