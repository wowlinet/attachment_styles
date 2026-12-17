import Link from 'next/link';
import { BUSINESS_DETAILS } from '@/lib/product';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-4">AttachmentStyles.io</h3>
            <p className="text-gray-400 text-sm">
              Free educational quizzes and an optional paid personalized digital
              relationship report. Content is for self-reflection, not diagnosis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/test" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Take the Test
                </Link>
              </li>
              <li>
                <Link href="/articles" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Learning Center
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Personalized Report
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/delivery-policy" className="text-gray-400 hover:text-white text-sm transition-colors">
                  Digital Delivery
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Support</h3>
            <p className="text-gray-400 text-sm mb-4">
              Questions about payment, report delivery, refunds, or privacy?
            </p>
            <a
              href={`mailto:${BUSINESS_DETAILS.supportEmail}`}
              className="[overflow-wrap:anywhere] text-sm font-medium text-blue-300 hover:text-blue-200"
            >
              {BUSINESS_DETAILS.supportEmail}
            </a>
            <p className="mt-2 text-xs text-gray-500">
              Replies {BUSINESS_DETAILS.responseTime}
            </p>
            <Link href="/contact" className="mt-3 block text-sm text-gray-400 hover:text-white">
              Merchant & contact details
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="text-center text-gray-400 text-sm">
            <p>&copy; {currentYear} AttachmentStyles.io. All rights reserved.</p>
            <p className="mt-2">
              This quiz is for educational purposes only and is not a substitute for
              professional psychological advice.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span>•</span>
              <Link href="/refund-policy" className="hover:text-white transition-colors">
                Refunds
              </Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
