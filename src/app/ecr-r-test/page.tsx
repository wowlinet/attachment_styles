'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { ecrrQuestions } from '@/data/ecr-r-questions';
import { ECRRResponse, ECRRResult } from '@/types';
import {
  calculateECRRScores,
  saveECRRResult,
  getStoredECRRResult,
  saveECRRProgress,
  getStoredECRRProgress,
  clearECRRProgress,
  getAttachmentStyleDescription
} from '@/lib/ecr-r';

export default function ECRRTestPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<ECRRResponse[]>([]);
  const [gender, setGender] = useState<'male' | 'female' | undefined>();
  const [result, setResult] = useState<ECRRResult | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [animatedScores, setAnimatedScores] = useState({ anxiety: 0, avoidance: 0 });
  const [showShareModal, setShowShareModal] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  // Load previous result and progress on component mount
  useEffect(() => {
    const storedResult = getStoredECRRResult();
    const storedProgress = getStoredECRRProgress();

    if (storedResult) {
      console.log('Found stored result, setting result and showResult to true');
      setResult(storedResult);
      setShowResult(true);
    }

    if (storedProgress && !storedResult) {
      console.log('Found stored progress, resuming quiz');
      setCurrentQuestion(storedProgress.currentQuestion);
      setResponses(storedProgress.responses);
      setGender(storedProgress.gender);
      setHasStarted(true);
    }
  }, []);

  // Save progress whenever responses change
  useEffect(() => {
    if (hasStarted && responses.length > 0) {
      saveECRRProgress(currentQuestion, responses, gender);
    }
  }, [currentQuestion, responses, gender, hasStarted]);

  // Animate scores when result is shown
  useEffect(() => {
    if (showResult && result) {
      const anxietyTarget = result.anxietyScore;
      const avoidanceTarget = result.avoidanceScore;
      
      const anxietyStart = 0;
      const avoidanceStart = 0;
      const duration = 2000;
      const startTime = Date.now();

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
        const easedProgress = easeOutCubic(progress);

        setAnimatedScores({
          anxiety: anxietyStart + (anxietyTarget - anxietyStart) * easedProgress,
          avoidance: avoidanceStart + (avoidanceTarget - avoidanceStart) * easedProgress
        });

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      animate();
    }
  }, [showResult, result]);

  const handleGenderSelect = (selectedGender: 'male' | 'female') => {
    setGender(selectedGender);
    setHasStarted(true);
  };

  const handleResponse = (value: number) => {
    console.log('handleResponse called with value:', value);
    console.log('currentQuestion:', currentQuestion);
    console.log('total questions:', ecrrQuestions.length);
    
    const newResponse: ECRRResponse = {
      questionId: ecrrQuestions[currentQuestion].id,
      value
    };

    const updatedResponses = [...responses];
    const existingIndex = updatedResponses.findIndex(r => r.questionId === ecrrQuestions[currentQuestion].id);
    
    if (existingIndex !== -1) {
      updatedResponses[existingIndex] = newResponse;
    } else {
      updatedResponses.push(newResponse);
    }

    setResponses(updatedResponses);
    console.log('updatedResponses length:', updatedResponses.length);
    
    // Auto-advance to next question after a short delay
    setTimeout(() => {
      if (currentQuestion < ecrrQuestions.length - 1) {
        console.log('Moving to next question');
        // Use functional update to ensure we get the latest state
        setCurrentQuestion(prev => prev + 1);
      } else {
        console.log('Last question reached, calculating results...');
        // Calculate and show results for the last question
        if (gender) {
          console.log('Gender available, calculating scores...');
          const calculatedResult = calculateECRRScores(updatedResponses, gender);
          console.log('Calculated result:', calculatedResult);
          setResult(calculatedResult);
          saveECRRResult(calculatedResult);
          clearECRRProgress();
          console.log('Setting showResult to true');
          setShowResult(true);
          
          // Trigger confetti
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        } else {
          console.log('No gender available, cannot calculate results');
        }
      }
    }, 300); // Small delay for visual feedback
  };



  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRetake = () => {
    console.log('handleRetake called - clearing all data');
    setCurrentQuestion(0);
    setResponses([]);
    setGender(undefined);
    setResult(null);
    setShowResult(false);
    setHasStarted(false);
    clearECRRProgress();
  };

  const handleViewPreviousResults = () => {
    if (result) {
      setShowResult(true);
      setAnimatedScores({ anxiety: result.anxietyScore, avoidance: result.avoidanceScore });
    }
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + '/ecr-r-test');
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent('Take the ECR-R Attachment Style Assessment');
    const body = encodeURIComponent(
      `I found this interesting attachment style assessment. Take it here: ${window.location.origin}/ecr-r-test`
    );
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };



  // Gender selection screen
  if (!hasStarted && !result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
        <div className="max-w-2xl mx-auto pt-8">
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              ECR-R Attachment Assessment
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              The Experiences in Close Relationships-Revised (ECR-R) is a comprehensive assessment 
              that measures adult attachment patterns in close relationships.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-sm shadow-xl border-0 rounded-lg">
            <div className="text-center pb-6 p-6">
              <h2 className="text-xl sm:text-2xl text-gray-800 font-semibold mb-2">Before We Begin</h2>
              <p className="text-sm sm:text-base text-gray-600 mt-2">
                This assessment contains 36 questions and takes about 10-15 minutes to complete.
                Please select your gender to get started.
              </p>
            </div>
            <div className="space-y-4 p-6 pt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleGenderSelect('male')}
                  className="h-16 text-base sm:text-lg font-medium border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                  aria-label="Select Male"
                >
                  Male
                </button>
                <button
                  onClick={() => handleGenderSelect('female')}
                  className="h-16 text-base sm:text-lg font-medium border border-gray-300 rounded-lg hover:bg-pink-50 hover:border-pink-300 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 cursor-pointer"
                  aria-label="Select Female"
                >
                  Female
                </button>
              </div>
              
              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">What You&apos;ll Learn:</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Your attachment anxiety level</li>
                  <li>• Your attachment avoidance level</li>
                  <li>• Your overall attachment style</li>
                  <li>• Personalized insights and recommendations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Quiz interface
  const question = ecrrQuestions[currentQuestion];
  
  // Results screen - Check this BEFORE the safety check to ensure results display properly
  console.log('Render check - showResult:', showResult, 'result:', result);
  if (showResult && result) {
    console.log('Rendering results page');
    const styleDescription = getAttachmentStyleDescription(result.attachmentStyle.style);
    const styleProfile = {
      secure: {
        surface: 'bg-mint-100/70',
        border: 'border-mint-200',
        text: 'text-[#347a60]',
        mark: '♡'
      },
      anxious: {
        surface: 'bg-peach-100/70',
        border: 'border-peach-200',
        text: 'text-[#a65f35]',
        mark: '≈'
      },
      avoidant: {
        surface: 'bg-[#edf3f6]',
        border: 'border-[#d7e4e9]',
        text: 'text-[#557784]',
        mark: '◇'
      },
      'fearful-avoidant': {
        surface: 'bg-rose-100/70',
        border: 'border-rose-200',
        text: 'text-[#a85f6b]',
        mark: '↔'
      }
    }[result.attachmentStyle.style];
    
    return (
      <div className="relative min-h-screen overflow-hidden bg-cream px-5 py-10 text-warm-900 sm:py-14">
        <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-mint-200/35 blur-[90px]" />
        <div className="pointer-events-none absolute -right-32 top-[28rem] h-80 w-80 rounded-full bg-peach-200/35 blur-[100px]" />
        <div className="relative mx-auto max-w-5xl">
          <div className="mb-7 text-center sm:mb-9">
            <div className="inline-flex items-center gap-2 rounded-full border border-warm-200 bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-warm-500 shadow-[0_8px_24px_-18px_rgba(74,63,50,0.4)]">
              Assessment complete
            </div>
            <h1 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-warm-900 sm:text-4xl">Your ECR-R results</h1>
            <p className="mt-3 text-sm font-light text-warm-500 sm:text-base">
              Based on your responses to the 36-item assessment
            </p>
          </div>

          {/* Main Result Card */}
          <div className={`mb-7 overflow-hidden rounded-[2rem] border ${styleProfile.border} bg-white shadow-[0_28px_70px_-42px_rgba(74,63,50,0.38)] sm:mb-8`}>
            <div className={`${styleProfile.surface} px-6 py-10 text-center sm:px-10 sm:py-12`}>
              <div className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/75 shadow-[0_10px_30px_-20px_rgba(74,63,50,0.35)] ${styleProfile.text}`}>
                <span className="text-2xl font-medium" aria-hidden="true">
                  {styleProfile.mark}
                </span>
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-warm-500">Your attachment pattern</p>
              <h2 className={`mt-3 text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-5xl ${styleProfile.text}`}>
                {styleDescription.title}
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base font-light leading-8 text-warm-600 sm:text-lg">
                {styleDescription.description}
              </p>
              <p className="mt-5 text-xs text-warm-500">
                This educational assessment describes current tendencies, not a fixed identity or clinical diagnosis.
              </p>
            </div>
          </div>

          {/* Score Breakdown */}
          <section className="mb-8 rounded-[2rem] border border-warm-200 bg-white p-6 shadow-[0_20px_55px_-38px_rgba(74,63,50,0.3)] sm:p-8">
            <div className="mb-7">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-warm-400">01 · Your two dimensions</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-warm-900">Score profile</h2>
              <p className="mt-2 text-sm leading-6 text-warm-500">Each score sits on a 1–7 scale. Lower and higher scores simply describe different patterns.</p>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-rose-200 bg-rose-100/45 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-warm-900">Attachment anxiety</h3>
                  <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-rose-400">
                    {result.attachmentStyle.anxiety}
                  </span>
                </div>
                <div className="mt-7">
                  <div className="mb-4 flex items-end justify-between">
                    <div className="text-4xl font-semibold leading-none tabular-nums text-rose-400">
                    {animatedScores.anxiety.toFixed(2)}
                    </div>
                    <span className="text-xs text-warm-400">of 7.00</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/80">
                    <div
                      className="h-full rounded-full bg-rose-400 transition-all duration-1000 ease-out"
                      style={{ width: `${(animatedScores.anxiety / 7) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#d7e4e9] bg-[#edf3f6]/70 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold text-warm-900">Attachment avoidance</h3>
                  <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#6d8792]">
                    {result.attachmentStyle.avoidance}
                  </span>
                </div>
                <div className="mt-7">
                  <div className="mb-4 flex items-end justify-between">
                    <div className="text-4xl font-semibold leading-none tabular-nums text-[#6d8792]">
                    {animatedScores.avoidance.toFixed(2)}
                    </div>
                    <span className="text-xs text-warm-400">of 7.00</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/80">
                    <div
                      className="h-full rounded-full bg-[#9ab2bc] transition-all duration-1000 ease-out"
                      style={{ width: `${(animatedScores.avoidance / 7) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Detailed Results */}
          <section className="mb-8 grid grid-cols-1 gap-px overflow-hidden rounded-[2rem] border border-warm-200 bg-warm-200 shadow-[0_20px_55px_-38px_rgba(74,63,50,0.3)] lg:grid-cols-2">
            <div className="bg-white p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-warm-400">02 · Notice</p>
                <h2 className="mt-2 text-xl font-semibold text-warm-900">Key characteristics</h2>
              </div>
                <ul className="space-y-3.5">
                  {styleDescription.characteristics.map((characteristic, index) => (
                    <li key={index} className="flex items-start text-warm-600">
                      <span className="mr-3 mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-400" />
                      <span className="text-sm leading-6 sm:text-[0.95rem]">{characteristic}</span>
                    </li>
                  ))}
                </ul>
            </div>

            <div className="bg-warm-50 p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-warm-400">03 · Practice</p>
                <h2 className="mt-2 text-xl font-semibold text-warm-900">Gentle next steps</h2>
              </div>
                <ul className="space-y-3.5">
                  {styleDescription.recommendations.map((recommendation, index) => (
                    <li key={index} className="flex items-start text-warm-600">
                      <span className="mr-3 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-peach-100 text-[10px] font-bold text-peach-500">{index + 1}</span>
                      <span className="text-sm leading-6 sm:text-[0.95rem]">{recommendation}</span>
                    </li>
                  ))}
                </ul>
            </div>
          </section>

          {/* Action Buttons */}
          <div className="mb-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <button onClick={handleShare} className="inline-flex cursor-pointer items-center justify-center rounded-full bg-peach-500 px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_30px_-16px_rgba(212,128,74,0.55)] transition-all hover:-translate-y-0.5 hover:bg-peach-400">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Share Results
            </button>
            <button onClick={handleRetake} className="inline-flex cursor-pointer items-center justify-center rounded-full border border-warm-300 bg-white px-7 py-4 text-sm font-semibold text-warm-700 transition-all hover:-translate-y-0.5 hover:border-warm-400 hover:bg-warm-50">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Retake Assessment
            </button>
            <Link href="/articles" className="inline-flex items-center justify-center rounded-full border border-warm-300 bg-white px-7 py-4 text-sm font-semibold text-warm-700 transition-all hover:-translate-y-0.5 hover:border-warm-400 hover:bg-warm-50">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Read Articles
            </Link>
            <Link href="/" className="inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-semibold text-warm-500 transition-colors hover:text-warm-900">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Back to Home
            </Link>
          </div>
        </div>

        {/* Share Modal */}
        {showShareModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-warm-900/35 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-[1.75rem] border border-warm-200 bg-white shadow-[0_28px_80px_-36px_rgba(74,63,50,0.55)]">
              <div className="flex flex-row items-center justify-between p-6 pb-4">
                <h3 className="text-xl font-semibold tracking-tight text-warm-900">Share ECR-R assessment</h3>
                <button
                  onClick={() => setShowShareModal(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-4 p-6 pt-0">
                <button
                  onClick={handleCopyLink}
                  className="inline-flex w-full cursor-pointer items-center justify-start rounded-2xl border border-warm-200 px-4 py-3.5 font-medium text-warm-700 transition-colors hover:bg-warm-50"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  {copySuccess ? 'Link Copied!' : 'Copy Assessment Link'}
                </button>
                <button
                  onClick={handleEmailShare}
                  className="inline-flex w-full cursor-pointer items-center justify-start rounded-2xl border border-warm-200 px-4 py-3.5 font-medium text-warm-700 transition-colors hover:bg-warm-50"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Share via Email
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
  
  // Add safety check for question existence
  if (!question) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
        <div className="max-w-2xl mx-auto pt-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Loading...</h1>
            <p className="text-gray-600">Please wait while we load the assessment.</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-3xl mx-auto pt-8">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 mb-6">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">ECR-R Assessment</h1>
          <p className="text-gray-600">
            Question {currentQuestion + 1} of {ecrrQuestions.length}
          </p>
        </div>

        {/* Previous Results Button */}
        {result && !showResult && (
          <div className="text-center mb-6">
            <button
              onClick={handleViewPreviousResults}
              className="text-indigo-600 border border-indigo-300 hover:bg-indigo-50 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              View Previous Results
            </button>
          </div>
        )}

        {/* Progress Bar */}
        <div className="mb-6 sm:mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs sm:text-sm font-medium text-gray-700">
              Question {currentQuestion + 1} of {ecrrQuestions.length}
            </span>
            <span className="text-xs sm:text-sm text-gray-500">
              {Math.round(((currentQuestion + 1) / ecrrQuestions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2" role="progressbar" aria-valuenow={Math.round(((currentQuestion + 1) / ecrrQuestions.length) * 100)} aria-valuemin={0} aria-valuemax={100}>
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${((currentQuestion + 1) / ecrrQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mb-8 rounded-lg">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">
                {question.scale === 'anxiety' ? 'Attachment Anxiety' : 'Attachment Avoidance'}
              </span>
              <span className="text-sm text-gray-500">
                Question {currentQuestion + 1}
              </span>
            </div>
            <h2 className="text-xl text-gray-800 leading-relaxed font-semibold mb-6">
              {question.text}
            </h2>
          </div>
          <div className="px-6 pb-6">
            {/* 7-point Likert Scale - Vertical Layout */}
            <div className="space-y-3">
              {/* Scale options with text labels */}
              <div className="space-y-2">
                {[
                  { value: 1, label: "Strongly Disagree" },
                  { value: 2, label: "Disagree" },
                  { value: 3, label: "Slightly Disagree" },
                  { value: 4, label: "Neither Agree nor Disagree" },
                  { value: 5, label: "Slightly Agree" },
                  { value: 6, label: "Agree" },
                  { value: 7, label: "Strongly Agree" }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleResponse(option.value)}
                    className="w-full p-4 rounded-lg border-2 transition-all duration-200 text-left font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 bg-white border-gray-300 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50 hover:shadow-md"
                    aria-label={`Select ${option.label}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm sm:text-base">{option.label}</span>
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-500">
                        {option.value}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-4 sm:px-6 py-3 text-sm sm:text-base text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 flex items-center justify-center"
            aria-label="Go to previous question"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Previous</span>
            <span className="sm:hidden">Prev</span>
          </button>

          <Link href="/">
            <button className="px-4 py-3 text-sm sm:text-base text-gray-600 hover:text-gray-800 transition-colors">
              Cancel
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
