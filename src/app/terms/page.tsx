import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Attachment Styles Quiz - Understand the rules and guidelines for using our service.',
};

export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-gray-600">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Agreement to Terms</h2>
            <p className="text-gray-700 mb-4">
              By accessing or using the Attachment Styles Quiz website (&quot;Service&quot;), you agree to be
              bound by these Terms of Service (&quot;Terms&quot;). If you disagree with any part of these
              terms, you may not access the Service.
            </p>
            <p className="text-gray-700">
              These Terms apply to all visitors, users, and others who access or use the Service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Description of Service</h2>
            <p className="text-gray-700 mb-4">
              Attachment Styles Quiz is a free online tool designed to help users understand their
              attachment style in relationships. The Service includes:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>A 12-question assessment based on attachment theory</li>
              <li>Instant results showing your dominant attachment style</li>
              <li>Educational articles about attachment theory</li>
              <li>Resources for personal growth and relationship improvement</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Educational Purpose</h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded mb-4">
              <p className="text-gray-900 font-semibold mb-2">Important Disclaimer:</p>
              <p className="text-gray-700">
                This quiz is provided for <strong>educational and informational purposes only</strong>.
                It is NOT a professional psychological assessment, diagnosis, or medical advice.
              </p>
            </div>
            <p className="text-gray-700 mb-4">
              You understand and agree that:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>The quiz results are not a substitute for professional evaluation</li>
              <li>Results should not be used to make medical or mental health decisions</li>
              <li>You should consult qualified healthcare professionals for diagnosis and treatment</li>
              <li>The quiz is based on self-reported responses and may not be fully accurate</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">User Responsibilities</h2>
            <p className="text-gray-700 mb-4">
              When using our Service, you agree to:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Provide honest and accurate responses to quiz questions</li>
              <li>Use the Service for personal, non-commercial purposes only</li>
              <li>Not attempt to reverse engineer, modify, or exploit the Service</li>
              <li>Not use automated tools (bots, scrapers) to access the Service</li>
              <li>Not share or distribute quiz content without permission</li>
              <li>Respect intellectual property rights</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Age Requirement</h2>
            <p className="text-gray-700 mb-4">
              You must be at least 13 years old to use this Service. If you are between 13 and 18
              years old, you should use this Service with parental guidance and supervision.
            </p>
            <p className="text-gray-700">
              By using the Service, you represent that you meet these age requirements.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
            <p className="text-gray-700 mb-4">
              The Service and its original content, features, and functionality are owned by
              Attachment Styles Quiz and are protected by international copyright, trademark,
              patent, trade secret, and other intellectual property laws.
            </p>
            <p className="text-gray-700 mb-4">
              You may not:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Copy, modify, or create derivative works of the quiz or content</li>
              <li>Distribute, sell, or sublicense the quiz or content</li>
              <li>Use our branding, logos, or trademarks without permission</li>
              <li>Remove or alter copyright notices</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Links to Other Websites</h2>
            <p className="text-gray-700 mb-4">
              Our Service may contain links to third-party websites or services that are not owned
              or controlled by us. We have no control over, and assume no responsibility for, the
              content, privacy policies, or practices of any third-party websites or services.
            </p>
            <p className="text-gray-700">
              You acknowledge and agree that we shall not be responsible or liable for any damage
              or loss caused by your use of any third-party content, goods, or services.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimer of Warranties</h2>
            <p className="text-gray-700 mb-4">
              The Service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without
              warranties of any kind, either express or implied, including but not limited to:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Accuracy, reliability, or completeness of information</li>
              <li>Fitness for a particular purpose</li>
              <li>Non-infringement</li>
              <li>Uninterrupted or error-free operation</li>
            </ul>
            <p className="text-gray-700">
              We do not warrant that the Service will meet your requirements or that any errors
              will be corrected.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              To the maximum extent permitted by law, Attachment Styles Quiz shall not be liable
              for any indirect, incidental, special, consequential, or punitive damages, including:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Loss of profits, data, or goodwill</li>
              <li>Service interruption</li>
              <li>Personal injury or emotional distress</li>
              <li>Decisions made based on quiz results</li>
            </ul>
            <p className="text-gray-700">
              Our total liability shall not exceed $100 or the amount you paid to use the Service
              (which is zero for free users).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Indemnification</h2>
            <p className="text-gray-700 mb-4">
              You agree to indemnify, defend, and hold harmless Attachment Styles Quiz and its
              affiliates from any claims, damages, losses, liabilities, and expenses (including
              legal fees) arising from:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Your use of the Service</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any third-party rights</li>
              <li>Any decisions made based on quiz results</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Service Availability</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Modify, suspend, or discontinue the Service at any time</li>
              <li>Refuse service to anyone for any reason</li>
              <li>Change these Terms at any time</li>
              <li>Update quiz questions or content</li>
            </ul>
            <p className="text-gray-700">
              We will make reasonable efforts to notify users of significant changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Privacy</h2>
            <p className="text-gray-700 mb-4">
              Your use of the Service is also governed by our Privacy Policy. Please review our
              <Link href="/privacy" className="text-blue-600 hover:underline"> Privacy Policy</Link> to
              understand how we handle your information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
            <p className="text-gray-700 mb-4">
              These Terms shall be governed by and construed in accordance with the laws of the
              United States, without regard to its conflict of law provisions.
            </p>
            <p className="text-gray-700">
              Any disputes arising from these Terms or the Service shall be resolved through
              binding arbitration in accordance with applicable arbitration rules.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Severability</h2>
            <p className="text-gray-700 mb-4">
              If any provision of these Terms is found to be unenforceable or invalid, that provision
              shall be limited or eliminated to the minimum extent necessary, and the remaining
              provisions shall remain in full force and effect.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to Terms</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to modify or replace these Terms at any time. Material changes
              will be notified by:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Updating the &quot;Last updated&quot; date</li>
              <li>Posting a notice on the homepage</li>
              <li>Email notification (if we have your email)</li>
            </ul>
            <p className="text-gray-700">
              Continued use of the Service after changes constitutes acceptance of the new Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about these Terms, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> legal@attachmentstylesquiz.com
              </p>
              <p className="text-gray-700">
                <strong>Response Time:</strong> We aim to respond within 5 business days
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Acknowledgment</h2>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
              <p className="text-gray-900 font-semibold mb-2">By using this Service, you acknowledge that:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>You have read and understood these Terms of Service</li>
                <li>You agree to be bound by these Terms</li>
                <li>You understand this is for educational purposes only</li>
                <li>You will not use results as a substitute for professional advice</li>
                <li>You are responsible for decisions based on quiz results</li>
              </ul>
            </div>
          </section>
        </div>

        {/* Back to Home Button */}
        <div className="mt-12 text-center">
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
