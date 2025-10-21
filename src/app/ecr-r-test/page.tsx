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
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
        <div className="max-w-4xl mx-auto pt-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Your ECR-R Results</h1>
            <p className="text-lg text-gray-600">
              Based on your responses to the 36-item assessment
            </p>
          </div>

          {/* Main Result Card */}
          <div className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mb-8 rounded-lg">
            <div className="text-center pb-6 p-8">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {result.attachmentStyle.style === 'secure' && '🔒'}
                  {result.attachmentStyle.style === 'anxious' && '💭'}
                  {result.attachmentStyle.style === 'avoidant' && '🛡️'}
                  {result.attachmentStyle.style === 'fearful-avoidant' && '⚖️'}
                </span>
              </div>
              <h2 className="text-3xl text-gray-800 mb-2 font-semibold">
                {styleDescription.title}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {styleDescription.description}
              </p>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="shadow-lg border-0 bg-white/80 backdrop-blur-sm rounded-lg">
              <div className="pb-4 p-6">
                <h3 className="text-xl text-gray-800 flex items-center font-semibold">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                  Attachment Anxiety
                </h3>
              </div>
              <div className="p-6 pt-0">
                <div className="text-center">
                  <div className="text-4xl font-bold text-red-600 mb-2">
                    {animatedScores.anxiety.toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    Level: {result.attachmentStyle.anxiety.charAt(0).toUpperCase() + result.attachmentStyle.anxiety.slice(1)}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-3 bg-red-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${(animatedScores.anxiety / 7) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Scale: 1.00 - 7.00
                  </div>
                </div>
              </div>
            </div>

            <div className="shadow-lg border-0 bg-white/80 backdrop-blur-sm rounded-lg">
              <div className="pb-4 p-6">
                <h3 className="text-xl text-gray-800 flex items-center font-semibold">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                  Attachment Avoidance
                </h3>
              </div>
              <div className="p-6 pt-0">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {animatedScores.avoidance.toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    Level: {result.attachmentStyle.avoidance.charAt(0).toUpperCase() + result.attachmentStyle.avoidance.slice(1)}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-3 bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${(animatedScores.avoidance / 7) * 100}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    Scale: 1.00 - 7.00
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="shadow-lg border-0 bg-white/80 backdrop-blur-sm rounded-lg">
              <div className="p-6">
                <h3 className="text-xl text-gray-800 font-semibold mb-4">Key Characteristics</h3>
              </div>
              <div className="p-6 pt-0">
                <ul className="space-y-3">
                  {styleDescription.characteristics.map((characteristic, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{characteristic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="shadow-lg border-0 bg-white/80 backdrop-blur-sm rounded-lg">
              <div className="p-6">
                <h3 className="text-xl text-gray-800 font-semibold mb-4">Recommendations</h3>
              </div>
              <div className="p-6 pt-0">
                <ul className="space-y-3">
                  {styleDescription.recommendations.map((recommendation, index) => (
                    <li key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-gray-700">{recommendation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <button onClick={handleShare} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center cursor-pointer">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Share Results
            </button>
            <button onClick={handleRetake} className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center cursor-pointer">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Retake Assessment
            </button>
            <Link href="/articles">
              <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center cursor-pointer">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Read Articles
              </button>
            </Link>
            <Link href="/">
              <button className="border border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center cursor-pointer">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Back to Home
              </button>
            </Link>
          </div>
        </div>

        {/* Share Modal */}
        {showShareModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="w-full max-w-md bg-white rounded-lg shadow-xl">
              <div className="flex flex-row items-center justify-between p-6 pb-4">
                <h3 className="text-lg font-semibold">Share ECR-R Assessment</h3>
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
                  className="w-full justify-start border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-lg font-medium transition-colors inline-flex items-center cursor-pointer"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  {copySuccess ? 'Link Copied!' : 'Copy Assessment Link'}
                </button>
                <button
                  onClick={handleEmailShare}
                  className="w-full justify-start border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-lg font-medium transition-colors inline-flex items-center cursor-pointer"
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