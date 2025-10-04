import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Attachment Styles Quiz - Learn how we protect your data and privacy.',
};

export default function PrivacyPage() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
            <p className="text-gray-700 mb-4">
              Welcome to Attachment Styles Quiz. We are committed to protecting your privacy and ensuring
              transparency about how we handle your information. This Privacy Policy explains our practices
              regarding data collection, use, and protection.
            </p>
            <p className="text-gray-700">
              By using our website and taking the quiz, you agree to the terms outlined in this Privacy Policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Information We Collect</h2>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Quiz Responses</h3>
            <p className="text-gray-700 mb-4">
              When you take the Attachment Styles Quiz, your responses and results are stored locally
              in your browser&apos;s localStorage. We do not transmit, collect, or store this information
              on our servers.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Automatically Collected Information</h3>
            <p className="text-gray-700 mb-4">
              Like most websites, we may automatically collect certain information when you visit our site:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>IP address (anonymized)</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website</li>
            </ul>
            <p className="text-gray-700">
              This information is collected through standard web server logs and is used solely for
              improving our website and understanding user behavior in aggregate.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">
              We use the information we collect for the following purposes:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li><strong>Providing Services:</strong> To deliver the quiz experience and display your results</li>
              <li><strong>Website Improvement:</strong> To analyze usage patterns and improve our content</li>
              <li><strong>Security:</strong> To detect and prevent fraud, abuse, or technical issues</li>
              <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Local Storage</h2>
            <p className="text-gray-700 mb-4">
              Your quiz results are stored exclusively in your browser&apos;s localStorage. This means:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Your data never leaves your device</li>
              <li>We have no access to your quiz responses or results</li>
              <li>You can clear this data at any time through your browser settings</li>
              <li>Your results are only accessible on the device where you took the quiz</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Tracking</h2>
            <p className="text-gray-700 mb-4">
              Our website currently does not use cookies for tracking or advertising purposes. We may
              use essential cookies in the future to improve functionality, and we will update this
              policy accordingly.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Third-Party Services</h2>
            <p className="text-gray-700 mb-4">
              We do not currently integrate with third-party analytics, advertising, or social media
              platforms. If this changes in the future, we will update this Privacy Policy and provide
              clear notice.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Security</h2>
            <p className="text-gray-700 mb-4">
              We implement reasonable security measures to protect the limited information we collect:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>HTTPS encryption for all connections</li>
              <li>Regular security updates and monitoring</li>
              <li>No storage of personal or sensitive information on our servers</li>
            </ul>
            <p className="text-gray-700">
              However, please note that no method of transmission over the Internet is 100% secure,
              and we cannot guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <p className="text-gray-700 mb-4">
              Since we do not collect or store personal data on our servers, most traditional data
              rights do not apply. However, you maintain full control over your quiz data:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li><strong>Access:</strong> View your results anytime in your browser</li>
              <li><strong>Deletion:</strong> Clear your quiz data by clearing browser localStorage or retaking the quiz</li>
              <li><strong>Portability:</strong> Your data is already stored locally on your device</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Children&apos;s Privacy</h2>
            <p className="text-gray-700 mb-4">
              Our website is not intended for children under the age of 13. We do not knowingly collect
              information from children under 13. If you believe a child has provided information to us,
              please contact us immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">International Users</h2>
            <p className="text-gray-700 mb-4">
              Our website is accessible globally. Since all quiz data is stored locally on your device,
              no data transfers occur. Server logs may be processed in the United States or other
              jurisdictions where our hosting provider operates.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to This Privacy Policy</h2>
            <p className="text-gray-700 mb-4">
              We may update this Privacy Policy from time to time to reflect changes in our practices
              or legal requirements. We will notify users of any material changes by:
            </p>
            <ul className="list-disc pl-6 mb-4 text-gray-700 space-y-2">
              <li>Updating the &quot;Last updated&quot; date at the top of this page</li>
              <li>Posting a notice on our homepage for significant changes</li>
            </ul>
            <p className="text-gray-700">
              We encourage you to review this Privacy Policy periodically.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Educational Purpose Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              This quiz is provided for educational and informational purposes only. It is not a
              substitute for professional psychological evaluation, diagnosis, or treatment. The
              results should not be used to make medical or mental health decisions without consulting
              a qualified healthcare professional.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions or concerns about this Privacy Policy or our privacy practices,
              please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> privacy@attachmentstylesquiz.com
              </p>
              <p className="text-gray-700">
                <strong>Response Time:</strong> We aim to respond to all inquiries within 48 hours
              </p>
            </div>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Summary</h2>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
              <p className="text-gray-900 font-semibold mb-2">Key Points:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-1">
                <li>We do not collect, store, or share your quiz responses</li>
                <li>All quiz data is stored locally in your browser</li>
                <li>We collect minimal, anonymized usage data for website improvement</li>
                <li>We do not use cookies for tracking or advertising</li>
                <li>You have full control over your data</li>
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
