'use client';

import { useState, useEffect, useRef } from 'react';
import { questions } from '@/data/questions';
import { calculateResult, saveResult, getStoredResult, isCompleteQuizAnswers } from '@/lib/quiz';
import { AIInsightsPreview, QuizResult } from '@/types';
import Link from 'next/link';
import { formatProductPrice } from '@/lib/product';
import QuizResults from './QuizResults';
import { ChevronRight } from 'lucide-react';

const STORED_ANSWERS_KEY = 'attachmentStyleAnswers';
const STORED_AI_INSIGHTS_KEY = 'attachmentStyleAIInsights';
const STORED_PREMIUM_REPORT_KEY = 'attachmentStylePremiumReport';
const STORED_PREMIUM_REPORT_EMAIL_KEY = 'attachmentStylePremiumReportEmail';
const AI_INSIGHTS_MAX_ATTEMPTS = 2;
const AI_INSIGHTS_RETRY_DELAY_MS = 500;

async function fetchAIInsightsPreview(
  result: QuizResult,
  answers: Record<number, number>
): Promise<AIInsightsPreview> {
  const response = await fetch('/api/ai-insights', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ result, answers })
  });

  let data: {
    aiInsights?: AIInsightsPreview;
    error?: string;
  };

  try {
    data = (await response.json()) as {
      aiInsights?: AIInsightsPreview;
      error?: string;
    };
  } catch {
    throw new Error('The insights service returned an unreadable response.');
  }

  if (!response.ok) {
    throw new Error(data.error || 'Failed to load AI insights preview.');
  }

  if (!data.aiInsights) {
    throw new Error('AI insights preview payload is missing.');
  }

  return data.aiInsights;
}

function waitForRetry(delay: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, delay);
  });
}

