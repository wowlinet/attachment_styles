'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { questions } from '@/data/questions';
import { calculateResult, saveResult, getStoredResult, getStyleDescription } from '@/lib/quiz';
import { AIInsightsPreview, PremiumReport, QuizResult, QuizSnapshot } from '@/types';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import PayPalCheckout from '@/components/PayPalCheckout';
import { formatProductPrice } from '@/lib/product';

const STORED_ANSWERS_KEY = 'attachmentStyleAnswers';
const STORED_AI_INSIGHTS_KEY = 'attachmentStyleAIInsights';
const STORED_PREMIUM_REPORT_KEY = 'attachmentStylePremiumReport';
const STORED_PREMIUM_REPORT_EMAIL_KEY = 'attachmentStylePremiumReportEmail';
const STORED_PREMIUM_REPORT_ORDER_KEY =
  'attachmentStylePremiumReportPayPalOrderId';

async function submitReport(
  email: string,
  snapshot: QuizSnapshot,
  paypalOrderId: string
) {
  const response = await fetch('/api/submit-report', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email,
      snapshot,
      paypalOrderId
    })
  });

  const result = (await response.json()) as {
    success?: boolean;
    error?: string;
  };

  if (!response.ok || !result.success) {
    throw new Error(result.error || 'Submit failed');
  }

  return result;
}

async function requestPremiumReport(
  result: QuizResult,
  answers: Record<number, number>,
  paypalOrderId: string
) {
  const response = await fetch('/api/premium_report', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ result, answers, paypalOrderId })
  });

  const data = (await response.json()) as {
    premiumReport?: PremiumReport;
    error?: string;
  };

  if (!response.ok || !data.premiumReport) {
    throw new Error(data.error || 'Failed to generate your premium report.');
  }

  return data.premiumReport;
}

function buildQuizSnapshot(
  result: QuizResult,
  answers: Record<number, number>
): QuizSnapshot {
  return {
    quizeType: 'attachment_style',
    version: 'v1',
    completedAt: new Date().toISOString(),
    primaryType: result.style,
    scores: result.scores,
    answers,
    traits: ['Deeply Caring', 'Emotionally Aware', 'Relationship Oriented']
  };
}

