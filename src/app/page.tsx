import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Discover Your Attachment Style
            </h1>
            <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Take our free online quiz to understand your relationship patterns and
              build healthier, more fulfilling connections.
            </p>
            <Link
              href="/test"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Take the Free Quiz Now
            </Link>
            <p className="mt-4 text-sm text-gray-600">
              Only takes 5-10 minutes • Completely free • Instant results
            </p>
          </div>
        </div>
      </section>

      {/* What is the Attachment Styles Quiz? */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              What is the Attachment Styles Quiz?
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              The Attachment Styles Quiz is a scientifically-informed assessment tool
              designed to help you identify your dominant attachment pattern in relationships.
              Based on attachment theory developed by psychologists John Bowlby and Mary
              Ainsworth, this quiz reveals how your early experiences shape your adult
              relationships.
            </p>
            <p className="text-lg text-gray-700">
              Understanding your attachment style is the first step toward developing more
              secure, satisfying relationships and personal growth.
            </p>
          </div>
        </div>
      </section>

      {/* The Attachment Styles Quiz Explained */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">
            The Four Attachment Styles Explained
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Secure Attachment */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Secure Attachment</h3>
              <p className="text-gray-700">
                Comfortable with intimacy and independence. Secure individuals trust others,
                communicate effectively, and maintain healthy boundaries in relationships.
              </p>
            </div>

            {/* Anxious Attachment */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Anxious-Preoccupied</h3>
              <p className="text-gray-700">
                Craves closeness but worries about rejection. May seek constant reassurance
                and struggle with fear of abandonment in relationships.
              </p>
            </div>

            {/* Avoidant Attachment */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Dismissive-Avoidant</h3>
              <p className="text-gray-700">
                Values independence highly and may feel uncomfortable with emotional intimacy.
                Prefers self-reliance and often keeps emotional distance.
              </p>
            </div>

            {/* Fearful Attachment */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Fearful-Avoidant</h3>
              <p className="text-gray-700">
                Desires closeness but fears intimacy due to past hurt. Experiences conflicting
                feelings and may have unpredictable relationship patterns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Take the Free Attachment Styles Quiz Online */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">
            Why Take the Free Attachment Styles Quiz Online?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Self-Awareness</h3>
              <p className="text-gray-700">
                Gain deep insights into your relationship behaviors, emotional responses,
                and patterns that may be holding you back.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Better Relationships</h3>
              <p className="text-gray-700">
                Understanding your attachment style helps you communicate better, set healthy
                boundaries, and build stronger connections.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Personal Growth</h3>
              <p className="text-gray-700">
                Identify areas for growth and receive personalized recommendations for
                developing more secure attachment patterns.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How the Attachment Styles Quiz Test Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">
            How the Attachment Styles Quiz Test Works
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Answer 12 Questions</h3>
                  <p className="text-gray-700">
                    Complete our carefully designed questionnaire with 12 scenario-based questions
                    about your relationship behaviors and emotional responses.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Instant Analysis</h3>
                  <p className="text-gray-700">
                    Our algorithm analyzes your responses to determine your dominant attachment
                    style and scores across all four attachment patterns.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Get Your Results</h3>
                  <p className="text-gray-700">
                    Receive a detailed breakdown of your attachment style with characteristics,
                    explanations, and personalized recommendations for growth.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Save & Reflect</h3>
                  <p className="text-gray-700">
                    Your results are automatically saved to your browser so you can return
                    and reflect on them anytime.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/test"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                Start Your Quiz Journey
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <details className="bg-gray-50 rounded-lg p-6">
              <summary className="font-semibold text-lg text-gray-900 cursor-pointer">
                Is the Attachment Styles Quiz really free?
              </summary>
              <p className="mt-4 text-gray-700">
                Yes! Our quiz is completely free with no hidden costs. You get instant results
                and comprehensive insights at no charge.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6">
              <summary className="font-semibold text-lg text-gray-900 cursor-pointer">
                How accurate is this attachment style test?
              </summary>
              <p className="mt-4 text-gray-700">
                Our quiz is based on established attachment theory research. While it provides
                valuable insights, it&apos;s not a clinical diagnosis. For professional evaluation,
                consult a licensed therapist.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6">
              <summary className="font-semibold text-lg text-gray-900 cursor-pointer">
                Can my attachment style change over time?
              </summary>
              <p className="mt-4 text-gray-700">
                Yes! Attachment styles can evolve through self-awareness, therapy, and positive
                relationship experiences. Many people develop more secure attachment patterns
                over time.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6">
              <summary className="font-semibold text-lg text-gray-900 cursor-pointer">
                How long does the quiz take?
              </summary>
              <p className="mt-4 text-gray-700">
                The quiz typically takes 5-10 minutes to complete. Take your time and answer
                honestly for the most accurate results.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6">
              <summary className="font-semibold text-lg text-gray-900 cursor-pointer">
                Will my results be saved?
              </summary>
              <p className="mt-4 text-gray-700">
                Yes, your results are automatically saved in your browser&apos;s local storage.
                You can return anytime to review them. No account or personal information required.
              </p>
            </details>

            <details className="bg-gray-50 rounded-lg p-6">
              <summary className="font-semibold text-lg text-gray-900 cursor-pointer">
                What if I don&apos;t like my results?
              </summary>
              <p className="mt-4 text-gray-700">
                Remember that your attachment style is not fixed or a judgment of your worth.
                It&apos;s simply a pattern that can be understood and worked on. Use your results as
                a starting point for growth and self-improvement.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Discover Your Attachment Style?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Take the first step toward understanding yourself and building healthier
            relationships. Start your free quiz now.
          </p>
          <Link
            href="/test"
            className="inline-block bg-white hover:bg-gray-100 text-blue-600 font-semibold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg"
          >
            Begin Your Quiz
          </Link>
        </div>
      </section>
    </div>
  );
}
