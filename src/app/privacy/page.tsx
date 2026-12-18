import type { Metadata } from 'next';
import Link from 'next/link';
import { BUSINESS_DETAILS } from '@/lib/product';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How AttachmentStyles.io handles quiz responses, report delivery information, payments, analytics, and privacy requests.',
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This Privacy Policy explains how {BUSINESS_DETAILS.tradingName} handles
        information when you use our quizzes, educational content, and paid
        personalized digital reports.
      </p>

      <h2>Information we handle</h2>
      <h3>Quiz responses and results</h3>
      <p>
        Quiz progress and results are stored in your browser&apos;s local storage so
        you can return to them on the same device. When you request AI-generated
        insights or purchase a personalized report, the relevant responses, scores,
        and attachment-style result are transmitted to our server for processing.
      </p>

      <h3>Report purchase and delivery information</h3>
      <p>
        When you purchase a report, we handle the email address you provide, Waffo
        order and transaction identifiers, payment status, purchase amount, and the
        quiz information needed to create and deliver the report, including your verified quiz preview when available and any optional practice focus you select. Daily exercise checkmarks are stored only in this browser. We do not receive
        or store your full card number or complete payment credentials.
      </p>

      <h3>Technical and analytics data</h3>
      <p>
        Our hosting provider may process IP addresses, browser details, request logs,
        device information, pages visited, and timestamps for delivery, security, and
        troubleshooting. If configured, Google Analytics and Microsoft Clarity may
        process usage and interaction data under their own privacy terms.
      </p>

      <h2>How we use information</h2>
      <ul>
        <li>Provide quiz results and requested AI-generated insights.</li>
        <li>Create, confirm, and fulfill paid report orders.</li>
        <li>Send the purchased report and respond to customer support requests.</li>
        <li>Prevent fraud, duplicate fulfillment, misuse, and security incidents.</li>
        <li>Understand aggregate site usage and improve the service.</li>
        <li>Meet accounting, tax, dispute, and other legal obligations.</li>
      </ul>

      <h2>Service providers</h2>
      <p>We use service providers only for specific operating purposes:</p>
      <ul>
        <li>
          <strong>Waffo</strong> processes checkout and payment. Waffo handles your
          payment account and financial data under its own privacy statement.
        </li>
        <li>
          <strong>DeepSeek</strong> processes quiz-derived prompts to generate AI
          insights and personalized report content. For the free quiz preview,
          the prompt includes all 12 questions, your selected responses and
          the scores for the four styles. We do not intentionally include
          your payment credentials in these prompts.
        </li>
        <li>
          <strong>Cloudflare D1</strong> stores purchase records, quiz answers used for
          fulfillment, and the generated report.
        </li>
        <li>
          <strong>Resend</strong> receives the delivery email address and the private
          report link to deliver your report.
        </li>
        <li>
          <strong>Hosting and analytics providers</strong> operate, secure, and
          measure the website when those services are configured.
        </li>
      </ul>

      <h2>Legal bases and choices</h2>
      <p>
        Depending on your location, we process information to perform our contract
        with you, pursue legitimate interests such as security and service
        improvement, comply with law, or based on consent where required. You may
        choose not to purchase a report; the core quiz remains available without a
        paid order.
      </p>

      <h2>Retention</h2>
      <p>
        Quiz data in local storage remains until you clear it or reset the quiz.
        Service providers and transaction systems may retain order, delivery, fraud,
        and support records for the periods needed to provide the service, resolve
        disputes, and meet legal obligations. We do not intentionally retain full
        payment credentials.
      </p>

      <h2>International processing</h2>
      <p>
        Our service providers may process information in countries other than your
        own. Their privacy terms and legally required safeguards govern those
        transfers.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on your location, you may have rights to access, correct, delete,
        restrict, or object to certain processing, and to receive a portable copy of
        certain information. You can delete browser-stored quiz data through your
        browser settings. To make another privacy request, contact us using the
        details below. We may need to verify your identity.
      </p>

      <h2>Security</h2>
      <p>
        We use HTTPS and reasonable technical and organizational safeguards. No
        internet transmission or storage method is completely secure, so we cannot
        guarantee absolute security.
      </p>

      <h2>Children</h2>
      <p>
        The service is not intended for children under 13, and paid reports may only
        be purchased by someone legally able to enter the transaction in their
        jurisdiction.
      </p>

      <h2>Educational-purpose notice</h2>
      <p>
        Quiz results and reports are educational self-reflection content. They are
        not medical advice, diagnosis, treatment, or a substitute for a qualified
        professional.
      </p>

      <h2>Contact us</h2>
      <p>
        Email{' '}
        <a href={`mailto:${BUSINESS_DETAILS.supportEmail}`}>
          {BUSINESS_DETAILS.supportEmail}
        </a>{' '}
        for privacy questions or requests. We aim to respond{' '}
        {BUSINESS_DETAILS.responseTime}. See our <Link href="/contact">Contact page</Link>{' '}
        for merchant and support information.
      </p>
    </LegalPage>
  );
}

function LegalPage({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-semibold text-blue-700 hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-950">
          {title}
        </h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: July 24, 2026</p>
        <div className="mt-10 space-y-5 text-base leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-blue-700 [&_a]:underline [&_h2]:pt-5 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-950 [&_h3]:pt-3 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-gray-900 [&_li]:ml-6 [&_li]:list-disc">
          {children}
        </div>
      </div>
    </div>
  );
}
