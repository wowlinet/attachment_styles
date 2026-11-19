'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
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
  AlertTriangle,
} from 'lucide-react';
import { PremiumReport, QuizResult } from '@/types';

const STORED_PREMIUM_REPORT_KEY = 'attachmentStylePremiumReport';
const STORED_PREMIUM_REPORT_EMAIL_KEY = 'attachmentStylePremiumReportEmail';
const STORED_RESULT_KEY = 'attachmentStyleResult';

interface CompatItem {
  emoji: string;
  style: string;
  category: 'best' | 'growth' | 'challenging';
  detail: string;
  gradient: string;
}

const CATEGORY_LABELS: Record<CompatItem['category'], string> = {
  best: 'Best Match',
  growth: 'Growth Match',
  challenging: 'Challenging Match',
};

const CATEGORY_PERCENT: Record<CompatItem['category'], number> = {
  best: 90,
  growth: 70,
  challenging: 45,
};

const CATEGORY_GRADIENTS: Record<CompatItem['category'], string> = {
  best: 'from-peach-400 to-mint-400',
  growth: 'from-peach-300 to-peach-400',
  challenging: 'from-warm-300 to-warm-400',
};

const CATEGORY_EMOJIS: Record<CompatItem['category'], string> = {
  best: '❤️',
  growth: '🧡',
  challenging: '💔',
};

const STYLE_LABELS: Record<string, string> = {
  secure: 'Secure',
  anxious: 'Anxious',
  avoidant: 'Avoidant',
  fearful: 'Fearful-Avoidant',
};

const STYLE_NICKNAMES: Record<string, string> = {
  secure: 'Trusted Connector',
  anxious: 'Relationship Seeker',
  avoidant: 'Independent Soul',
  fearful: 'Conflicted Heart',
};

const STYLE_EMOJIS: Record<string, string> = {
  secure: '💚',
  anxious: '❤️',
  avoidant: '💙',
  fearful: '💜',
};

