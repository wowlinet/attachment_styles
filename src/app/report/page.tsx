'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Heart,
  Compass,
  Gem,
  EyeOff,
  ArrowRight,
  ChevronDown,
  Lightbulb,
  Sun,
  CloudLightning,
  HeartHandshake,
  Clock,
  HandHeart,
  Sprout,
} from 'lucide-react';

const USER_EMAIL = 'john@example.com';
const REPORT_DATE = 'June 2026';

const compatItems = [
  {
    emoji: '❤️',
    style: 'Secure',
    percent: 92,
    gradient: 'from-peach-400 to-mint-400',
    detail:
      'Secure partners provide the consistency and emotional availability you need. Their calm presence helps regulate your attachment system and builds trust over time.',
  },
  {
    emoji: '💛',
    style: 'Anxious',
    percent: 74,
    gradient: 'from-peach-300 to-peach-400',
    detail:
      'Two anxious partners can create intense emotional connection, but may also amplify each other\'s insecurities. Healthy boundaries and self-soothing are key.',
  },
  {
    emoji: '🧡',
    style: 'Fearful',
    percent: 61,
    gradient: 'from-warm-300 to-peach-400',
    detail:
      'The push-pull dynamic with a fearful partner can be challenging. Understanding each other\'s triggers and communicating openly about needs is essential.',
  },
  {
    emoji: '💔',
    style: 'Avoidant',
    percent: 45,
    gradient: 'from-warm-300 to-warm-400',
    detail:
      'The anxious-avoidant trap is common — your need for closeness meets their need for space. Growth is possible with mutual understanding and patience.',
  },
];