export default function TestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [aiInsights, setAIInsights] = useState<AIInsightsPreview | null>(null);
  const [aiInsightsLoading, setAIInsightsLoading] = useState(false);
  const [aiInsightsRetrying, setAIInsightsRetrying] = useState(false);
  const [aiInsightsError, setAIInsightsError] = useState<string | null>(null);
  const aiInsightsRequestInFlight = useRef(false);
  const [showResult, setShowResult] = useState(false);
  const [isSavedResultNoticeDismissed, setIsSavedResultNoticeDismissed] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportEmail, setReportEmail] = useState('');
  const [reportEmailError, setReportEmailError] = useState<string | null>(null);
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    // Check for stored result
    const stored = getStoredResult();
    if (stored) {
      setResult(stored);
    }

    if (typeof window === 'undefined') {
      return;
    }

    const storedAnswers = window.localStorage.getItem(STORED_ANSWERS_KEY);
    if (storedAnswers) {
      try {
        const savedAnswers: unknown = JSON.parse(storedAnswers);
        if (isCompleteQuizAnswers(savedAnswers)) {
          setAnswers(savedAnswers);
          if (stored && new URLSearchParams(window.location.search).get('report') === '1') {
            setShowResult(true);
            setShowReportModal(true);
          }
        }
      } catch {
        window.localStorage.removeItem(STORED_ANSWERS_KEY);
      }
    }

    const storedInsights = window.localStorage.getItem(STORED_AI_INSIGHTS_KEY);
    if (storedInsights) {
      try {
        setAIInsights(JSON.parse(storedInsights) as AIInsightsPreview);
      } catch {
        window.localStorage.removeItem(STORED_AI_INSIGHTS_KEY);
      }
    }

  }, []);

  useEffect(() => {
    const resetCheckoutOnBack = (event: PageTransitionEvent) => {
      if (event.persisted) setIsSubmittingReport(false);
    };
    window.addEventListener('pageshow', resetCheckoutOnBack);
    return () => window.removeEventListener('pageshow', resetCheckoutOnBack);
  }, []);

  useEffect(() => {
    if (showResult) window.scrollTo(0, 0);
  }, [showResult]);

  const requestAIInsights = async (
    nextResult: QuizResult,
    nextAnswers: Record<number, number>
  ) => {
    if (aiInsightsRequestInFlight.current || aiInsights) {
      return;
    }

    if (Object.keys(nextAnswers).length === 0) {
      setAIInsightsError('AI Insights preview is unavailable because the saved answer history was not found.');
      return;
    }

    let lastError: unknown;

    try {
      aiInsightsRequestInFlight.current = true;
      setAIInsightsLoading(true);
      setAIInsightsRetrying(false);
      setAIInsightsError(null);

      for (let attempt = 0; attempt < AI_INSIGHTS_MAX_ATTEMPTS; attempt += 1) {
        try {
          if (attempt > 0) {
            setAIInsightsRetrying(true);
          }

          const nextInsights = await fetchAIInsightsPreview(nextResult, nextAnswers);
          setAIInsights(nextInsights);
          if (typeof window !== 'undefined') {
            window.localStorage.setItem(STORED_AI_INSIGHTS_KEY, JSON.stringify(nextInsights));
          }
          return;
        } catch (error) {
          lastError = error;

          if (attempt < AI_INSIGHTS_MAX_ATTEMPTS - 1) {
            await waitForRetry(AI_INSIGHTS_RETRY_DELAY_MS);
          }
        }
      }

      setAIInsightsError(
        lastError instanceof Error ? lastError.message : 'Failed to load AI insights preview.'
      );
    } finally {
      aiInsightsRequestInFlight.current = false;
      setAIInsightsLoading(false);
      setAIInsightsRetrying(false);
    }
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = {
      ...answers,
      [questions[currentQuestion].id]: optionIndex
    };
    setAnswers(newAnswers);

    // Move to next question or show results
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate and save result
      const quizResult = calculateResult(newAnswers);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORED_ANSWERS_KEY, JSON.stringify(newAnswers));
        window.localStorage.removeItem(STORED_AI_INSIGHTS_KEY);
      }
      setAIInsights(null);
      setAIInsightsError(null);
      saveResult(quizResult);
      setResult(quizResult);
      setShowResult(true);
      void requestAIInsights(quizResult, newAnswers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRetake = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
    setAIInsights(null);
    setAIInsightsError(null);
    setAIInsightsLoading(false);
    setAIInsightsRetrying(false);
    aiInsightsRequestInFlight.current = false;
    setShowResult(false);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('attachmentStyleResult');
      localStorage.removeItem(STORED_ANSWERS_KEY);
      localStorage.removeItem(STORED_AI_INSIGHTS_KEY);
      localStorage.removeItem(STORED_PREMIUM_REPORT_KEY);
      localStorage.removeItem(STORED_PREMIUM_REPORT_EMAIL_KEY);
    }
  };

  const handleViewResults = () => {
    setShowResult(true);
    if (result && !aiInsights) {
      void requestAIInsights(result, answers);
    }
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handleOpenReportModal = () => {
    setReportEmailError(null);
    setShowReportModal(true);
  };

  const handleCloseReportModal = () => {
    setShowReportModal(false);
    setReportEmail('');
    setReportEmailError(null);
  };

  const handleSubmitEmail = async () => {
    if (!result || isSubmittingReport) return;

    setReportEmailError(null);
    setIsSubmittingReport(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: reportEmail.trim(), answers })
      });
      const data = await response.json();
      if (!response.ok || !data.checkoutUrl) {
        throw new Error(data.error || 'Unable to start checkout. Please try again.');
      }
      window.location.assign(data.checkoutUrl);
    } catch (error) {
      setReportEmailError(
        error instanceof Error ? error.message : 'Unable to start checkout. Please try again.'
      );
      setIsSubmittingReport(false);
    }
  };

  const handleReportSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await handleSubmitEmail();
  };

  const handleCopyLink = () => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}/test` : '';
    navigator.clipboard.writeText(url).then(() => {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    });
  };

  const handleShareEmail = () => {
    const subject = encodeURIComponent('Take the Attachment Styles Quiz!');
    const body = encodeURIComponent(
      `Hi!\n\nI just took the Attachment Styles Quiz and found it really insightful. I think you might find it interesting too!\n\nTake the quiz here: ${typeof window !== 'undefined' ? window.location.origin : ''}/test\n\nIt only takes 5-10 minutes and gives you valuable insights into your relationship patterns.`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];

  if (showResult && result) {
    return (
      <>
        <QuizResults
          result={result}
          insights={aiInsights}
          loading={aiInsightsLoading}
          retrying={aiInsightsRetrying}
          error={aiInsightsError}
          onRetry={() => void requestAIInsights(result, answers)}
          onPurchase={handleOpenReportModal}
          onShare={handleShare}
          onRetake={handleRetake}
        />

        {/* Report Modal */}
        {showReportModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#221933]/45 p-4 backdrop-blur-[3px]"
            onClick={handleCloseReportModal}
          >
            <div
              className="relative max-h-[90dvh] overflow-y-auto w-full max-w-xl rounded-[28px] bg-[#fffaf7] p-6 shadow-[0_28px_80px_-36px_rgba(31,26,61,0.45)] sm:p-10"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleCloseReportModal}
                className="absolute right-5 top-5 text-[#a1a1b3] transition-colors hover:text-[#4d4b63]"
                aria-label="Close report form"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="pr-8">
                <h3 className="font-serif text-[2rem] tracking-[-0.04em] text-[#221933] sm:text-[2.2rem]">
                  Unlock Your Full Report
                </h3>

                <div className="mt-6 space-y-3">
                  {[
                    'Relationship Patterns',
                    'Emotional Triggers',
                    'Compatibility Analysis',
                    'Growth Roadmap',
                    'Personalized Advice'
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-[1.02rem] text-[#5f6675]">
                      <span className="text-[#25a56a]">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <form className="mt-8" onSubmit={handleReportSubmit}>
                  <label
                    htmlFor="relationship-report-email"
                    className="mb-3 block text-sm font-medium text-[#5f6675]"
                  >
                    Enter your delivery email. You can also view the report here after payment.
                  </label>
                  <input
                    data-clarity-mask="true"
                    autoComplete="email"
                    id="relationship-report-email"
                    type="email"
                    value={reportEmail}
                    onChange={(event) => {
                      setReportEmail(event.target.value);
                      if (reportEmailError) {
                        setReportEmailError(null);
                      }
                    }}
                    required
                    placeholder="you@example.com"
                    className={`w-full rounded-2xl border bg-[#fbfcfe] px-4 py-3.5 text-base text-[#221933] outline-none transition-colors placeholder:text-[#a0a7b5] ${
                      reportEmailError
                        ? 'border-[#e29b9b] focus:border-[#d35d5d]'
                        : 'border-[#d9dde7] focus:border-[#da4928]'
                    }`}
                  />
                  {reportEmailError && (
                    <p className="mt-2 text-sm text-[#d35d5d]">{reportEmailError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingReport}
                    className="group mt-5 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-4 rounded-full bg-[#da4928] px-5 py-4 text-base font-semibold text-white transition-colors hover:bg-[#bc3619] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:hover:translate-y-0"
                  >
                    <span>{isSubmittingReport ? 'Opening checkout…' : `Get My In-Depth Report — ${formatProductPrice()}`}</span>
                    <ChevronRight
                      className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-disabled:translate-x-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
                  <p className="mt-3 text-center text-sm text-warm-600">
                    One-time purchase. Any applicable tax will be shown at checkout. <Link className="underline" href="/refund-policy">Refund policy</Link>
                  </p>
                </form>

                <div className="mt-5 flex items-center gap-2 text-sm text-[#8b92a0]">
                  <svg className="h-4 w-4 shrink-0 text-[#8b92a0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 10.5V7.875a4.125 4.125 0 10-8.25 0V10.5m-.75 0h9.75A2.25 2.25 0 0119.5 12.75v5.625a2.25 2.25 0 01-2.25 2.25h-9.75a2.25 2.25 0 01-2.25-2.25V12.75A2.25 2.25 0 017.5 10.5z" />
                  </svg>
                  <p>No spam. No newsletter. One report only.</p>
                </div>
              </div>
            </div>
          </div>
        )}



        {/* Share Modal */}
        {showShareModal && (
          <div className="fixed inset-0 bg-[#221933]/45 backdrop-blur-[3px] flex items-center justify-center z-50 p-4">
            <div className="max-h-[90dvh] overflow-y-auto bg-[#fffaf7] rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
              <button
                aria-label="Close invitation"
                onClick={() => setShowShareModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#ffe9dc] mb-4">
                  <svg className="w-8 h-8 text-[#221933]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </div>
                <h3 className="font-serif text-3xl text-[#221933] mb-2">Share the Quiz</h3>
                <p className="text-gray-600">
                  Invite others to discover their attachment style
                </p>
              </div>

              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <label className="text-sm font-medium text-gray-700 block mb-2">Quiz Link</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      readOnly
                      value={typeof window !== 'undefined' ? `${window.location.origin}/test` : ''}
                      className="min-w-0 flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
                    />
                    <button
                      onClick={handleCopyLink}
                      className="px-4 py-2 bg-[#da4928] hover:bg-[#bc3619] text-white rounded-lg transition-colors text-sm font-medium"
                    >
                      {copySuccess ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleShareEmail}
                  className="w-full bg-[#da4928] hover:bg-[#bc3619] text-white font-semibold px-6 py-3 rounded-lg transition-colors inline-flex items-center justify-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Share via Email
                </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-6 sm:py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 text-center sm:mb-10">
          <h1 className="mb-2 text-3xl font-bold text-gray-900 sm:mb-4 sm:text-5xl">
            Attachment Styles Quiz
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-6 text-gray-600 sm:text-lg">
            Discover your attachment style and gain insights into your relationship patterns.
            Answer honestly for the most accurate results.
          </p>
        </div>

        {/* Show View Results Button if there's a saved result */}
        {result && !showResult && !isSavedResultNoticeDismissed && (
          <div className="relative bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-8 text-center shadow-md">
            <button
              type="button"
              onClick={() => setIsSavedResultNoticeDismissed(true)}
              className="absolute right-2 top-2 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-2xl leading-none text-blue-700 transition-colors hover:bg-blue-100 hover:text-blue-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
              aria-label="Dismiss previous result notice"
            >
              ×
            </button>
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-3">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-blue-900 font-medium mb-4">
              You have a previous result saved. Would you like to view it?
            </p>
            <button
              onClick={handleViewResults}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-md"
            >
              View Previous Results
            </button>
          </div>
        )}

        {/* Progress Bar */}
        <div className="mb-5 sm:mb-8">
          <div className="mb-2 flex justify-between text-sm font-medium text-gray-700 sm:mb-3">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 w-full rounded-full bg-warm-200 shadow-inner sm:h-3">
            <div
              className="h-2 rounded-full bg-peach-500 shadow-[0_3px_8px_-3px_rgba(212,128,74,0.7)] transition-all duration-500 sm:h-3"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="mb-5 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:mb-8 sm:p-10">
          <div className="mb-4 sm:mb-6">
            <h2 className="text-xl font-bold leading-7 text-gray-900 sm:text-3xl">
              {currentQ.text}
            </h2>
          </div>

          <div className="space-y-2.5 sm:space-y-4">
            {currentQ.options.map((option, index) => {
              const isSelected = answers[currentQ.id] === index;
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`w-full cursor-pointer rounded-xl border-2 px-3.5 py-3 text-left transition-all sm:p-5 sm:hover:scale-[1.02] ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50 shadow-sm'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`mr-3 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 sm:mr-4 sm:h-6 sm:w-6 ${
                      isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <svg className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-[15px] leading-5 sm:text-base sm:leading-6 ${isSelected ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>
                      {option.text}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 rounded-lg font-semibold transition-all inline-flex items-center ${
              currentQuestion === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg border border-gray-200'
            }`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </button>

          <Link
            href="/"
            className="px-6 py-3 rounded-lg font-semibold bg-white hover:bg-gray-50 text-gray-700 transition-all shadow-md hover:shadow-lg border border-gray-200 inline-flex items-center"
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
