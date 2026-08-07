'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { questions } from '@/data/questions';
import { calculateResult, saveResult, getStoredResult, getStyleDescription } from '@/lib/quiz';
import { AIInsightsPreview, PremiumReport, QuizResult, QuizSnapshot } from '@/types';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { AlertTriangle, ChevronRight, Leaf, Sparkles, UsersRound } from 'lucide-react';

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

async function submitReport(email: string, snapshot: QuizSnapshot) {
  const response = await fetch('/api/submit-report', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email,
      snapshot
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
  answers: Record<number, number>
) {
  const response = await fetch('/api/premium_report', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ result, answers })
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
  const [aiInsightsRetrying, setAIInsightsRetrying] = useState(false);
  const [aiInsightsError, setAIInsightsError] = useState<string | null>(null);
  const aiInsightsRequestInFlight = useRef(false);
  const [showResult, setShowResult] = useState(false);
  const [isSavedResultNoticeDismissed, setIsSavedResultNoticeDismissed] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportEmail, setReportEmail] = useState('');
  const [reportEmailError, setReportEmailError] = useState<string | null>(null);
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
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
    email: string
  ) => {
    setGeneratingState({ stage: 'generating', progress: 6 });
    startGeneratingProgressTimer();

    try {
      const premiumReport = await requestPremiumReport(quizResult, quizAnswers);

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
    if (!result) {
      return;
    }
    void generatePremiumReportFlow(result, answers, reportEmail.trim());
  };

  const handleSubmitEmail = async () => {
    if (!result) {
      setToast({
        type: 'error',
        message: 'Your quiz result is missing. Please retake the quiz and try again.'
      });
      return;
    }

    const email = reportEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValidEmail) {
      setReportEmailError('Please enter a valid email address.');
      return;
    }

    setReportEmailError(null);
    setIsSubmittingReport(true);

    try {
      await submitReport(email, buildQuizSnapshot(result, answers));

      handleCloseReportModal();
      void generatePremiumReportFlow(result, answers, email);
    } catch (error) {
      setToast({
        type: 'error',
        message:
          error instanceof Error ? error.message : 'Failed to send your report. Please try again.'
      });
    } finally {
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
    const styleInfo = getStyleDescription(result.style);
    const maxScore = result.totalQuestions * 4;

    // Get style color and icon
    const getStyleColor = (style: string) => {
      switch(style) {
        case 'secure': return { bg: 'bg-mint-100/70', border: 'border-mint-200', text: 'text-[#347a60]', badge: 'bg-mint-100' };
        case 'anxious': return { bg: 'bg-peach-100/70', border: 'border-peach-200', text: 'text-[#a65f35]', badge: 'bg-peach-100' };
        case 'avoidant': return { bg: 'bg-[#edf3f6]', border: 'border-[#d7e4e9]', text: 'text-[#557784]', badge: 'bg-[#edf3f6]' };
        case 'fearful': return { bg: 'bg-rose-100/70', border: 'border-rose-200', text: 'text-[#a85f6b]', badge: 'bg-rose-100' };
        default: return { bg: 'bg-warm-50', border: 'border-warm-200', text: 'text-warm-700', badge: 'bg-warm-100' };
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

        <div className="relative min-h-screen overflow-hidden bg-cream py-10 text-warm-900 sm:py-14">
          <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-mint-200/35 blur-[90px]" />
          <div className="pointer-events-none absolute -right-32 top-[32rem] h-80 w-80 rounded-full bg-peach-200/35 blur-[100px]" />
          <div className="relative mx-auto flex max-w-5xl flex-col px-5 sm:px-6 lg:px-8">
            {/* Main Result Card */}
            <div className={`order-1 mb-7 overflow-hidden rounded-[2rem] border ${styleColors.border} bg-white shadow-[0_28px_70px_-42px_rgba(74,63,50,0.38)] animate-scale-in sm:mb-8`}>
              <div className={`${styleColors.bg} px-6 py-10 text-center sm:px-10 sm:py-12`}>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 shadow-[0_8px_24px_-18px_rgba(74,63,50,0.4)] backdrop-blur animate-fade-in">
                  <span className="h-1.5 w-1.5 rounded-full bg-peach-400" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-warm-500">Your attachment style</span>
                </div>
                <h1 className={`text-balance text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl ${styleColors.text} animate-slide-in-delayed`}>
                  {styleInfo.title}
                </h1>
                <div className="mx-auto mt-5 max-w-2xl">
                  <p className="text-base font-light leading-8 text-warm-600 sm:text-lg">
                    {styleInfo.description}
                  </p>
                </div>
                <p className="mt-5 text-xs text-warm-500">
                  A reflection of your current patterns—not a fixed label or clinical diagnosis.
                </p>
              </div>

              <div className="grid gap-px bg-warm-200/70 md:grid-cols-2">
                  <div className="bg-white p-6 text-left sm:p-8">
                    <div className="mb-6 flex items-center">
                      <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-mint-100">
                        <svg className="w-5 h-5 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-warm-400">What supports you</p>
                        <h2 className="mt-1 text-xl font-semibold text-warm-900">Your strengths</h2>
                      </div>
                    </div>
                    <ul className="space-y-3.5">
                      {styleInfo.characteristics.map((char, index) => (
                        <li key={index} className="flex items-start text-warm-600">
                          <span className="mr-3 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-100 text-xs font-semibold text-mint-500">✓</span>
                          <span className="text-sm leading-6 sm:text-[0.95rem]">{char}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-warm-50 p-6 text-left sm:p-8">
                    <div className="mb-6 flex items-center">
                      <div className="mr-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-peach-100">
                        <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-warm-400">Where to begin</p>
                        <h2 className="mt-1 text-xl font-semibold text-warm-900">Your growth path</h2>
                      </div>
                    </div>
                    <ul className="space-y-3.5">
                      {styleInfo.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start text-warm-600">
                          <span className="mr-3 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-peach-100 text-[10px] font-bold text-peach-500">{index + 1}</span>
                          <span className="text-sm leading-6 sm:text-[0.95rem]">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
              </div>
            </div>

            {/* Relationship Report Preview */}
            <div className="relative order-2 mb-8 overflow-hidden rounded-[2rem] border border-[#f0ded2] bg-[#fffdfb] px-6 py-8 shadow-[0_22px_65px_-42px_rgba(117,73,45,0.3)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
              <div className="pointer-events-none absolute -right-16 -top-20 h-80 w-80 rounded-full bg-peach-100/60 blur-3xl" />
              <Image
                src="/result_deep_icon_rt.png"
                alt=""
                width={413}
                height={349}
                className="pointer-events-none absolute -right-3 top-0 hidden h-auto w-[265px] opacity-90 lg:block xl:w-[300px]"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-3xl lg:max-w-[70%]">
                <div className="flex items-start gap-5 text-[#17203b]">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[22px] bg-gradient-to-br from-[#fff1e7] to-[#ffe0ca] text-[#f47748] shadow-[0_12px_28px_-16px_rgba(236,112,65,0.55)]">
                    <Sparkles className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#ed6c3d]">
                      02 · Go deeper
                    </p>
                    <h2 className="mt-2 font-[Georgia,Times_New_Roman,serif] text-3xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-4xl lg:text-[2.85rem]">
                      Relationship report preview
                    </h2>
                  </div>
                </div>
                <p className="mt-7 max-w-2xl text-sm leading-7 text-[#71636a] sm:text-base">
                  Here&apos;s a glimpse of the personalized insights waiting for you in your full report.
                  <span className="block">Deeper clarity. Personalized for your journey.</span>
                </p>
              </div>

              <div className="relative z-10 mt-10">
                {aiInsightsLoading && (
                  <div className="rounded-[24px] border border-warm-200 bg-warm-50 p-8">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-warm-200 border-t-peach-500" />
                      <h4 className="mt-4 text-lg font-semibold text-warm-900">
                        {aiInsightsRetrying ? 'Retrying your preview' : 'Generating your preview'}
                      </h4>
                      <p className="mt-2 max-w-lg text-sm leading-7 text-warm-500 sm:text-base">
                        {aiInsightsRetrying
                          ? 'The first request did not complete, so we’re trying once more.'
                          : 'We’re turning your answers into a short read on your relationship dynamics.'}
                      </p>
                    </div>
                  </div>
                )}

                {!aiInsightsLoading && aiInsightsError && (
                  <div className="rounded-[24px] border border-rose-200 bg-rose-100/40 p-6 sm:p-7">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff1f1] text-[#d25d5d]">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3.75m0 3.75h.008v.008H12v-.008zm8.25-3.75a8.25 8.25 0 11-16.5 0 8.25 8.25 0 0116.5 0z" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-lg font-semibold text-warm-900">
                          Unable to load your preview
                        </h4>
                        <p className="mt-2 text-sm leading-7 text-warm-500 sm:text-base">
                          {aiInsightsError}
                        </p>
                        <button
                          type="button"
                          onClick={() => void requestAIInsights(result, answers)}
                          className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-rose-200 bg-white px-5 py-2.5 text-sm font-semibold text-warm-700 transition-colors hover:border-rose-300 hover:bg-rose-100/40"
                        >
                          Try again
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {!aiInsightsLoading && !aiInsightsError && !aiInsights && (
                  <div className="rounded-[24px] border border-warm-200 bg-warm-50 p-6 text-center sm:p-8">
                    <h4 className="text-lg font-semibold text-warm-900">
                      Your preview is not ready yet
                    </h4>
                    <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-warm-500 sm:text-base">
                      Start the request again to generate your personalized relationship insights.
                    </p>
                    <button
                      type="button"
                      onClick={() => void requestAIInsights(result, answers)}
                      className="mt-5 inline-flex cursor-pointer items-center justify-center rounded-full bg-peach-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_26px_-16px_rgba(212,128,74,0.55)] transition-all hover:-translate-y-0.5 hover:bg-peach-400"
                    >
                      Generate preview
                    </button>
                  </div>
                )}

                {!aiInsightsLoading && !aiInsightsError && aiInsights && (
                  <>
                    <div className="grid gap-4 lg:grid-cols-3">
                      <article className="relative overflow-hidden rounded-[26px] border border-[#f0dfd3] bg-white/92 p-6 shadow-[0_18px_42px_-30px_rgba(117,73,45,0.32)] sm:p-7">
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#ffd8c5] bg-gradient-to-br from-[#fff3eb] to-[#ffe7d8] text-[#ee7444] shadow-[0_10px_24px_-16px_rgba(238,116,68,0.7)]">
                            <AlertTriangle className="h-7 w-7 fill-[#ee7444] text-[#ee7444]" strokeWidth={1.8} aria-hidden="true" />
                          </div>
                          <div>
                            <h3 className="font-[Georgia,Times_New_Roman,serif] text-xl font-semibold text-[#17203b]">
                              Emotional Triggers
                            </h3>
                            <span className="mt-3 block h-0.5 w-14 rounded-full bg-[#f49a72]" />
                          </div>
                        </div>
                        <ul className="mt-6">
                          {aiInsights.emotional_triggers.map((trigger) => (
                            <li
                              key={trigger}
                              className="flex items-start gap-4 border-b border-dashed border-[#f1ddd1] py-3.5 last:border-b-0"
                            >
                              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#fff5ee] shadow-[0_6px_16px_-12px_rgba(238,116,68,0.8)]">
                                <span className="h-2 w-2 rounded-full bg-[#ef794a]" />
                              </span>
                              <span className="text-sm font-medium leading-6 text-[#5f5057]">
                                {trigger}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </article>

                      <article className="relative overflow-hidden rounded-[26px] border border-[#eee1f3] bg-white/92 p-6 shadow-[0_18px_42px_-30px_rgba(109,69,147,0.28)] sm:p-7">
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#e5d3f2] bg-gradient-to-br from-[#f6edff] to-[#e9d8f7] text-[#8c58c5] shadow-[0_10px_24px_-16px_rgba(140,88,197,0.65)]">
                            <UsersRound className="h-7 w-7 fill-[#8c58c5]/20" strokeWidth={2} aria-hidden="true" />
                          </div>
                          <div>
                            <h3 className="font-[Georgia,Times_New_Roman,serif] text-xl font-semibold text-[#17203b]">
                              Relationship Pattern
                            </h3>
                            <span className="mt-3 block h-0.5 w-14 rounded-full bg-[#b78ade]" />
                          </div>
                        </div>
                        <p className="mt-7 text-[0.95rem] leading-8 text-[#5f505f]">
                          {aiInsights.relationship_pattern}
                        </p>
                        <span className="pointer-events-none absolute bottom-4 right-7 font-[Georgia,Times_New_Roman,serif] text-7xl leading-none text-[#dfcdf0]/75" aria-hidden="true">
                          ”
                        </span>
                      </article>

                      <article className="relative overflow-hidden rounded-[26px] border border-[#dcece4] bg-white/92 p-6 shadow-[0_18px_42px_-30px_rgba(54,139,100,0.28)] sm:p-7">
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#cce7d9] bg-gradient-to-br from-[#effaf4] to-[#d9f0e3] text-[#43a77c] shadow-[0_10px_24px_-16px_rgba(67,167,124,0.65)]">
                            <Leaf className="h-7 w-7 fill-[#43a77c]" strokeWidth={1.8} aria-hidden="true" />
                          </div>
                          <div>
                            <h3 className="font-[Georgia,Times_New_Roman,serif] text-xl font-semibold text-[#17203b]">
                              Growth Focus
                            </h3>
                            <span className="mt-3 block h-0.5 w-14 rounded-full bg-[#69b894]" />
                          </div>
                        </div>
                        <p className="relative z-10 mt-7 text-[0.95rem] leading-8 text-[#5b5258]">
                          {aiInsights.growth_focus}
                        </p>
                        <Leaf
                          className="pointer-events-none absolute -bottom-9 right-2 h-36 w-36 rotate-[-18deg] text-[#cfe7da]/55"
                          strokeWidth={0.7}
                          aria-hidden="true"
                        />
                      </article>
                    </div>

                    <div className="mt-10 flex justify-center">
                      <button
                        type="button"
                        onClick={handleOpenReportModal}
                        className="group inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-4 rounded-full bg-gradient-to-r from-[#ff6a52] via-[#ff7650] to-[#ff8748] px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_34px_-16px_rgba(255,106,82,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_38px_-15px_rgba(255,106,82,0.82)] sm:w-auto sm:min-w-[31rem] sm:text-base"
                      >
                        <Sparkles className="h-5 w-5 shrink-0 fill-white text-white" strokeWidth={1.6} aria-hidden="true" />
                        Get My Personalized Relationship Report
                        <ChevronRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Score Breakdown - Improved Design */}
            <div className="order-3 mb-8 rounded-[2rem] border border-warm-200 bg-white p-6 shadow-[0_20px_55px_-38px_rgba(74,63,50,0.3)] animate-slide-in-up sm:p-8">
              <div className="mb-7 flex items-center">
                <div className="mr-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-mint-100 animate-bounce-in">
                  <svg className="h-5 w-5 text-mint-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-warm-400">03 · Your pattern mix</p>
                  <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-warm-900">Score breakdown</h2>
                </div>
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
                        className={`rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                          isTopScore
                            ? `${scoreMeta.border} bg-warm-50 shadow-[0_14px_32px_-26px_rgba(74,63,50,0.4)]`
                            : `${scoreMeta.border} bg-white`
                        }`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-lg font-semibold text-warm-900">{scoreMeta.title}</h3>
                          {isTopScore && (
                            <span className="rounded-full bg-peach-100 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-peach-500">
                              Primary
                            </span>
                          )}
                        </div>
                        <p className="mt-1 min-h-10 text-xs leading-5 text-warm-500">
                          {scoreMeta.subtitle}
                        </p>

                        <div className={`mt-5 text-3xl font-semibold leading-none tabular-nums ${scoreMeta.accent}`}>
                          {Math.round(percentage)}%
                        </div>
                        <p className="mt-2 text-xs font-medium text-warm-400">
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
            <div className="order-4 mb-8 rounded-[2rem] border border-warm-200 bg-warm-50 px-6 py-8 shadow-[0_18px_60px_-38px_rgba(74,63,50,0.24)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-warm-400">04 · Explore together</p>
                <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.04em] text-warm-900 sm:text-4xl">
                  Two styles, one conversation
                </h2>
                <p className="mx-auto mt-4 max-w-[42rem] text-base leading-8 text-warm-500">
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
                  <p className="mt-4 text-[2rem] leading-none font-semibold text-warm-900">You</p>
                  <p className="mt-3 text-[1.05rem] text-warm-600">
                    <span className={`font-semibold ${shareProfile.tone}`}>{shareProfile.label}</span>{' '}
                    <span>{shareProfile.nickname}</span>
                  </p>
                </div>

                <div className="mx-auto hidden h-[3.2rem] w-[3.2rem] items-center justify-center rounded-full bg-warm-800 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(74,63,50,0.65)] lg:flex">
                  VS
                </div>

                <div className="rounded-[26px] border-2 border-dashed border-[#e8ddd5] bg-[#fbfaf9] px-8 py-10 sm:px-10 sm:py-11 min-h-[180px] sm:min-h-[192px] flex flex-col items-center justify-center text-center">
                  <div className="flex h-[3.35rem] w-[3.35rem] items-center justify-center rounded-full bg-warm-100 text-3xl leading-none text-warm-700">
                    ?
                  </div>
                  <p className="mt-4 text-[2rem] leading-none font-semibold text-warm-500">Your partner</p>
                  <p className="mt-3 text-[1.05rem] text-warm-500">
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
            <div className="order-5 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={handleRetake}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-peach-500 px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_30px_-16px_rgba(212,128,74,0.55)] transition-all hover:-translate-y-0.5 hover:bg-peach-400"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Retake Quiz
              </button>
              <Link
                href="/articles"
                className="inline-flex items-center justify-center rounded-full border border-warm-300 bg-white px-7 py-4 text-sm font-semibold text-warm-700 transition-all hover:-translate-y-0.5 hover:border-warm-400 hover:bg-warm-50"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Learning Center
              </Link>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-semibold text-warm-500 transition-colors hover:text-warm-900"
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
              className="relative w-full max-w-xl rounded-[28px] bg-white p-8 shadow-[0_28px_80px_-36px_rgba(31,26,61,0.45)] sm:p-10"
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
                <h3 className="text-[2rem] font-bold tracking-[-0.04em] text-[#16181d] sm:text-[2.2rem]">
                  Your Report Is Ready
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
                    Enter your email to receive the full report.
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

                  <button
                    type="submit"
                    disabled={isSubmittingReport}
                    className="group mt-5 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-4 rounded-full bg-gradient-to-r from-[#ff6a52] via-[#ff7650] to-[#ff8748] px-7 py-4 text-base font-semibold text-white shadow-[0_18px_34px_-16px_rgba(255,106,82,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_38px_-15px_rgba(255,106,82,0.82)] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none disabled:hover:translate-y-0"
                  >
                    <Sparkles
                      className={`h-5 w-5 shrink-0 fill-white text-white ${
                        isSubmittingReport ? 'animate-pulse' : ''
                      }`}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{isSubmittingReport ? 'Sending...' : 'Get My Full Report'}</span>
                    <ChevronRight
                      className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-disabled:translate-x-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </button>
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
