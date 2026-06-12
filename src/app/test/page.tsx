'use client';

import { useState, useEffect, useRef } from 'react';
import { questions } from '@/data/questions';
import { calculateResult, saveResult, getStoredResult, getStyleDescription } from '@/lib/quiz';
import { AIInsightsPreview, QuizResult } from '@/types';
import Link from 'next/link';
import confetti from 'canvas-confetti';

export default function TestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<QuizResult | null>(null);
  const [aiInsights, setAiInsights] = useState<AIInsightsPreview | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [aiInsightsStatus, setAiInsightsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [aiInsightsError, setAiInsightsError] = useState<string | null>(null);
  const aiInsightsStatusRef = useRef(aiInsightsStatus);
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
      setAiInsights(stored.aiInsights ?? null);
      if (stored.aiInsights) {
        setAiInsightsError(null);
      }
    }
  }, []);

  useEffect(() => {
    aiInsightsStatusRef.current = aiInsightsStatus;
  }, [aiInsightsStatus]);

  useEffect(() => {
    if (aiInsights) {
      setAiInsightsStatus('idle');
    }
  }, [aiInsights]);

  useEffect(() => {
    if (!showResult || !result || aiInsights || aiInsightsStatusRef.current !== 'idle') {
      return;
    }

    if (!result.answers || Object.keys(result.answers).length === 0) {
      setAiInsightsStatus('error');
      setAiInsightsError('AI Insights Preview is only available for newly completed quizzes. Retake the quiz to generate it.');
      return;
    }

    let cancelled = false;

    const generateAIInsights = async () => {
      setAiInsightsStatus('loading');
      setAiInsightsError(null);

      try {
        const response = await fetch('/api/ai-insights', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            result,
            answers: result.answers
          })
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            typeof data?.error === 'string' ? data.error : 'Failed to generate AI insights.'
          );
        }

        const aiInsights = data?.aiInsights as AIInsightsPreview | undefined;

        if (!aiInsights) {
          throw new Error('AI returned an empty insights payload.');
        }

        if (cancelled) {
          return;
        }

        setAiInsights(aiInsights);
        setResult((previous) => {
          if (!previous) {
            return previous;
          }

          const nextResult = {
            ...previous,
            aiInsights
          };

          saveResult(nextResult);
          return nextResult;
        });
      } catch (error) {
        if (cancelled) {
          return;
        }

        setAiInsightsStatus('error');
        setAiInsightsError(
          error instanceof Error ? error.message : 'Failed to generate AI insights.'
        );
        return;
      }

      if (!cancelled) {
        setAiInsightsStatus('idle');
      }
    };

    generateAIInsights();

    return () => {
      cancelled = true;
    };
  }, [showResult, result, aiInsights]);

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
      const quizResult: QuizResult = {
        ...calculateResult(newAnswers),
        answers: newAnswers,
        aiInsights: null
      };
      setAiInsights(null);
      setAiInsightsStatus('idle');
      setAiInsightsError(null);
      saveResult(quizResult);
      setResult(quizResult);
      setShowResult(true);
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
    setAiInsights(null);
    setShowResult(false);
    setAiInsightsStatus('idle');
    setAiInsightsError(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('attachmentStyleResult');
    }
  };

  const handleViewResults = () => {
    setShowResult(true);
  };

  const handleShare = () => {
    setShowShareModal(true);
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
        case 'secure': return { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', badge: 'bg-green-100' };
        case 'anxious': return { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800', badge: 'bg-yellow-100' };
        case 'avoidant': return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', badge: 'bg-blue-100' };
        case 'fearful': return { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-800', badge: 'bg-purple-100' };
        default: return { bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-800', badge: 'bg-gray-100' };
      }
    };

    const styleColors = getStyleColor(result.style);

    return (
      <>
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen py-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Celebration Banner */}
            <div className="text-center mb-8 animate-fade-in-up">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 mb-4 animate-bounce-in">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3 animate-slide-in">
                Quiz Complete! 🎉
              </h1>
              <p className="text-lg text-gray-600 animate-fade-in">
                Here&apos;s your personalized attachment style analysis
              </p>
            </div>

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
                <p className="mt-4 text-sm text-gray-500">
                  Completed on {new Date(result.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            {/* AI Insights Preview */}
            <div className="mb-10 animate-slide-in-up">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-500">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l.756 2.327a1 1 0 00.95.69h2.447c.969 0 1.371 1.24.588 1.81l-1.98 1.439a1 1 0 00-.364 1.118l.756 2.327c.3.921-.755 1.688-1.54 1.118l-1.98-1.439a1 1 0 00-1.175 0l-1.98 1.439c-.784.57-1.838-.197-1.539-1.118l.755-2.327a1 1 0 00-.363-1.118L3.408 7.754c-.783-.57-.38-1.81.588-1.81h2.447a1 1 0 00.951-.69l.755-2.327z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-950">AI Insights Preview</h3>
                </div>
                <p className="text-lg text-gray-500">
                  A preview of your personalized AI relationship report.
                </p>
              </div>

              {aiInsightsStatus === 'loading' && !aiInsights && (
                <div className="grid gap-6 lg:grid-cols-3 animate-pulse">
                  {[0, 1, 2].map((item) => (
                    <div key={item} className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
                      <div className="h-5 w-32 rounded bg-gray-200 mb-6" />
                      <div className="space-y-4">
                        <div className="h-4 rounded bg-gray-100 w-4/5" />
                        <div className="h-4 rounded bg-gray-100 w-3/5" />
                        <div className="h-4 rounded bg-gray-100 w-2/3" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {aiInsights && (
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
                    <h4 className="text-2xl font-semibold text-gray-950 mb-6">Emotional Triggers</h4>
                    <div className="space-y-3">
                      {aiInsights.emotional_triggers.map((trigger, index) => (
                        <p
                          key={`${trigger}-${index}`}
                          className="text-xl leading-8 text-slate-700"
                        >
                          {trigger}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
                    <h4 className="text-2xl font-semibold text-gray-950 mb-6">Relationship Pattern</h4>
                    <p className="text-xl leading-9 text-slate-700">
                      {aiInsights.relationship_pattern}
                    </p>
                  </div>

                  <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm">
                    <h4 className="text-2xl font-semibold text-gray-950 mb-6">Growth Focus</h4>
                    <p className="text-xl leading-9 text-slate-700">
                      {aiInsights.growth_focus}
                    </p>
                  </div>
                </div>
              )}

              {aiInsightsStatus === 'error' && !aiInsights && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-amber-800">
                  {aiInsightsError || 'AI Insights Preview is temporarily unavailable.'}
                </div>
              )}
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
              <div className="space-y-6">
                {Object.entries(animatedScores)
                  .sort(([keyA], [keyB]) => result.scores[keyB as keyof typeof result.scores] - result.scores[keyA as keyof typeof result.scores])
                  .map(([style, animScore], index) => {
                    const percentage = (animScore / maxScore) * 100;
                    const isTopScore = style === result.style;
                    return (
                      <div
                        key={style}
                        className={`p-4 rounded-lg transition-all duration-300 ${isTopScore ? 'bg-blue-50 border-2 border-blue-200' : 'bg-gray-50'}`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center">
                            {isTopScore && (
                              <svg className="w-5 h-5 text-blue-600 mr-2 animate-spin-once" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            )}
                            <span className={`font-semibold capitalize ${isTopScore ? 'text-blue-900' : 'text-gray-700'}`}>
                              {style.replace('-', ' ')}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-gray-600 tabular-nums">
                            <span className="inline-block min-w-[3ch] text-right">{animScore}</span> points ({Math.round(percentage)}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                          <div
                            className={`h-4 rounded-full transition-all duration-1000 ease-out ${
                              style === 'secure' ? 'bg-gradient-to-r from-green-400 to-green-600' :
                              style === 'anxious' ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' :
                              style === 'avoidant' ? 'bg-gradient-to-r from-blue-400 to-blue-600' :
                              'bg-gradient-to-r from-purple-400 to-purple-600'
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Two Column Layout for Characteristics and Recommendations */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Characteristics */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                    <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Key Traits</h3>
                </div>
                <ul className="space-y-4">
                  {styleInfo.characteristics.map((char, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center mr-3 mt-0.5 group-hover:bg-indigo-200 transition-colors">
                        <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-700 leading-relaxed">{char}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommendations */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Growth Tips</h3>
                </div>
                <ul className="space-y-4">
                  {styleInfo.recommendations.map((rec, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-3 mt-0.5 group-hover:bg-green-200 transition-colors">
                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 1.414L10.586 9H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-700 leading-relaxed">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Share Section */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-8 mb-8 text-white">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3">Invite Your Partner or Friends</h3>
                <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                  Understanding each other&apos;s attachment styles can strengthen your relationships.
                  Invite your partner, family, or friends to take the quiz too!
                </p>
                <button
                  onClick={handleShare}
                  className="bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg inline-flex items-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Share Quiz
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRetake}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg transition-all shadow-md hover:shadow-lg inline-flex items-center justify-center"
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
                Read Articles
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
        {showShareModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Attachment Styles Quiz
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover your attachment style and gain insights into your relationship patterns.
            Answer honestly for the most accurate results.
          </p>
        </div>

        {/* Show View Results Button if there's a saved result */}
        {result && !showResult && (
          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-8 text-center shadow-md">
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
          <div className="w-full bg-gray-200 rounded-full h-3 shadow-inner">
            <div
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500 shadow-sm"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 mb-8 border border-gray-100">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4">
              Question {currentQuestion + 1}
            </span>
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
                  className={`w-full text-left p-5 rounded-xl border-2 transition-all transform hover:scale-[1.02] ${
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