export default function ReportLandingPage() {
  const [openCompat, setOpenCompat] = useState<number | null>(null);
  const [toast, setToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: '',
  });
  const compatListRef = useRef<HTMLDivElement>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, i * 80);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.report-reveal').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fills = entry.target.querySelectorAll('.report-compat-fill');
            fills.forEach((fill, i) => {
              setTimeout(() => fill.classList.add('animated'), i * 150);
            });
            barObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (compatListRef.current) {
      barObserver.observe(compatListRef.current);
    }

    return () => barObserver.disconnect();
  }, []);

  const showToast = (message: string) => {
    setToast({ show: true, message });
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 2500);
  };

  const toggleCompat = (index: number) => {
    setOpenCompat((prev) => (prev === index ? null : index));
  };

  return (
    <div className="bg-cream">
      {/* Hero Section */}
      <section className="report-hero-gradient min-h-screen flex items-center justify-center px-5 py-20 relative overflow-hidden">
        <div className="absolute top-20 -left-32 w-96 h-96 bg-mint-200 rounded-full opacity-20 blur-[80px]" />
        <div className="absolute bottom-20 -right-32 w-80 h-80 bg-peach-200 rounded-full opacity-20 blur-[80px]" />

        <div className="max-w-2xl w-full text-center relative z-10">
          <div className="report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-warm-500 mb-6">
              Personalized Relationship Report
            </span>
            <h1 className="text-4xl md:text-6xl font-medium tracking-tight text-warm-900 mb-4">
              Your Relationship
              <br />
              Blueprint
            </h1>
            <p className="text-base md:text-lg text-warm-500 font-light leading-relaxed mb-12">
              A personalized attachment analysis
              <br className="hidden md:block" /> based on your assessment responses.
            </p>
          </div>

          <div className="report-reveal bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_40px_-10px_rgba(0,0,0,0.06)] border border-warm-200/60 report-card-hover">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-peach-100 flex items-center justify-center report-float-anim">
              <span className="text-4xl">❤️</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold text-warm-900 mb-2">
              Anxious-Preoccupied
            </h2>
            <p className="text-peach-400 font-medium text-sm tracking-wide uppercase mb-6">
              Relationship Seeker
            </p>
            <p className="text-warm-500 font-light leading-relaxed max-w-md mx-auto mb-8">
              You crave emotional closeness,
              <br />
              value deep connection,
              <br />
              and invest heavily in your relationships.
            </p>
            <div className="border-t border-warm-200/60 pt-6">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-warm-400 mb-3">
                Generated For
              </p>
              <p className="text-sm text-warm-600 font-medium">{USER_EMAIL}</p>
              <p className="text-xs text-warm-400 mt-1">{REPORT_DATE}</p>
            </div>
          </div>

          <div className="mt-10 report-reveal">
            <div className="inline-flex items-center gap-2 text-warm-400 text-xs">
              <ChevronDown className="w-4 h-4 animate-bounce" />
              <span>Scroll to explore your report</span>
            </div>
          </div>
        </div>
      </section>

      {/* Attachment Profile */}
      <section className="px-5 py-24 md:py-32 bg-cream">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Attachment Profile
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Your Attachment Composition
            </h2>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20 report-reveal">
            <div className="flex-shrink-0 relative">
              <div className="report-donut-chart" />
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="text-center">
                  <p className="text-2xl font-semibold text-warm-900">50%</p>
                  <p className="text-xs text-warm-400">Anxious</p>
                </div>
              </div>
            </div>

            <div className="flex-1 w-full">
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-peach-400" />
                  <span className="text-sm text-warm-700">
                    Anxious <span className="font-semibold">50%</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-mint-400" />
                  <span className="text-sm text-warm-700">
                    Avoidant <span className="font-semibold">42%</span>
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-warm-300" />
                  <span className="text-sm text-warm-700">
                    Secure <span className="font-semibold">8%</span>
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-5 border border-warm-200/60">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-warm-400 mb-1">
                    Primary Style
                  </p>
                  <p className="text-lg font-semibold text-warm-900">Anxious-Preoccupied</p>
                </div>
                <div className="bg-white rounded-2xl p-5 border border-warm-200/60">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-warm-400 mb-1">
                    Secondary Influence
                  </p>
                  <p className="text-lg font-semibold text-warm-900">Dismissive-Avoidant</p>
                </div>
              </div>
              <p className="mt-6 text-warm-500 font-light leading-relaxed text-sm md:text-base">
                You show a strong desire for connection combined with occasional fears of
                rejection and abandonment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Relationship Blueprint */}
      <section className="report-warm-section px-5 py-24 md:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Relationship Blueprint
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              What Shapes Your Connections
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 report-reveal">
            <div className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-peach-100 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-peach-400" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-warm-900">Emotional Needs</h3>
              </div>
              <div className="space-y-3">
                {['Consistency', 'Reassurance', 'Closeness', 'Open Communication'].map(
                  (item) => (
                    <span
                      key={item}
                      className="block text-sm text-warm-600 bg-peach-50 rounded-xl px-4 py-2.5 border border-peach-100"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-mint-100 flex items-center justify-center flex-shrink-0">
                  <Compass className="w-5 h-5 text-mint-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-warm-900">Relationship Goals</h3>
              </div>
              <div className="space-y-3">
                {['Long-Term Commitment', 'Emotional Safety', 'Mutual Growth'].map(
                  (item) => (
                    <span
                      key={item}
                      className="block text-sm text-warm-600 bg-mint-100/60 rounded-xl px-4 py-2.5 border border-mint-200/60"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <Gem className="w-5 h-5 text-rose-400" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-warm-900">Core Values</h3>
              </div>
              <div className="space-y-3">
                {['Trust', 'Loyalty', 'Intimacy'].map((item) => (
                  <span
                    key={item}
                    className="block text-sm text-warm-600 bg-rose-50 rounded-xl px-4 py-2.5 border border-rose-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Key Patterns */}
      <section className="px-5 py-24 md:py-32 bg-cream">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Key Patterns
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Three Key Patterns
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              The recurring themes that shape your relationships.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 report-reveal">
            <div className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-peach-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-40" />
              <div className="relative z-10">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-peach-400">
                  Pattern 1
                </span>
                <h3 className="text-xl font-semibold text-warm-900 mt-2 mb-4">
                  Seeking Reassurance
                </h3>
                <p className="text-sm text-warm-500 font-light leading-relaxed">
                  Changes in communication can sometimes create uncertainty. You naturally look
                  for confirmation that the relationship is secure.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-mint-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-40" />
              <div className="relative z-10">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-mint-500">
                  Pattern 2
                </span>
                <h3 className="text-xl font-semibold text-warm-900 mt-2 mb-4">
                  Rapid Emotional Investment
                </h3>
                <p className="text-sm text-warm-500 font-light leading-relaxed">
                  You tend to form emotional bonds quickly and value closeness early in
                  relationships.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-100 rounded-full -translate-y-1/2 translate-x-1/2 opacity-40" />
              <div className="relative z-10">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-rose-400">
                  Pattern 3
                </span>
                <h3 className="text-xl font-semibold text-warm-900 mt-2 mb-4">
                  Sensitivity To Distance
                </h3>
                <p className="text-sm text-warm-500 font-light leading-relaxed">
                  Periods of emotional distance can feel more significant to you than they may
                  actually be.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relationship Strengths */}
      <section className="report-mint-section px-5 py-24 md:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-mint-500 mb-3">
              Strengths
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Your Relationship Strengths
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 report-reveal">
            <div className="report-bento-item bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover col-span-2 md:col-span-2">
              <h3 className="text-lg font-semibold text-warm-900 mb-2">Emotional Awareness</h3>
              <p className="text-sm text-warm-500 font-light leading-relaxed">
                You notice emotional shifts quickly — a gift that helps you respond with care and
                empathy.
              </p>
            </div>

            <div className="report-bento-item bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover">
              <h3 className="text-lg font-semibold text-warm-900 mb-2">Loyalty</h3>
              <p className="text-sm text-warm-500 font-light leading-relaxed">
                You stay committed through challenges.
              </p>
            </div>

            <div className="report-bento-item bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover">
              <h3 className="text-lg font-semibold text-warm-900 mb-2">Growth Mindset</h3>
              <p className="text-sm text-warm-500 font-light leading-relaxed">
                You actively seek self-improvement.
              </p>
            </div>

            <div className="report-bento-item bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover col-span-2 md:col-span-2">
              <h3 className="text-lg font-semibold text-warm-900 mb-2">Communication</h3>
              <p className="text-sm text-warm-500 font-light leading-relaxed">
                You value open emotional conversations — creating space for honesty and deeper
                understanding.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Triggers */}
      <section className="report-warm-section px-5 py-24 md:py-32">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Triggers
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Emotional Triggers
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              What tends to activate your attachment system.
            </p>
          </div>

          <div className="relative report-reveal">
            <div className="absolute left-6 md:left-8 top-4 bottom-4 w-px bg-gradient-to-b from-peach-400 via-mint-400 to-peach-300 z-0" />

            <div className="space-y-6 relative z-10">
              {[
                {
                  num: '1',
                  color: 'bg-peach-100',
                  textColor: 'text-peach-400',
                  title: 'Delayed Replies',
                  text: 'Long response times may create uncertainty.',
                },
                {
                  num: '2',
                  color: 'bg-rose-100',
                  textColor: 'text-rose-400',
                  title: 'Cancelled Plans',
                  text: 'Unexpected changes can feel personal.',
                },
                {
                  num: '3',
                  color: 'bg-mint-100',
                  textColor: 'text-mint-500',
                  title: 'Emotional Distance',
                  text: 'Reduced affection may trigger concern.',
                },
                {
                  num: '4',
                  color: 'bg-peach-100',
                  textColor: 'text-peach-400',
                  title: 'Mixed Signals',
                  text: 'Inconsistent communication can increase anxiety.',
                },
              ].map((trigger) => (
                <div key={trigger.title} className="flex items-start gap-5 md:gap-7">
                  <div
                    className={`flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-2xl ${trigger.color} flex items-center justify-center border-2 border-white shadow-sm`}
                  >
                    <span className={`${trigger.textColor} font-semibold text-lg md:text-xl`}>
                      {trigger.num}
                    </span>
                  </div>
                  <div className="bg-white rounded-2xl p-6 flex-1 border border-warm-200/60 report-card-hover">
                    <h3 className="font-semibold text-warm-900 mb-1">{trigger.title}</h3>
                    <p className="text-sm text-warm-500 font-light">{trigger.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hidden Blind Spots */}
      <section className="report-blind-section px-5 py-24 md:py-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-peach-200 rounded-full opacity-15 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-100 rounded-full opacity-15 blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-mint-100 rounded-full opacity-10 blur-[120px]" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-16 report-reveal">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-peach-100 mb-5">
              <EyeOff className="w-6 h-6 text-peach-400" strokeWidth={1.5} />
            </div>
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Blind Spots
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Hidden Blind Spots
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              Patterns you may not notice — but they affect your relationships.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 report-reveal">
            {[
              {
                num: '1',
                accent: 'peach',
                text: 'You may interpret space as rejection.',
                echo: 'space ≠ rejection',
              },
              {
                num: '2',
                accent: 'mint',
                text: 'You may underestimate your own emotional resilience.',
                echo: 'you are stronger',
              },
              {
                num: '3',
                accent: 'rose',
                text: 'You sometimes seek reassurance before fully evaluating the situation.',
                echo: 'pause & reflect',
              },
            ].map((spot) => {
              const accentColor =
                spot.accent === 'peach'
                  ? 'text-peach-400 bg-peach-100 border-peach-200/50'
                  : spot.accent === 'mint'
                    ? 'text-mint-500 bg-mint-100 border-mint-200/50'
                    : 'text-rose-400 bg-rose-100 border-rose-200/50';
              const echoColor =
                spot.accent === 'peach'
                  ? 'bg-peach-50/50'
                  : spot.accent === 'mint'
                    ? 'bg-mint-50/50'
                    : 'bg-rose-50/50';

              return (
                <div key={spot.num} className="report-blind-card group relative rounded-3xl overflow-hidden">
                  <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-warm-200/60 h-full relative z-10">
                    <div className="flex items-center gap-2 mb-5">
                      <span
                        className={`w-6 h-6 rounded-full ${accentColor.split(' ')[1]} flex items-center justify-center`}
                      >
                        <span className={`${accentColor.split(' ')[0]} text-xs font-bold`}>
                          {spot.num}
                        </span>
                      </span>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-peach-400">
                        Blind Spot
                      </span>
                    </div>
                    <p className="text-warm-800 font-medium leading-relaxed mb-5">{spot.text}</p>
                    <div className="flex items-center gap-2 text-peach-400">
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                      <span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Learn more
                      </span>
                    </div>
                  </div>
                  <div
                    className={`report-blurred-echo absolute inset-0 ${echoColor} backdrop-blur-sm rounded-3xl flex items-center justify-center z-0 transition-opacity duration-300`}
                  >
                    <p className="text-warm-300 text-lg font-light select-none blur-[2px]">
                      {spot.echo}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 report-reveal">
            <div className="bg-white/60 backdrop-blur-md rounded-2xl px-6 py-5 border border-warm-200/40 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-peach-100 flex-shrink-0 flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-peach-400" strokeWidth={1.5} />
              </div>
              <p className="text-sm text-warm-600 font-light leading-relaxed">
                Recognizing blind spots is the first step toward growth. These patterns don&apos;t
                define you — they&apos;re entry points for deeper self-awareness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compatibility Analysis */}
      <section className="px-5 py-24 md:py-32 bg-cream">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Compatibility
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Compatibility Analysis
            </h2>
            <p className="mt-3 text-warm-500 font-light">How your style interacts with others.</p>
          </div>

          <div className="space-y-4 report-reveal" ref={compatListRef}>
            {compatItems.map((item, index) => (
              <div
                key={item.style}
                className="bg-white rounded-2xl p-6 border border-warm-200/60 report-card-hover cursor-pointer"
                onClick={() => toggleCompat(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggleCompat(index);
                  }
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="font-semibold text-warm-900">{item.style}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-peach-400 text-lg">{item.percent}%</span>
                    <ChevronDown
                      className={`w-4 h-4 text-warm-400 transition-transform ${
                        openCompat === index ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </div>
                <div className="report-compat-bar">
                  <div
                    className={`report-compat-fill bg-gradient-to-r ${item.gradient}`}
                    style={{ '--fill-width': `${item.percent}%` } as React.CSSProperties}
                  />
                </div>
                <div
                  className={`report-detail-panel ${openCompat === index ? 'open' : ''}`}
                >
                  <p className="text-sm text-warm-500 font-light leading-relaxed mt-4 pt-4 border-t border-warm-200/60">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ideal Partner */}
      <section className="report-mint-section px-5 py-24 md:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-mint-500 mb-3">
              Ideal Partner
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Your Ideal Partner
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              The qualities that help you thrive in love.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 report-reveal">
            {[
              {
                icon: HeartHandshake,
                color: 'bg-mint-100',
                iconColor: 'text-mint-500',
                title: 'Emotionally Available',
                text: 'Open with emotions and comfortable with intimacy.',
              },
              {
                icon: Clock,
                color: 'bg-peach-100',
                iconColor: 'text-peach-400',
                title: 'Consistent',
                text: 'Reliable communication patterns.',
              },
              {
                icon: HandHeart,
                color: 'bg-rose-100',
                iconColor: 'text-rose-400',
                title: 'Patient',
                text: 'Able to provide reassurance.',
              },
              {
                icon: Sprout,
                color: 'bg-mint-100',
                iconColor: 'text-mint-500',
                title: 'Supportive',
                text: 'Encourages healthy growth.',
              },
            ].map((trait) => (
              <div
                key={trait.title}
                className="bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover text-center"
              >
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-full ${trait.color} flex items-center justify-center`}
                >
                  <trait.icon className={`w-7 h-7 ${trait.iconColor}`} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-warm-900 mb-2 text-sm md:text-base">
                  {trait.title}
                </h3>
                <p className="text-xs md:text-sm text-warm-500 font-light leading-relaxed">
                  {trait.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Communication Style */}
      <section className="px-5 py-24 md:py-32 bg-cream">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Communication
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Communication Style
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 report-reveal">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-warm-200/60 report-card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-mint-100 flex items-center justify-center">
                  <Sun className="w-5 h-5 text-mint-500" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-warm-900">When Feeling Secure</h3>
              </div>
              <div className="space-y-3">
                {['Open', 'Warm', 'Affectionate', 'Supportive'].map((tag) => (
                  <div key={tag} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-mint-400" />
                    <span className="text-warm-700 text-sm">{tag}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-10 border border-warm-200/60 report-card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-peach-100 flex items-center justify-center">
                  <CloudLightning className="w-5 h-5 text-peach-400" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-warm-900">When Feeling Stressed</h3>
              </div>
              <div className="space-y-3">
                {['Seek Reassurance', 'Need Clarification', 'Fear Disconnection'].map((tag) => (
                  <div key={tag} className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-peach-400" />
                    <span className="text-warm-700 text-sm">{tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 30-Day Growth Roadmap */}
      <section className="report-warm-section px-5 py-24 md:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Roadmap
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              30-Day Growth Roadmap
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              A structured path toward secure attachment.
            </p>
          </div>

          <div className="hidden md:block report-reveal">
            <div className="report-roadmap-line relative">
              <div className="grid grid-cols-4 gap-6 relative z-10">
                {[
                  {
                    num: '1',
                    color: 'bg-peach-400',
                    shadow: 'shadow-peach-200',
                    textColor: 'text-peach-400',
                    week: 'Week 1',
                    title: 'Identify Emotional Triggers',
                    desc: 'Map your activation patterns and recognize early signs of attachment anxiety.',
                  },
                  {
                    num: '2',
                    color: 'bg-mint-400',
                    shadow: 'shadow-mint-200',
                    textColor: 'text-mint-500',
                    week: 'Week 2',
                    title: 'Practice Self-Soothing',
                    desc: 'Learn techniques to regulate your nervous system before seeking external reassurance.',
                  },
                  {
                    num: '3',
                    color: 'bg-peach-300',
                    shadow: 'shadow-peach-100',
                    textColor: 'text-peach-300',
                    week: 'Week 3',
                    title: 'Challenge Assumptions',
                    desc: 'Question your interpretations and practice giving the benefit of the doubt.',
                  },
                  {
                    num: '4',
                    color: 'bg-mint-500',
                    shadow: 'shadow-mint-200',
                    textColor: 'text-mint-500',
                    week: 'Week 4',
                    title: 'Build Secure Habits',
                    desc: 'Establish routines that reinforce emotional safety and trust in yourself.',
                  },
                ].map((step) => (
                  <div key={step.week} className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full ${step.color} flex items-center justify-center text-white font-semibold text-sm shadow-lg ${step.shadow} mb-4 relative z-10`}
                    >
                      {step.num}
                    </div>
                    <div className="bg-white rounded-2xl p-6 border border-warm-200/60 text-center report-card-hover w-full">
                      <span
                        className={`text-[10px] font-bold tracking-[0.2em] uppercase ${step.textColor} mb-2 block`}
                      >
                        {step.week}
                      </span>
                      <h3 className="font-semibold text-warm-900 mb-2 text-sm">{step.title}</h3>
                      <p className="text-xs text-warm-500 font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:hidden report-reveal space-y-4">
            {[
              {
                num: '1',
                color: 'bg-peach-400',
                textColor: 'text-peach-400',
                week: 'Week 1',
                title: 'Identify Emotional Triggers',
              },
              {
                num: '2',
                color: 'bg-mint-400',
                textColor: 'text-mint-500',
                week: 'Week 2',
                title: 'Practice Self-Soothing',
              },
              {
                num: '3',
                color: 'bg-peach-300',
                textColor: 'text-peach-300',
                week: 'Week 3',
                title: 'Challenge Assumptions',
              },
              {
                num: '4',
                color: 'bg-mint-500',
                textColor: 'text-mint-500',
                week: 'Week 4',
                title: 'Build Secure Habits',
              },
            ].map((step, index, arr) => (
              <div key={step.week} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full ${step.color} flex items-center justify-center text-white font-semibold text-xs flex-shrink-0`}
                  >
                    {step.num}
                  </div>
                  {index < arr.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-peach-400 to-mint-400 my-2" />
                  )}
                </div>
                <div className="bg-white rounded-2xl p-5 border border-warm-200/60 flex-1">
                  <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${step.textColor}`}>
                    {step.week}
                  </span>
                  <h3 className="font-semibold text-warm-900 text-sm mt-1">{step.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personalized Action Plan */}
      <section className="px-5 py-24 md:py-32 bg-cream">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Action Plan
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Personalized Action Plan
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              Your go-to guide when emotions run high.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 border border-warm-200/60 shadow-[0_4px_40px_-10px_rgba(0,0,0,0.04)] report-reveal">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-peach-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-peach-400 font-semibold text-xs">1</span>
                </div>
                <h3 className="font-semibold text-warm-900">Before Seeking Reassurance</h3>
              </div>
              <div className="report-action-step ml-1">
                <div className="bg-peach-50 rounded-2xl p-5 border border-peach-100">
                  <p className="text-warm-700 font-medium text-sm">Pause for 10 minutes.</p>
                  <p className="text-warm-500 font-light text-sm mt-1">
                    Breathe. Let the initial wave of emotion settle before acting.
                  </p>
                </div>
              </div>
            </div>

            <div className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-mint-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-mint-500 font-semibold text-xs">2</span>
                </div>
                <h3 className="font-semibold text-warm-900">Ask Yourself</h3>
              </div>
              <div className="report-action-step ml-1">
                <div className="bg-mint-100/50 rounded-2xl p-5 border border-mint-200/60">
                  <p className="text-warm-700 font-medium text-sm">
                    What evidence supports this concern?
                  </p>
                  <p className="text-warm-500 font-light text-sm mt-2">
                    Could there be another explanation?
                  </p>
                  <p className="text-warm-400 font-light text-xs mt-3 italic">
                    Challenge the story your attachment system is telling you.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <span className="text-rose-400 font-semibold text-xs">3</span>
                </div>
                <h3 className="font-semibold text-warm-900">Practice</h3>
              </div>
              <div className="report-action-step ml-1">
                <div className="bg-rose-50 rounded-2xl p-5 border border-rose-100">
                  <p className="text-warm-700 font-medium text-sm">
                    Replace assumptions with direct communication.
                  </p>
                  <p className="text-warm-500 font-light text-sm mt-2">
                    Express your feelings with &quot;I&quot; statements instead of making accusations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="report-warm-section px-5 py-24 md:py-32">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Next Steps
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Continue Your Growth Journey
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 report-reveal">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-warm-200/60 report-card-hover text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-peach-400 to-rose-300" />
              <span className="text-4xl mb-4 block">💕</span>
              <h3 className="text-xl font-semibold text-warm-900 mb-3">
                Compare With Your Partner
              </h3>
              <p className="text-sm text-warm-500 font-light leading-relaxed mb-6">
                Discover how your attachment styles interact and find your unique dynamic.
              </p>
              <Link
                href="/test"
                onClick={() => showToast('Generating compatibility report...')}
                className="block w-full py-3.5 px-6 bg-warm-900 text-white rounded-2xl font-medium text-sm hover:bg-warm-800 transition-colors"
              >
                Generate Compatibility Report
              </Link>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-10 border border-warm-200/60 report-card-hover text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-mint-400 to-mint-500" />
              <span className="text-4xl mb-4 block">📘</span>
              <h3 className="text-xl font-semibold text-warm-900 mb-3">
                Attachment Learning Center
              </h3>
              <p className="text-sm text-warm-500 font-light leading-relaxed mb-6">
                Recommended articles and exercises to deepen your understanding.
              </p>
              <Link
                href="/articles"
                onClick={() => showToast('Opening learning center...')}
                className="block w-full py-3.5 px-6 bg-warm-900 text-white rounded-2xl font-medium text-sm hover:bg-warm-800 transition-colors"
              >
                Explore Resources
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Toast */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 bg-warm-900 text-white px-6 py-3.5 rounded-2xl text-sm font-medium shadow-lg z-50 transition-all duration-300 pointer-events-none ${
          toast.show
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