export default function TestPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [aiInsights, setAIInsights] = useState<AIInsightsPreview | null>(null);
  const [aiInsightsLoading, setAIInsightsLoading] = useState(false);
  const [aiInsightsError, setAIInsightsError] = useState<string | null>(null);
  const aiInsightsRequestInFlight = useRef(false);
  const [showResult, setShowResult] = useState(false);
  const [isSavedResultNoticeDismissed, setIsSavedResultNoticeDismissed] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportEmail, setReportEmail] = useState('');
  const [reportEmailError, setReportEmailError] = useState<string | null>(null);
  const [acceptedPurchaseTerms, setAcceptedPurchaseTerms] = useState(false);
  const [paypalError, setPaypalError] = useState<string | null>(null);
  const [paidOrderId, setPaidOrderId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [generatingState, setGeneratingState] = useState<
    | { stage: 'idle' }
    | { stage: 'generating'; progress: number }
    | { stage: 'ready' }
    | { stage: 'error'; message: string }
  >({ stage: 'idle' });
  const generatingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [animatedScores, setAnimatedScores] = useState<Record<string, number>>({
    secure: 0,
    anxious: 0,
    avoidant: 0,
    fearful: 0
  });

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
        setAnswers(JSON.parse(storedAnswers) as Record<number, number>);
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

    const storedReportEmail = window.localStorage.getItem(
      STORED_PREMIUM_REPORT_EMAIL_KEY
    );
    const storedOrderId = window.localStorage.getItem(
      STORED_PREMIUM_REPORT_ORDER_KEY
    );
    if (storedReportEmail) {
      setReportEmail(storedReportEmail);
    }
    if (storedOrderId) {
      setPaidOrderId(storedOrderId);
    }
  }, []);

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setToast(null);
    }, 3200);

    return () => window.clearTimeout(timeout);
  }, [toast]);

  // Confetti animation when showing results
  useEffect(() => {
    if (showResult && result) {
      // Trigger confetti
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => {
        return Math.random() * (max - min) + min;
      };

      const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);

        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        });
      }, 250);

      // Animate scores
      const duration_score = 2000;
      const steps = 60;
      const stepDuration = duration_score / steps;

      let currentStep = 0;
      const scoreInterval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        setAnimatedScores({
          secure: Math.round(result.scores.secure * easeOutQuart),
          anxious: Math.round(result.scores.anxious * easeOutQuart),
          avoidant: Math.round(result.scores.avoidant * easeOutQuart),
          fearful: Math.round(result.scores.fearful * easeOutQuart)
        });

        if (currentStep >= steps) {
          clearInterval(scoreInterval);
          setAnimatedScores(result.scores);
        }
      }, stepDuration);

      return () => {
        clearInterval(interval);
        clearInterval(scoreInterval);
      };
    }
  }, [showResult, result]);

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

    try {
      aiInsightsRequestInFlight.current = true;
      setAIInsightsLoading(true);
      setAIInsightsError(null);

      const response = await fetch('/api/ai-insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ result: nextResult, answers: nextAnswers })
      });

      const data = (await response.json()) as {
        aiInsights?: AIInsightsPreview;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || 'Failed to load AI insights preview.');
      }

      if (!data.aiInsights) {
        throw new Error('AI insights preview payload is missing.');
      }

      setAIInsights(data.aiInsights);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(STORED_AI_INSIGHTS_KEY, JSON.stringify(data.aiInsights));
      }
    } catch (error) {
      setAIInsightsError(
        error instanceof Error ? error.message : 'Failed to load AI insights preview.'
      );
    } finally {
      aiInsightsRequestInFlight.current = false;
      setAIInsightsLoading(false);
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
    aiInsightsRequestInFlight.current = false;
    setPaidOrderId(null);
    setReportEmail('');
    setAcceptedPurchaseTerms(false);
    setShowResult(false);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('attachmentStyleResult');
      localStorage.removeItem(STORED_ANSWERS_KEY);
      localStorage.removeItem(STORED_AI_INSIGHTS_KEY);
      localStorage.removeItem(STORED_PREMIUM_REPORT_KEY);
      localStorage.removeItem(STORED_PREMIUM_REPORT_EMAIL_KEY);
      localStorage.removeItem(STORED_PREMIUM_REPORT_ORDER_KEY);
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
    setPaypalError(null);

    if (result && paidOrderId && reportEmail.trim()) {
      void generatePremiumReportFlow(
        result,
        answers,
        reportEmail.trim(),
        paidOrderId
      );
      return;
    }

    setShowReportModal(true);
  };

  const handleCloseReportModal = () => {
    setShowReportModal(false);
    setReportEmail('');
    setReportEmailError(null);
    setAcceptedPurchaseTerms(false);
    setPaypalError(null);
  };

  const stopGeneratingProgressTimer = () => {
    if (generatingTimerRef.current) {
      clearInterval(generatingTimerRef.current);
      generatingTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopGeneratingProgressTimer();
    };
  }, []);

  const startGeneratingProgressTimer = () => {
    stopGeneratingProgressTimer();
    generatingTimerRef.current = setInterval(() => {
      setGeneratingState((prev) => {
        if (prev.stage !== 'generating') {
          return prev;
        }
        // Asymptotically approach 90% while waiting for the response.
        const remaining = 90 - prev.progress;
        const increment = Math.max(0.6, remaining * 0.04);
        const nextProgress = Math.min(90, prev.progress + increment);
        return { stage: 'generating', progress: nextProgress };
      });
    }, 350);
  };

  const generatePremiumReportFlow = async (
    quizResult: QuizResult,
    quizAnswers: Record<number, number>,
    email: string,
    paypalOrderId: string
  ) => {
    setGeneratingState({ stage: 'generating', progress: 6 });
    startGeneratingProgressTimer();

    try {
      const premiumReport = await requestPremiumReport(
        quizResult,
        quizAnswers,
        paypalOrderId
      );

      stopGeneratingProgressTimer();

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(
          STORED_PREMIUM_REPORT_KEY,
          JSON.stringify(premiumReport)
        );
        if (email) {
          window.localStorage.setItem(STORED_PREMIUM_REPORT_EMAIL_KEY, email);
        }
      }

      try {
        await submitReport(
          email,
          buildQuizSnapshot(quizResult, quizAnswers),
          paypalOrderId
        );
      } catch {
        setToast({
          type: 'error',
          message:
            'Your report is ready on this device, but the delivery email was delayed. Contact support with your PayPal order ID if it does not arrive.'
        });
      }

      setGeneratingState({ stage: 'generating', progress: 100 });
      // Small delay so the user perceives the bar reaching 100% before flipping copy.
      window.setTimeout(() => {
        setGeneratingState({ stage: 'ready' });
      }, 350);
    } catch (error) {
      stopGeneratingProgressTimer();
      setGeneratingState({
        stage: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'We could not generate your report. Please try again.'
      });
    }
  };

  const handleCloseGeneratingModal = () => {
    stopGeneratingProgressTimer();
    setGeneratingState({ stage: 'idle' });
  };

  const handleViewFullReport = () => {
    stopGeneratingProgressTimer();
    setGeneratingState({ stage: 'idle' });
    router.push('/report');
  };

  const handleRetryPremiumReport = () => {
    if (!result || !paidOrderId) {
      return;
    }
    void generatePremiumReportFlow(
      result,
      answers,
      reportEmail.trim(),
      paidOrderId
    );
  };

  const handlePaymentApproved = async (paypalOrderId: string) => {
    if (!result) {
      throw new Error('Your quiz result is missing. Please retake the quiz.');
    }

    const email = reportEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValidEmail) {
      setReportEmailError('Please enter a valid email address.');
      throw new Error('Please enter a valid email address.');
    }

    if (!acceptedPurchaseTerms) {
      throw new Error('Please accept the purchase terms before continuing.');
    }

    setPaidOrderId(paypalOrderId);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORED_PREMIUM_REPORT_ORDER_KEY, paypalOrderId);
      window.localStorage.setItem(STORED_PREMIUM_REPORT_EMAIL_KEY, email);
    }
    setShowReportModal(false);
    await generatePremiumReportFlow(result, answers, email, paypalOrderId);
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
  const hasValidReportEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    reportEmail.trim()
  );
  const canStartCheckout = hasValidReportEmail && acceptedPurchaseTerms;

  if (showResult && result) {
    const styleInfo = getStyleDescription(result.style);
    const maxScore = result.totalQuestions * 4;

    // Get style color and icon
    const getStyleColor = (style: string) => {
      switch(style) {
        case 'secure': return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', badge: 'bg-green-100' };
        case 'anxious': return { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800', badge: 'bg-yellow-100' };
        case 'avoidant': return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', badge: 'bg-blue-100' };
        case 'fearful': return { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', badge: 'bg-purple-100' };
        default: return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-800', badge: 'bg-gray-100' };
      }
    };

    const getShareProfileCopy = (style: string) => {
      switch (style) {
        case 'secure':
          return {
            label: 'Secure Soul',
            nickname: '"The Safe Harbor"',
            card: 'bg-[#eaf2ea]',
            icon: 'bg-white text-[#76a56e]',
            tone: 'text-[#62885d]',
          };
        case 'anxious':
          return {
            label: 'Anxious Soul',
            nickname: '"The Worrier"',
            card: 'bg-[#efd8cc]',
            icon: 'bg-white text-[#f0b526]',
            tone: 'text-[#555681]',
          };
        case 'avoidant':
          return {
            label: 'Avoidant Soul',
            nickname: '"The Space Keeper"',
            card: 'bg-[#dce9ef]',
            icon: 'bg-white text-[#5d90ac]',
            tone: 'text-[#5f7391]',
          };
        case 'fearful':
          return {
            label: 'Fearful Soul',
            nickname: '"The Push-Pull Heart"',
            card: 'bg-[#edd9df]',
            icon: 'bg-white text-[#c27b8a]',
            tone: 'text-[#8a6173]',
          };
        default:
          return {
            label: 'Attachment Style',
            nickname: '"Your pattern"',
            card: 'bg-[#ece8e6]',
            icon: 'bg-white text-[#7c7773]',
            tone: 'text-[#6a6580]',
          };
      }
    };

    const getScoreCardMeta = (style: string) => {
      switch (style) {
        case 'secure':
          return {
            title: 'Secure',
            subtitle: 'Confident & Comfortable',
            accent: 'text-emerald-600',
            iconWrap: 'bg-emerald-50',
            iconStroke: 'text-emerald-500',
            border: 'border-emerald-100',
            bar: 'from-emerald-400 to-emerald-500',
          };
        case 'anxious':
          return {
            title: 'Anxious',
            subtitle: 'Preoccupied & Seeking Reassurance',
            accent: 'text-amber-500',
            iconWrap: 'bg-amber-50',
            iconStroke: 'text-amber-500',
            border: 'border-amber-100',
            bar: 'from-amber-400 to-amber-500',
          };
        case 'avoidant':
          return {
            title: 'Avoidant',
            subtitle: 'Independent & Self-Reliant',
            accent: 'text-blue-500',
            iconWrap: 'bg-blue-50',
            iconStroke: 'text-blue-500',
            border: 'border-blue-100',
            bar: 'from-blue-400 to-blue-500',
          };
        case 'fearful':
          return {
            title: 'Fearful',
            subtitle: 'Fearful & Avoidant',
            accent: 'text-violet-500',
            iconWrap: 'bg-violet-50',
            iconStroke: 'text-violet-500',
            border: 'border-violet-100',
            bar: 'from-violet-400 to-violet-500',
          };
        default:
          return {
            title: style,
            subtitle: 'Attachment style',
            accent: 'text-gray-600',
            iconWrap: 'bg-gray-50',
            iconStroke: 'text-gray-500',
            border: 'border-gray-100',
            bar: 'from-gray-400 to-gray-500',
          };
      }
    };

    const styleColors = getStyleColor(result.style);
    const shareProfile = getShareProfileCopy(result.style);

    return (
      <>
        {toast && (
          <div className="fixed inset-x-0 top-5 z-[60] flex justify-center px-4">
            <div
              className={`w-full max-w-md rounded-2xl border px-4 py-3 shadow-[0_18px_40px_-24px_rgba(15,23,42,0.3)] backdrop-blur ${
                toast.type === 'success'
                  ? 'border-[#cfe9d9] bg-white/95 text-[#1f7a4d]'
                  : 'border-[#f0d2d2] bg-white/95 text-[#b44949]'
              }`}
            >
              <p className="text-sm font-medium">{toast.message}</p>
            </div>
          </div>
        )}

        <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Main Result Card */}
            <div className={`${styleColors.bg} border-2 ${styleColors.border} rounded-2xl shadow-xl p-8 sm:p-10 mb-8 animate-scale-in`}>
              <div className="text-center mb-8">
                <div className="inline-block mb-4 animate-fade-in">
                  <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Your Attachment Style</span>
                </div>
                <h2 className={`text-3xl sm:text-4xl font-bold ${styleColors.text} mb-4 animate-slide-in-delayed`}>
                  {styleInfo.title}
                </h2>
                <div className="max-w-2xl mx-auto">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {styleInfo.description}
                  </p>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2 text-left">
                  <div className="rounded-2xl bg-white/65 backdrop-blur-sm shadow-md p-6 sm:p-7">
                    <div className="flex items-center mb-5">
                      <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Your Strengths</h3>
                    </div>
                    <ul className="space-y-3">
                      {styleInfo.characteristics.map((char, index) => (
                        <li key={index} className="flex items-start text-gray-700">
                          <span className="mr-3 mt-0.5 text-blue-500 font-semibold">✓</span>
                          <span className="leading-relaxed">{char}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white/55 backdrop-blur-sm shadow-md p-6 sm:p-7">
                    <div className="flex items-center mb-5">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Challenges</h3>
                    </div>
                    <ul className="space-y-3">
                      {styleInfo.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start text-gray-700">
                          <span className="mr-3 mt-0.5 text-violet-400 font-semibold">•</span>
                          <span className="leading-relaxed">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Relationship Report Preview */}
            <div className="mb-8 rounded-[32px] border border-[#e8e8ee] bg-[#f7f7fa] px-6 py-8 shadow-[0_16px_40px_-30px_rgba(15,23,42,0.18)] sm:px-8 sm:py-10">
              <div>
                <div className="flex items-center gap-3 text-[#111111]">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fff4de] text-[#f0b74f]">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2.5l1.2 3.8 3.8 1.2-3.8 1.2L10 12.5 8.8 8.7 5 7.5l3.8-1.2L10 2.5zm5.2 8.3.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7.7-2.1zM5.1 11.9l.8 2.6 2.6.8-2.6.8-.8 2.6-.8-2.6-2.6-.8 2.6-.8.8-2.6z" />
                    </svg>
                  </div>
                  <h3 className="text-[2rem] font-bold tracking-[-0.04em] sm:text-[2.35rem]">
                    Relationship Report Preview
                  </h3>
                </div>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[#7b8190]">
                  A preview of your personalized relationship report.
                </p>
              </div>

              <div className="mt-8">
                {aiInsightsLoading && (
                  <div className="rounded-[24px] border border-[#e2e4ea] bg-white p-8">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#d8dbe4] border-t-[#3268e8]" />
                      <h4 className="mt-4 text-lg font-semibold text-[#16181d]">
                        Generating your preview
                      </h4>
                      <p className="mt-2 max-w-lg text-sm leading-7 text-[#7b8190] sm:text-base">
                        We&apos;re turning your answers into a short read on your relationship dynamics.
                      </p>
                    </div>
                  </div>
                )}

                {!aiInsightsLoading && aiInsightsError && (
                  <div className="rounded-[24px] border border-[#edd4d4] bg-white p-6 sm:p-7">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff1f1] text-[#d25d5d]">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m0 3.75h.008v.008H12v-.008zm8.25-3.75a8.25 8.25 0 11-16.5 0 8.25 8.25 0 0116.5 0z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-[#1b1d22]">
                          Unable to load your preview
                        </h4>
                        <p className="mt-2 text-sm leading-7 text-[#7b8190] sm:text-base">
                          {aiInsightsError}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {!aiInsightsLoading && !aiInsightsError && aiInsights && (
                  <>
                    <div className="grid gap-5 xl:grid-cols-3">
                      <div className="rounded-[24px] border border-[#dfe3ea] bg-white p-6 shadow-[0_8px_20px_-18px_rgba(15,23,42,0.2)]">
                        <h4 className="text-[1.15rem] font-semibold text-[#16181d]">
                          Emotional Triggers
                        </h4>
                        <div className="mt-5 space-y-3 text-[1.02rem] leading-7 text-[#6f7787]">
                          {aiInsights.emotional_triggers.map((trigger) => (
                            <p key={trigger}>{trigger}</p>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-[24px] border border-[#dfe3ea] bg-white p-6 shadow-[0_8px_20px_-18px_rgba(15,23,42,0.2)]">
                        <h4 className="text-[1.15rem] font-semibold text-[#16181d]">
                          Relationship Pattern
                        </h4>
                        <p className="mt-5 text-[1.02rem] leading-8 text-[#6f7787]">
                          {aiInsights.relationship_pattern}
                        </p>
                      </div>

                      <div className="rounded-[24px] border border-[#dfe3ea] bg-white p-6 shadow-[0_8px_20px_-18px_rgba(15,23,42,0.2)]">
                        <h4 className="text-[1.15rem] font-semibold text-[#16181d]">
                          Growth Focus
                        </h4>
                        <p className="mt-5 text-[1.02rem] leading-8 text-[#6f7787]">
                          {aiInsights.growth_focus}
                        </p>
                      </div>
                    </div>

                    <div className="mt-9 flex justify-center">
                      <button
                        type="button"
                        onClick={handleOpenReportModal}
                        className="inline-flex cursor-pointer items-center justify-center rounded-2xl bg-[#3569ea] px-8 py-4 text-base font-medium text-white shadow-[0_16px_26px_-18px_rgba(53,105,234,0.85)] transition-colors duration-200 hover:bg-[#2e5ed5]"
                      >
                        Get My Personalized Relationship Report
                        <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Score Breakdown - Improved Design */}
            <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 animate-slide-in-up">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3 animate-bounce-in">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Your Score Breakdown</h3>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Object.entries(animatedScores)
                  .map(([style, animScore], index) => {
                    const percentage = (animScore / maxScore) * 100;
                    const isTopScore = style === result.style;
                    const scoreMeta = getScoreCardMeta(style);
                    return (
                      <div
                        key={style}
                        className={`rounded-2xl border p-4 sm:p-5 text-center transition-all duration-300 ${
                          isTopScore
                            ? `${scoreMeta.border} bg-white shadow-md`
                            : `${scoreMeta.border} bg-white/90`
                        }`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center justify-center gap-2">
                          <h4 className="text-xl font-bold text-gray-900">{scoreMeta.title}</h4>
                          {isTopScore && (
                            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                              Top
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm leading-5 text-gray-600">
                          {scoreMeta.subtitle}
                        </p>

                        <div className={`mt-6 text-[2.1rem] font-bold leading-none tabular-nums ${scoreMeta.accent}`}>
                          {Math.round(percentage)}%
                        </div>
                        <p className="mt-2 text-base font-medium text-gray-600">
                          {animScore} points
                        </p>

                        <div className="mt-5 h-3 w-full overflow-hidden rounded-full bg-gray-100">
                          <div
                            className={`h-3 rounded-full bg-gradient-to-r transition-all duration-1000 ease-out ${scoreMeta.bar}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Share Section */}
            <div className="rounded-[34px] border border-[#ece6ee] bg-[#f6f4f7] shadow-[0_18px_60px_-32px_rgba(45,34,84,0.16)] px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 mb-8">
              <div className="text-center">
                <h3 className="mt-5 text-[2.35rem] leading-[1.05] sm:text-[3.35rem] font-bold tracking-[-0.04em] text-[#1d1939]">
                  Two styles, one conversation <span aria-hidden="true">💕</span>
                </h3>
                <p className="mt-5 max-w-[42rem] mx-auto text-[1.05rem] leading-8 text-[#69658a]">
                  Understanding each other&apos;s wiring is the fastest way to fewer fights and more closeness.
                </p>
              </div>

              <div className="mt-12 grid gap-5 lg:gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
                <div className={`${shareProfile.card} rounded-[26px] px-8 py-10 sm:px-10 sm:py-11 min-h-[180px] sm:min-h-[192px] flex flex-col items-center justify-center text-center`}>
                  <div className={`h-[3.35rem] w-[3.35rem] rounded-full ${shareProfile.icon} flex items-center justify-center shadow-[0_8px_18px_rgba(255,255,255,0.65)]`}>
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                    </svg>
                  </div>
                  <p className="mt-4 text-[2rem] leading-none font-bold text-[#1d1939]">You</p>
                  <p className="mt-3 text-[1.05rem] text-[#625d83]">
                    <span className={`font-semibold ${shareProfile.tone}`}>{shareProfile.label}</span>{' '}
                    <span>{shareProfile.nickname}</span>
                  </p>
                </div>

                <div className="hidden lg:flex h-[3.2rem] w-[3.2rem] rounded-full bg-[#1d1939] text-white items-center justify-center text-sm font-semibold shadow-[0_12px_28px_-12px_rgba(29,25,57,0.85)] mx-auto">
                  VS
                </div>

                <div className="rounded-[26px] border-2 border-dashed border-[#e8ddd5] bg-[#fbfaf9] px-8 py-10 sm:px-10 sm:py-11 min-h-[180px] sm:min-h-[192px] flex flex-col items-center justify-center text-center">
                  <div className="h-[3.35rem] w-[3.35rem] rounded-full bg-[#f3efec] text-[#1d1939] flex items-center justify-center shadow-[0_8px_18px_rgba(31,26,61,0.06)] text-3xl leading-none">
                    ?
                  </div>
                  <p className="mt-4 text-[2rem] leading-none font-bold text-[#938fad]">Your partner</p>
                  <p className="mt-3 text-[1.05rem] text-[#756f92]">
                    Take the quiz to reveal
                  </p>
                  <button
                    onClick={handleShare}
                    className="cursor-pointer mt-6 inline-flex items-center rounded-full bg-gradient-to-r from-[#cf7f69] via-[#de9078] to-[#e6a18c] px-7 py-3.5 text-[1.02rem] font-semibold text-white shadow-[0_14px_28px_-14px_rgba(207,127,105,0.85)] transition-all hover:from-[#c8745f] hover:via-[#d98670] hover:to-[#e19983] hover:-translate-y-0.5"
                  >
                    Send invite
                    <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRetake}
                className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all shadow-md hover:shadow-lg inline-flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Retake Quiz
              </button>
              <Link
                href="/articles"
                className="bg-white hover:bg-gray-50 text-blue-600 border-2 border-blue-600 font-semibold px-8 py-4 rounded-lg transition-all shadow-md hover:shadow-lg inline-flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Learning Center
              </Link>
              <Link
                href="/"
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold px-8 py-4 rounded-lg transition-all shadow-md hover:shadow-lg inline-flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Back to Home
              </Link>
            </div>
          </div>
        </div>

        {/* Share Modal */}
        {showReportModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b2541]/32 p-4 backdrop-blur-[3px]"
            onClick={handleCloseReportModal}
          >
            <div
              className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[28px] bg-white p-8 shadow-[0_28px_80px_-36px_rgba(31,26,61,0.45)] sm:p-10"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleCloseReportModal}
                className="absolute right-5 top-5 text-[#a1a1b3] transition-colors hover:text-[#4d4b63]"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="pr-8">
                <h3 className="text-[2rem] font-bold tracking-[-0.04em] text-[#16181d] sm:text-[2.2rem]">
                  Unlock Your Full Report
                </h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-[#16181d]">
                    {formatProductPrice()}
                  </span>
                  <span className="text-sm font-semibold text-[#7b8190]">
                    USD · one-time purchase
                  </span>
                </div>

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

                <div className="mt-8">
                  <label
                    htmlFor="relationship-report-email"
                    className="mb-3 block text-sm font-medium text-[#5f6675]"
                  >
                    Delivery email
                  </label>
                  <input
                    id="relationship-report-email"
                    type="email"
                    value={reportEmail}
                    onChange={(event) => {
                      setReportEmail(event.target.value);
                      if (reportEmailError) {
                        setReportEmailError(null);
                      }
                      if (paypalError) {
                        setPaypalError(null);
                      }
                    }}
                    required
                    placeholder="you@example.com"
                    className={`w-full rounded-2xl border bg-[#fbfcfe] px-4 py-3.5 text-base text-[#16181d] outline-none transition-colors placeholder:text-[#a0a7b5] ${
                      reportEmailError
                        ? 'border-[#e29b9b] focus:border-[#d35d5d]'
                        : 'border-[#d9dde7] focus:border-[#3569ea]'
                    }`}
                  />
                  {reportEmailError && (
                    <p className="mt-2 text-sm text-[#d35d5d]">{reportEmailError}</p>
                  )}

                  <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e3e5eb] bg-[#fbfcfe] p-4">
                    <input
                      type="checkbox"
                      checked={acceptedPurchaseTerms}
                      onChange={(event) => {
                        setAcceptedPurchaseTerms(event.target.checked);
                        setPaypalError(null);
                      }}
                      className="mt-1 h-4 w-4 rounded border-[#c8ccd5] text-[#3569ea]"
                    />
                    <span className="text-sm leading-6 text-[#6f7787]">
                      I agree to the{' '}
                      <Link
                        href="/terms"
                        target="_blank"
                        className="font-semibold text-[#315fca] underline"
                      >
                        Terms
                      </Link>
                      ,{' '}
                      <Link
                        href="/refund-policy"
                        target="_blank"
                        className="font-semibold text-[#315fca] underline"
                      >
                        Refund Policy
                      </Link>
                      , and immediate digital delivery. I understand report
                      generation begins after payment.
                    </span>
                  </label>

                  <div className="mt-5">
                    {canStartCheckout ? (
                      <PayPalCheckout
                        result={result}
                        answers={answers}
                        onApproved={handlePaymentApproved}
                        onError={(message) => setPaypalError(message || null)}
                      />
                    ) : (
                      <div className="rounded-2xl bg-[#f3f5f9] p-4 text-center text-sm leading-6 text-[#6f7787]">
                        Enter a valid delivery email and accept the purchase terms
                        to enable PayPal checkout.
                      </div>
                    )}
                  </div>

                  {paypalError && (
                    <p
                      role="alert"
                      className="mt-3 rounded-xl bg-[#fff1f1] p-3 text-sm leading-6 text-[#b94c4c]"
                    >
                      {paypalError}
                    </p>
                  )}

                  <p className="mt-4 text-center text-xs leading-5 text-[#8b92a0]">
                    Total: {formatProductPrice()} USD. No subscription or physical
                    shipping. PayPal processes your payment securely.
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-sm text-[#8b92a0]">
                  <svg className="h-4 w-4 shrink-0 text-[#8b92a0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.5 10.5V7.875a4.125 4.125 0 10-8.25 0V10.5m-.75 0h9.75A2.25 2.25 0 0119.5 12.75v5.625a2.25 2.25 0 01-2.25 2.25h-9.75a2.25 2.25 0 01-2.25-2.25V12.75A2.25 2.25 0 017.5 10.5z" />
                  </svg>
                  <p>
                    Your email is used for report delivery and purchase support.{' '}
                    <Link href="/privacy" className="font-semibold underline">
                      Privacy Policy
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Generating / Ready Modal */}
        {generatingState.stage !== 'idle' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2b2541]/40 p-4 backdrop-blur-[3px]">
            <div className="relative w-full max-w-md rounded-[28px] bg-white p-8 shadow-[0_28px_80px_-36px_rgba(31,26,61,0.45)] sm:p-10">
              {generatingState.stage === 'ready' || generatingState.stage === 'error' ? (
                <button
                  type="button"
                  onClick={handleCloseGeneratingModal}
                  className="absolute right-5 top-5 text-[#a1a1b3] transition-colors hover:text-[#4d4b63]"
                  aria-label="Close"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              ) : null}

              {generatingState.stage === 'generating' && (
                <div className="text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf0ff]">
                    <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-[#d8dbe4] border-t-[#3268e8]" />
                  </div>
                  <h3 className="text-[1.6rem] font-bold tracking-[-0.02em] text-[#16181d]">
                    Generating Your Personalized Report...
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#7b8190]">
                    Analyzing your responses and crafting an in-depth attachment-style blueprint just for you.
                  </p>

                  <div className="mt-7">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#eef0f6]">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-[#3569ea] to-[#6a8bff] transition-all duration-300 ease-out"
                        style={{ width: `${generatingState.progress}%` }}
                      />
                    </div>
                    <p className="mt-3 text-xs font-medium text-[#7b8190]">
                      {Math.round(generatingState.progress)}%
                    </p>
                  </div>
                </div>
              )}

              {generatingState.stage === 'ready' && (
                <div className="text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#e2f5ea]">
                    <svg className="h-8 w-8 text-[#1f9d63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-[1.6rem] font-bold tracking-[-0.02em] text-[#16181d]">
                    Report Ready
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#7b8190]">
                    Your personalized AI Relationship Blueprint is ready. Open it to explore your patterns, strengths, and growth roadmap.
                  </p>

                  <button
                    type="button"
                    onClick={handleViewFullReport}
                    className="mt-7 inline-flex w-full cursor-pointer items-center justify-center rounded-2xl bg-[#3569ea] px-6 py-4 text-base font-semibold text-white shadow-[0_16px_26px_-18px_rgba(53,105,234,0.85)] transition-colors duration-200 hover:bg-[#2e5ed5]"
                  >
                    View Full Report
                    <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}

              {generatingState.stage === 'error' && (
                <div className="text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#fff1f1]">
                    <svg className="h-7 w-7 text-[#d25d5d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m0 3.75h.008v.008H12v-.008zm8.25-3.75a8.25 8.25 0 11-16.5 0 8.25 8.25 0 0116.5 0z" />
                    </svg>
                  </div>
                  <h3 className="text-[1.4rem] font-bold tracking-[-0.02em] text-[#16181d]">
                    Couldn&apos;t generate your report
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#7b8190]">{generatingState.message}</p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <button
                      type="button"
                      onClick={handleRetryPremiumReport}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-2xl bg-[#3569ea] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2e5ed5]"
                    >
                      Try again
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseGeneratingModal}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-2xl border border-[#d9dde7] bg-white px-6 py-3.5 text-sm font-semibold text-[#5f6675] transition-colors hover:bg-[#f7f8fb]"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Share Modal */}
        {showShareModal && (
          <div className="fixed inset-0 bg-[#2b2541]/32 backdrop-blur-[3px] flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
              <button
                onClick={() => setShowShareModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                  <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Share the Quiz</h3>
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
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white"
                    />
                    <button
                      onClick={handleCopyLink}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                    >
                      {copySuccess ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleShareEmail}
                  className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg transition-colors inline-flex items-center justify-center"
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
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Attachment Styles Quiz
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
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
        <div className="mb-8">
          <div className="flex justify-between text-sm font-medium text-gray-700 mb-3">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-3 w-full rounded-full bg-warm-200 shadow-inner">
            <div
              className="h-3 rounded-full bg-peach-500 shadow-[0_3px_8px_-3px_rgba(212,128,74,0.7)] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 mb-8 border border-gray-100">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {currentQ.text}
            </h2>
          </div>

          <div className="space-y-4">
            {currentQ.options.map((option, index) => {
              const isSelected = answers[currentQ.id] === index;
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  className={`w-full cursor-pointer text-left p-5 rounded-xl border-2 transition-all transform hover:scale-[1.02] ${
                    isSelected
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50 shadow-sm'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
                      isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-base ${isSelected ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>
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