function formatReportDate(date: Date) {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function buildCompatItems(report: PremiumReport): CompatItem[] {
  const items: CompatItem[] = [];
  const seen = new Set<string>();

  const push = (label: string, category: CompatItem['category']) => {
    const key = `${category}::${label.toLowerCase()}`;
    if (!label || seen.has(key)) {
      return;
    }
    seen.add(key);
    items.push({
      emoji: CATEGORY_EMOJIS[category],
      style: label,
      category,
      detail:
        category === 'best'
          ? 'Partners in this category tend to bring out your strengths and offer the steadiness you thrive on.'
          : category === 'growth'
            ? 'These connections can stretch you in healthy ways when both partners are committed to mutual growth.'
            : 'These pairings often surface attachment-system activation, but with clear communication, growth is possible.',
      gradient: CATEGORY_GRADIENTS[category],
    });
  };

  report.compatibility_analysis.best_matches.slice(0, 2).forEach((m) => push(m, 'best'));
  report.compatibility_analysis.growth_matches.slice(0, 2).forEach((m) => push(m, 'growth'));
  report.compatibility_analysis.challenging_matches.slice(0, 2).forEach((m) => push(m, 'challenging'));

  return items;
}

function getStyleKey(label: string): string {
  const lower = label.toLowerCase();
  if (lower.includes('secure')) return 'secure';
  if (lower.includes('fearful')) return 'fearful';
  if (lower.includes('anxious') || lower.includes('preoccupied')) return 'anxious';
  if (lower.includes('avoidant') || lower.includes('dismissive')) return 'avoidant';
  return 'anxious';
}

type SavedReport = { report: PremiumReport; quizResult: QuizResult };

export default function ReportView({ purchased }: { purchased?: SavedReport }) {
  const [openCompat, setOpenCompat] = useState<number | null>(null);
  const [report, setReport] = useState<PremiumReport | null>(purchased?.report ?? null);
  const [email, setEmail] = useState<string | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(purchased?.quizResult ?? null);
  const [hydrated, setHydrated] = useState(!!purchased);
  const compatListRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (purchased) {
      return;
    }

    try {
      const storedReport = window.localStorage.getItem(STORED_PREMIUM_REPORT_KEY);
      if (storedReport) {
        setReport(JSON.parse(storedReport) as PremiumReport);
      }
    } catch {
      window.localStorage.removeItem(STORED_PREMIUM_REPORT_KEY);
    }

    const storedEmail = window.localStorage.getItem(STORED_PREMIUM_REPORT_EMAIL_KEY);
    if (storedEmail) {
      setEmail(storedEmail);
    }

    try {
      const storedResult = window.localStorage.getItem(STORED_RESULT_KEY);
      if (storedResult) {
        setQuizResult(JSON.parse(storedResult) as QuizResult);
      }
    } catch {
      window.localStorage.removeItem(STORED_RESULT_KEY);
    }

    setHydrated(true);
  }, [purchased]);

  const reportDate = useMemo(() => formatReportDate(new Date()), []);

  const compatItems = useMemo(() => (report ? buildCompatItems(report) : []), [report]);

  const styleDistribution = useMemo(() => {
    if (!quizResult) {
      return null;
    }
    const total =
      quizResult.scores.secure +
      quizResult.scores.anxious +
      quizResult.scores.avoidant +
      quizResult.scores.fearful;

    if (total <= 0) {
      return null;
    }

    return {
      secure: Math.round((quizResult.scores.secure / total) * 100),
      anxious: Math.round((quizResult.scores.anxious / total) * 100),
      avoidant: Math.round((quizResult.scores.avoidant / total) * 100),
      fearful: Math.round((quizResult.scores.fearful / total) * 100),
    };
  }, [quizResult]);

  useEffect(() => {
    if (!report) {
      return;
    }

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
  }, [report]);

  useEffect(() => {
    if (!report) {
      return;
    }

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
  }, [report, compatItems]);

  const toggleCompat = (index: number) => {
    setOpenCompat((prev) => (prev === index ? null : index));
  };

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-warm-200 border-t-warm-600" />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream px-5 py-20">
        <div className="max-w-md w-full bg-white rounded-3xl border border-warm-200/60 p-10 text-center shadow-sm">
          <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-peach-100 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-peach-400" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-semibold text-warm-900 mb-3">Your report isn&apos;t ready yet</h1>
          <p className="text-sm text-warm-500 leading-relaxed mb-8">
            We couldn&apos;t find a personalized report saved on this device. Take the quiz and unlock your
            AI Relationship Blueprint to view it here.
          </p>
          <Link
            href="/test"
            className="inline-flex items-center justify-center w-full py-3.5 px-6 bg-warm-900 text-white rounded-2xl font-medium text-sm hover:bg-warm-800 transition-colors"
          >
            Take the Quiz
          </Link>
        </div>
      </div>
    );
  }

  const primaryStyleLabel =
    report.core_attachment_analysis.primary_style ||
    STYLE_LABELS[quizResult?.style ?? 'anxious'] ||
    'Anxious-Preoccupied';
  const secondaryStyleLabel =
    report.core_attachment_analysis.secondary_style || 'Dismissive-Avoidant';

  const styleKey = getStyleKey(primaryStyleLabel);
  const heroEmoji = STYLE_EMOJIS[styleKey] ?? '❤️';
  const heroNickname = STYLE_NICKNAMES[styleKey] ?? 'Relationship Seeker';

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
              {report.relationship_blueprint.title || 'Your Relationship Blueprint'}
            </h1>
            <p className="text-base md:text-lg text-warm-500 font-light leading-relaxed mb-12">
              A personalized attachment analysis based on your assessment responses.
            </p>
          </div>

          <div className="report-reveal bg-white rounded-3xl p-8 md:p-12 shadow-[0_4px_40px_-10px_rgba(0,0,0,0.06)] border border-warm-200/60 report-card-hover">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-peach-100 flex items-center justify-center report-float-anim">
              <span className="text-4xl">{heroEmoji}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-semibold text-warm-900 mb-2">
              {primaryStyleLabel}
            </h2>
            <p className="text-peach-400 font-medium text-sm tracking-wide uppercase mb-6">
              {heroNickname}
            </p>
            <p className="text-warm-500 font-light leading-relaxed max-w-md mx-auto mb-8">
              {report.relationship_blueprint.summary}
            </p>
            <div className="border-t border-warm-200/60 pt-6">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-warm-400 mb-3">
                Generated For
              </p>
              <p className="text-sm text-warm-600 font-medium">{email ?? 'Your inbox'}</p>
              <p className="text-xs text-warm-400 mt-1">{reportDate}</p>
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
      {styleDistribution && (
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
              <div className="flex-1 w-full">
                <div className="flex flex-wrap gap-6 mb-8">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-peach-400" />
                    <span className="text-sm text-warm-700">
                      Anxious <span className="font-semibold">{styleDistribution.anxious}%</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-mint-400" />
                    <span className="text-sm text-warm-700">
                      Avoidant <span className="font-semibold">{styleDistribution.avoidant}%</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-warm-300" />
                    <span className="text-sm text-warm-700">
                      Secure <span className="font-semibold">{styleDistribution.secure}%</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-300" />
                    <span className="text-sm text-warm-700">
                      Fearful <span className="font-semibold">{styleDistribution.fearful}%</span>
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-white rounded-2xl p-5 border border-warm-200/60">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-warm-400 mb-1">
                      Primary Style
                    </p>
                    <p className="text-lg font-semibold text-warm-900">{primaryStyleLabel}</p>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-warm-200/60">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-warm-400 mb-1">
                      Secondary Influence
                    </p>
                    <p className="text-lg font-semibold text-warm-900">{secondaryStyleLabel}</p>
                  </div>
                </div>
                <p className="mt-6 text-warm-500 font-light leading-relaxed text-sm md:text-base">
                  {report.core_attachment_analysis.overview}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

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
                {report.communication_style.needs.length === 0 ? (
                  <p className="text-sm text-warm-500">No specific needs were highlighted.</p>
                ) : (
                  report.communication_style.needs.map((item) => (
                    <span
                      key={item}
                      className="block text-sm text-warm-600 bg-peach-50 rounded-xl px-4 py-2.5 border border-peach-100"
                    >
                      {item}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-mint-100 flex items-center justify-center flex-shrink-0">
                  <Compass className="w-5 h-5 text-mint-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-warm-900">Growth Roadmap Highlights</h3>
              </div>
              <div className="space-y-3">
                {report.growth_roadmap.slice(0, 3).map((item) => (
                  <span
                    key={item}
                    className="block text-sm text-warm-600 bg-mint-100/60 rounded-xl px-4 py-2.5 border border-mint-200/60"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center flex-shrink-0">
                  <Gem className="w-5 h-5 text-rose-400" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-warm-900">Core Strengths</h3>
              </div>
              <div className="space-y-3">
                {report.strengths.slice(0, 3).map((item) => (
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

      {/* Key Patterns */}
      <section className="px-5 py-24 md:py-32 bg-cream">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Key Patterns
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Your Recurring Patterns
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              The recurring themes that shape your relationships.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 report-reveal">
            {report.key_patterns.slice(0, 6).map((pattern, idx) => {
              const palette = ['peach', 'mint', 'rose'][idx % 3];
              const bg =
                palette === 'peach'
                  ? 'bg-peach-100'
                  : palette === 'mint'
                    ? 'bg-mint-100'
                    : 'bg-rose-100';
              const accent =
                palette === 'peach'
                  ? 'text-peach-400'
                  : palette === 'mint'
                    ? 'text-mint-500'
                    : 'text-rose-400';
              return (
                <div
                  key={pattern}
                  className="bg-white rounded-3xl p-8 border border-warm-200/60 report-card-hover relative overflow-hidden"
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 ${bg} rounded-full -translate-y-1/2 translate-x-1/2 opacity-40`} />
                  <div className="relative z-10">
                    <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${accent}`}>
                      Pattern {idx + 1}
                    </span>
                    <p className="text-sm text-warm-600 font-light leading-relaxed mt-4">{pattern}</p>
                  </div>
                </div>
              );
            })}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 report-reveal">
            {report.strengths.slice(0, 6).map((strength) => (
              <div
                key={strength}
                className="report-bento-item bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover"
              >
                <p className="text-sm md:text-base text-warm-700 font-light leading-relaxed">
                  {strength}
                </p>
              </div>
            ))}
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
              {report.emotional_triggers.slice(0, 6).map((trigger, idx) => {
                const palette = ['peach', 'rose', 'mint'][idx % 3];
                const bg =
                  palette === 'peach'
                    ? 'bg-peach-100'
                    : palette === 'mint'
                      ? 'bg-mint-100'
                      : 'bg-rose-100';
                const accent =
                  palette === 'peach'
                    ? 'text-peach-400'
                    : palette === 'mint'
                      ? 'text-mint-500'
                      : 'text-rose-400';
                return (
                  <div key={trigger} className="flex items-start gap-5 md:gap-7">
                    <div
                      className={`flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-2xl ${bg} flex items-center justify-center border-2 border-white shadow-sm`}
                    >
                      <span className={`${accent} font-semibold text-lg md:text-xl`}>
                        {idx + 1}
                      </span>
                    </div>
                    <div className="bg-white rounded-2xl p-6 flex-1 border border-warm-200/60 report-card-hover">
                      <p className="text-sm text-warm-600 font-light leading-relaxed">{trigger}</p>
                    </div>
                  </div>
                );
              })}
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
            {report.blind_spots.slice(0, 6).map((spot, idx) => {
              const accent = ['peach', 'mint', 'rose'][idx % 3];
              const accentColor =
                accent === 'peach'
                  ? 'text-peach-400 bg-peach-100 border-peach-200/50'
                  : accent === 'mint'
                    ? 'text-mint-500 bg-mint-100 border-mint-200/50'
                    : 'text-rose-400 bg-rose-100 border-rose-200/50';

              return (
                <div key={spot} className="report-blind-card group relative rounded-3xl overflow-hidden">
                  <div className="bg-white/70 backdrop-blur-md rounded-3xl p-8 border border-warm-200/60 h-full relative z-10">
                    <div className="flex items-center gap-2 mb-5">
                      <span
                        className={`w-6 h-6 rounded-full ${accentColor.split(' ')[1]} flex items-center justify-center`}
                      >
                        <span className={`${accentColor.split(' ')[0]} text-xs font-bold`}>
                          {idx + 1}
                        </span>
                      </span>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-peach-400">
                        Blind Spot
                      </span>
                    </div>
                    <p className="text-warm-800 font-medium leading-relaxed mb-5">{spot}</p>
                    <div className="flex items-center gap-2 text-peach-400">
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                        strokeWidth={1.5}
                      />
                      <span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Reflect
                      </span>
                    </div>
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

      {/* Protest Behaviors */}
      {report.protest_behaviors.length > 0 && (
        <section className="px-5 py-24 md:py-32 bg-cream">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 report-reveal">
              <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
                Activation Behaviors
              </span>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
                Protest Behaviors To Watch
              </h2>
              <p className="mt-3 text-warm-500 font-light">
                Reactions that may surface when your attachment system feels threatened.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 md:gap-6 report-reveal">
              {report.protest_behaviors.map((behavior) => (
                <div
                  key={behavior}
                  className="bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover"
                >
                  <p className="text-sm md:text-base text-warm-700 font-light leading-relaxed">
                    {behavior}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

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
            <p className="mt-3 text-warm-500 font-light">
              {report.compatibility_analysis.summary}
            </p>
          </div>

          <div className="space-y-4 report-reveal" ref={compatListRef}>
            {compatItems.map((item, index) => (
              <div
                key={`${item.category}-${item.style}`}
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
                    <div>
                      <span className="font-semibold text-warm-900">{item.style}</span>
                      <span className="ml-2 text-[10px] font-bold tracking-[0.2em] uppercase text-warm-400">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-peach-400 text-lg">
                      {CATEGORY_PERCENT[item.category]}%
                    </span>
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
                    style={{ '--fill-width': `${CATEGORY_PERCENT[item.category]}%` } as React.CSSProperties}
                  />
                </div>
                <div className={`report-detail-panel ${openCompat === index ? 'open' : ''}`}>
                  <p className="text-sm text-warm-500 font-light leading-relaxed mt-4 pt-4 border-t border-warm-200/60">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Red Flags */}
      {report.relationship_red_flags.length > 0 && (
        <section className="report-mint-section px-5 py-24 md:py-32">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 report-reveal">
              <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-rose-400 mb-3">
                Red Flags
              </span>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
                Relationship Red Flags
              </h2>
              <p className="mt-3 text-warm-500 font-light">
                Dynamics that may not serve your long-term well-being.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 report-reveal">
              {report.relationship_red_flags.map((flag) => (
                <div
                  key={flag}
                  className="bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-5 h-5 text-rose-400" strokeWidth={1.5} />
                  </div>
                  <p className="text-sm md:text-base text-warm-700 font-light leading-relaxed">
                    {flag}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ideal Partner */}
      {report.compatibility_analysis.best_matches.length > 0 && (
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
              {[HeartHandshake, Clock, HandHeart, Sprout].map((Icon, idx) => {
                const match = report.compatibility_analysis.best_matches[idx];
                if (!match) return null;
                const palette = ['mint', 'peach', 'rose', 'mint'][idx % 4];
                const bg =
                  palette === 'mint'
                    ? 'bg-mint-100'
                    : palette === 'peach'
                      ? 'bg-peach-100'
                      : 'bg-rose-100';
                const iconColor =
                  palette === 'mint'
                    ? 'text-mint-500'
                    : palette === 'peach'
                      ? 'text-peach-400'
                      : 'text-rose-400';
                return (
                  <div
                    key={match}
                    className="bg-white rounded-3xl p-6 md:p-8 border border-warm-200/60 report-card-hover text-center"
                  >
                    <div
                      className={`w-16 h-16 mx-auto mb-4 rounded-full ${bg} flex items-center justify-center`}
                    >
                      <Icon className={`w-7 h-7 ${iconColor}`} strokeWidth={1.5} />
                    </div>
                    <p className="text-xs md:text-sm text-warm-700 font-medium leading-relaxed">
                      {match}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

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
            <p className="mt-3 text-warm-500 font-light">{report.communication_style.description}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 report-reveal">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-warm-200/60 report-card-hover">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-mint-100 flex items-center justify-center">
                  <Sun className="w-5 h-5 text-mint-500" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-warm-900">What You Need</h3>
              </div>
              <div className="space-y-3">
                {report.communication_style.needs.map((tag) => (
                  <div key={tag} className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-mint-400 flex-shrink-0" />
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
                <h3 className="font-semibold text-warm-900">Where You Stretch</h3>
              </div>
              <div className="space-y-3">
                {report.communication_style.challenges.map((tag) => (
                  <div key={tag} className="flex items-start gap-3">
                    <span className="w-2 h-2 mt-2 rounded-full bg-peach-400 flex-shrink-0" />
                    <span className="text-warm-700 text-sm">{tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growth Roadmap */}
      <section className="report-warm-section px-5 py-24 md:py-32">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Roadmap
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Your Growth Roadmap
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              A structured path toward secure attachment.
            </p>
          </div>

          <div className="report-reveal space-y-4">
            {report.growth_roadmap.map((step, index, arr) => {
              const palette = ['peach', 'mint', 'peach', 'mint', 'rose'][index % 5];
              const dotBg =
                palette === 'peach'
                  ? 'bg-peach-400'
                  : palette === 'mint'
                    ? 'bg-mint-400'
                    : 'bg-rose-400';
              const accent =
                palette === 'peach'
                  ? 'text-peach-400'
                  : palette === 'mint'
                    ? 'text-mint-500'
                    : 'text-rose-400';
              return (
                <div key={step} className="flex gap-4 md:gap-6">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-9 h-9 md:w-10 md:h-10 rounded-full ${dotBg} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}
                    >
                      {index + 1}
                    </div>
                    {index < arr.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-peach-400 to-mint-400 my-2" />
                    )}
                  </div>
                  <div className="bg-white rounded-2xl p-5 md:p-6 border border-warm-200/60 flex-1 report-card-hover">
                    <span
                      className={`text-[10px] font-bold tracking-[0.2em] uppercase ${accent} block mb-2`}
                    >
                      Step {index + 1}
                    </span>
                    <p className="text-sm md:text-base text-warm-700 font-light leading-relaxed">
                      {step}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Secure Attachment Plan */}
      <section className="px-5 py-24 md:py-32 bg-cream">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Action Plan
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900">
              Secure Attachment Plan
            </h2>
            <p className="mt-3 text-warm-500 font-light">
              Your go-to actions for building secure connection.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 border border-warm-200/60 shadow-[0_4px_40px_-10px_rgba(0,0,0,0.04)] report-reveal space-y-8">
            {report.secure_attachment_plan.map((action, idx) => {
              const palette = ['peach', 'mint', 'rose'][idx % 3];
              const dotBg =
                palette === 'peach'
                  ? 'bg-peach-100'
                  : palette === 'mint'
                    ? 'bg-mint-100'
                    : 'bg-rose-100';
              const dotText =
                palette === 'peach'
                  ? 'text-peach-400'
                  : palette === 'mint'
                    ? 'text-mint-500'
                    : 'text-rose-400';
              const cardBg =
                palette === 'peach'
                  ? 'bg-peach-50 border-peach-100'
                  : palette === 'mint'
                    ? 'bg-mint-100/50 border-mint-200/60'
                    : 'bg-rose-50 border-rose-100';
              return (
                <div key={action}>
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className={`w-8 h-8 rounded-full ${dotBg} flex items-center justify-center flex-shrink-0`}
                    >
                      <span className={`${dotText} font-semibold text-xs`}>{idx + 1}</span>
                    </div>
                    <h3 className="font-semibold text-warm-900">Action {idx + 1}</h3>
                  </div>
                  <div className="report-action-step ml-1">
                    <div className={`rounded-2xl p-5 border ${cardBg}`}>
                      <p className="text-warm-700 text-sm leading-relaxed">{action}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Reflection */}
      <section className="report-warm-section px-5 py-24 md:py-32">
        <div className="max-w-3xl mx-auto">
          <div className="text-center report-reveal">
            <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-peach-400 mb-3">
              Reflection
            </span>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-warm-900 mb-8">
              A Note To Carry With You
            </h2>
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-warm-200/60 shadow-[0_4px_40px_-10px_rgba(0,0,0,0.04)]">
              <p className="text-base md:text-lg text-warm-600 font-light leading-relaxed">
                {report.final_reflection}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 md:py-32 bg-cream">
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
                className="block w-full py-3.5 px-6 bg-warm-900 text-white rounded-2xl font-medium text-sm hover:bg-warm-800 transition-colors"
              >
                Invite Your Partner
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
                className="block w-full py-3.5 px-6 bg-warm-900 text-white rounded-2xl font-medium text-sm hover:bg-warm-800 transition-colors"
              >
                Explore Resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
