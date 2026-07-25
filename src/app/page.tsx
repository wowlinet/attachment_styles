import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  CloudLightning,
  Compass,
  Gem,
  Heart,
  HeartHandshake,
  Lightbulb,
  Sprout,
  Sun
} from 'lucide-react';
import PayPalAcceptanceMark from '@/components/PayPalAcceptanceMark';

const attachmentStyles = [
  {
    name: 'Secure Attachment',
    eyebrow: 'Steady & connected',
    description:
      'Comfortable with closeness and independence, with an ability to communicate needs and build trust.',
    icon: HeartHandshake,
    iconClass: 'bg-mint-100 text-mint-500',
    accentClass: 'bg-mint-400'
  },
  {
    name: 'Anxious-Preoccupied',
    eyebrow: 'Close & reassurance-seeking',
    description:
      'Deeply values connection, while sometimes worrying about rejection, distance, or being left behind.',
    icon: CloudLightning,
    iconClass: 'bg-peach-100 text-peach-500',
    accentClass: 'bg-peach-400'
  },
  {
    name: 'Dismissive-Avoidant',
    eyebrow: 'Independent & self-reliant',
    description:
      'Protects autonomy and may create emotional distance when closeness begins to feel overwhelming.',
    icon: Compass,
    iconClass: 'bg-[#EDF3F6] text-[#6D8792]',
    accentClass: 'bg-[#9AB2BC]'
  },
  {
    name: 'Fearful-Avoidant',
    eyebrow: 'Longing & self-protective',
    description:
      'Desires meaningful closeness while also feeling cautious about vulnerability, trust, or past hurt.',
    icon: Heart,
    iconClass: 'bg-rose-100 text-rose-400',
    accentClass: 'bg-rose-300'
  }
];

const benefits = [
  {
    title: 'See your patterns clearly',
    description:
      'Notice the emotional habits that shape how you reach for closeness, respond to distance, and handle conflict.',
    icon: Lightbulb,
    className: 'md:col-span-2 bg-white'
  },
  {
    title: 'Build healthier connection',
    description:
      'Turn insight into gentler communication, clearer boundaries, and more secure relationship choices.',
    icon: HeartHandshake,
    className: 'bg-mint-100/70'
  },
  {
    title: 'Grow without judgment',
    description:
      'Your style is a learned pattern, not a label. Understanding it creates room for compassion and change.',
    icon: Sprout,
    className: 'bg-peach-100/70'
  },
  {
    title: 'Get a personal starting point',
    description:
      'Receive a clear breakdown of all four styles, plus practical reflections tailored to your responses.',
    icon: Gem,
    className: 'md:col-span-2 bg-white'
  }
];

const processSteps = [
  {
    number: '01',
    title: 'Answer 12 thoughtful questions',
    description:
      'Choose the responses that feel most natural in familiar relationship situations. There are no right or wrong answers.'
  },
  {
    number: '02',
    title: 'See your pattern take shape',
    description:
      'Your answers are compared across secure, anxious, avoidant, and fearful attachment tendencies.'
  },
  {
    number: '03',
    title: 'Reflect with a clear next step',
    description:
      'Explore your result, strengths, emotional patterns, and gentle suggestions for moving toward greater security.'
  }
];

const faqs = [
  {
    question: 'Is the Attachment Styles Quiz really free?',
    answer:
      'Yes. The 12-question quiz and your core result are completely free, with no hidden cost and no email required to see your result.'
  },
  {
    question: 'How accurate is this attachment style test?',
    answer:
      'The quiz is informed by established attachment theory and can offer useful personal insight. It is educational rather than diagnostic and is not a substitute for support from a licensed professional.'
  },
  {
    question: 'Can my attachment style change over time?',
    answer:
      'Yes. Attachment patterns can evolve through self-awareness, supportive relationships, intentional practice, and therapy. A result describes a current tendency, not a permanent identity.'
  },
  {
    question: 'How long does the quiz take?',
    answer:
      'Most people finish in about five minutes. Taking a quiet moment and answering honestly usually gives you the most useful reflection.'
  },
  {
    question: 'Will my results be saved?',
    answer:
      'Your result is saved locally in your browser so you can return to it on the same device. The quiz does not require an account.'
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-cream text-warm-900">
      <section className="home-hero-gradient relative px-5 pb-20 pt-16 sm:pb-24 sm:pt-20 lg:min-h-[760px] lg:py-24">
        <div className="home-grid-pattern absolute inset-0 opacity-50" />
        <div className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-mint-200/40 blur-[90px]" />
        <div className="absolute -right-28 bottom-8 h-80 w-80 rounded-full bg-peach-200/40 blur-[90px]" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-warm-200/80 bg-white/75 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-warm-600 shadow-[0_8px_30px_-18px_rgba(74,63,50,0.35)] backdrop-blur-sm">
              <Sun className="h-3.5 w-3.5 text-peach-400" strokeWidth={1.8} />
              A gentle place for self-discovery
            </div>

            <h1 className="max-w-3xl text-balance text-5xl font-medium leading-[1.05] tracking-[-0.045em] text-warm-900 sm:text-6xl lg:text-[4.4rem]">
              Understand how you{' '}
              <span className="relative inline-block text-peach-500">
                love and connect.
                <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-peach-200/60 -z-10" />
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-warm-600 sm:text-xl">
              Discover your attachment style with a thoughtful, research-informed quiz—and
              begin building relationships that feel safer, clearer, and more fulfilling.
            </p>

            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href="/test"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-warm-900 px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_30px_-14px_rgba(26,23,21,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-warm-700 hover:shadow-[0_20px_35px_-14px_rgba(26,23,21,0.5)]"
              >
                Discover your style
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.8}
                />
              </Link>
              <Link
                href="/articles"
                className="inline-flex min-h-14 items-center justify-center rounded-full px-5 py-4 text-sm font-semibold text-warm-600 transition-colors hover:text-warm-900"
              >
                Explore the Learning Center
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <PayPalAcceptanceMark compact />
              <Link
                href="/relationship-report"
                className="text-xs font-semibold text-warm-500 underline decoration-warm-300 underline-offset-4 hover:text-warm-800"
              >
                Optional personalized report · $9.90 USD
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-xs text-warm-500">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-mint-500" strokeWidth={1.7} />
                About 5 minutes
              </span>
              <span className="inline-flex items-center gap-2">
                <Gem className="h-4 w-4 text-peach-400" strokeWidth={1.7} />
                Free, instant result
              </span>
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4 text-rose-400" strokeWidth={1.7} />
                Private by design
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:mx-0">
            <div className="absolute -inset-6 rounded-[3rem] bg-white/30 blur-2xl" />
            <div className="home-card relative rounded-[2rem] border border-white/80 bg-white/90 p-6 shadow-[0_32px_80px_-35px_rgba(74,63,50,0.28)] backdrop-blur-sm sm:p-8">
              <div className="flex items-start justify-between border-b border-warm-200/70 pb-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-warm-400">
                    Your relationship compass
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-warm-900">
                    A clearer way inward
                  </h2>
                </div>
                <div className="report-float-anim flex h-14 w-14 items-center justify-center rounded-2xl bg-peach-100 text-peach-500">
                  <Heart className="h-6 w-6" strokeWidth={1.5} />
                </div>
              </div>

              <div className="mt-7 space-y-5">
                {[
                  ['Emotional closeness', 'Notice what helps you feel safe'],
                  ['Communication', 'Understand your instinctive response'],
                  ['Growth direction', 'Find a compassionate next step']
                ].map(([title, copy], index) => (
                  <div key={title} className="flex items-center gap-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                        index === 0
                          ? 'bg-mint-100 text-mint-500'
                          : index === 1
                            ? 'bg-peach-100 text-peach-500'
                            : 'bg-rose-100 text-rose-400'
                      }`}
                    >
                      0{index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-warm-800">{title}</p>
                      <p className="mt-0.5 text-xs font-light text-warm-500">{copy}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-2xl bg-mint-100/70 p-5">
                <p className="text-sm font-medium leading-relaxed text-warm-700">
                  “Awareness is not about finding what is wrong with you. It is about meeting
                  your patterns with enough kindness to choose differently.”
                </p>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-warm-200/60 bg-cream px-5 py-4 shadow-[0_18px_40px_-25px_rgba(74,63,50,0.35)] sm:block">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-warm-400">
                Built for reflection
              </p>
              <p className="mt-1 text-sm font-semibold text-warm-800">Not diagnosis or judgment</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-warm-200/50 bg-white/80 px-5 py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-warm-400">
            Thoughtfully grounded in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm font-medium text-warm-600">
            <span>Attachment theory</span>
            <span className="hidden h-1 w-1 rounded-full bg-warm-300 sm:block" />
            <span>Self-reflection</span>
            <span className="hidden h-1 w-1 rounded-full bg-warm-300 sm:block" />
            <span>Compassionate growth</span>
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-peach-400">
              Start with understanding
            </span>
            <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight text-warm-900 sm:text-4xl md:text-5xl">
              Your patterns make sense when you know where to look.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-warm-500 md:text-lg">
              Attachment theory helps explain how we seek closeness, protect ourselves, and
              respond when relationships feel uncertain. The quiz turns those ideas into a
              personal, approachable reflection.
            </p>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {attachmentStyles.map(style => {
              const Icon = style.icon;
              return (
                <article
                  key={style.name}
                  className="home-card group relative overflow-hidden rounded-3xl border border-warm-200/60 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_rgba(74,63,50,0.24)] sm:p-8"
                >
                  <span className={`absolute inset-x-0 top-0 h-1 ${style.accentClass}`} />
                  <div className="flex items-start gap-5">
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${style.iconClass}`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-warm-400">
                        {style.eyebrow}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold tracking-tight text-warm-900">
                        {style.name}
                      </h3>
                      <p className="mt-3 text-sm font-light leading-relaxed text-warm-500 sm:text-base">
                        {style.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm font-light leading-relaxed text-warm-500">
            Most people carry a blend of these patterns. Your result highlights your strongest
            current tendency and how the other styles may also show up.
          </p>
        </div>
      </section>

      <section className="report-warm-section px-5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-end gap-8 md:grid-cols-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-mint-500">
                Insight that supports change
              </span>
              <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight text-warm-900 sm:text-4xl md:text-5xl">
                More than a label. A kinder way to move forward.
              </h2>
            </div>
            <p className="max-w-xl text-base font-light leading-relaxed text-warm-500 md:justify-self-end md:text-lg">
              The value of knowing your attachment style is not the category itself. It is the
              language, perspective, and practical direction that understanding can give you.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {benefits.map(benefit => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className={`home-card rounded-3xl border border-warm-200/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_45px_-28px_rgba(74,63,50,0.22)] sm:p-8 ${benefit.className}`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cream text-peach-500 shadow-sm">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-7 text-xl font-semibold tracking-tight text-warm-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm font-light leading-relaxed text-warm-500 sm:text-base">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-peach-400">
              How it works
            </span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-warm-900 sm:text-4xl md:text-5xl">
              A small pause. A meaningful insight.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl font-light leading-relaxed text-warm-500 md:text-lg">
              Give yourself a few quiet minutes and respond with what feels true—not what feels
              ideal.
            </p>
          </div>

          <div className="relative mt-16 grid gap-6 md:grid-cols-3">
            <div className="absolute left-[16.6%] right-[16.6%] top-8 hidden h-px bg-gradient-to-r from-peach-300 via-warm-300 to-mint-300 md:block" />
            {processSteps.map(step => (
              <article key={step.number} className="relative z-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-warm-200 bg-white text-sm font-semibold text-peach-500 shadow-[0_12px_30px_-18px_rgba(74,63,50,0.3)]">
                  {step.number}
                </div>
                <h3 className="mt-7 text-lg font-semibold text-warm-900">{step.title}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-warm-500">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/test"
              className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-peach-500 px-7 py-4 text-sm font-semibold text-white shadow-[0_16px_30px_-16px_rgba(212,128,74,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-peach-400"
            >
              Begin the free quiz
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="report-mint-section px-5 py-24 md:py-32">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-mint-500">
              Questions, answered gently
            </span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-warm-900 sm:text-4xl">
              Before you begin
            </h2>
            <p className="mt-5 font-light leading-relaxed text-warm-500">
              A few practical details to help you feel comfortable taking the assessment.
            </p>
            <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-mint-500 shadow-[0_16px_35px_-24px_rgba(74,63,50,0.3)]">
              <Lightbulb className="h-7 w-7" strokeWidth={1.4} />
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map(faq => (
              <details
                key={faq.question}
                className="home-faq group rounded-2xl border border-warm-200/60 bg-white/90 px-6 py-1 shadow-[0_12px_35px_-30px_rgba(74,63,50,0.25)] open:shadow-[0_18px_40px_-28px_rgba(74,63,50,0.3)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-sm font-semibold text-warm-800 sm:text-base">
                  <span>{faq.question}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream text-warm-500 transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="border-t border-warm-200/60 pb-5 pt-4 text-sm font-light leading-relaxed text-warm-500 sm:text-base">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-warm-900 px-5 py-24 text-white md:py-28">
        <div className="absolute -left-20 -top-32 h-80 w-80 rounded-full bg-mint-500/15 blur-[80px]" />
        <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-peach-500/20 blur-[90px]" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-white/10 text-peach-300 ring-1 ring-white/10">
            <Heart className="h-7 w-7" strokeWidth={1.4} />
          </div>
          <h2 className="mt-7 text-balance text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
            A more secure way of relating can begin with one honest reflection.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-warm-300 md:text-lg">
            Your patterns are not your destiny. Discover what is shaping your relationships and
            take a compassionate first step toward change.
          </p>
          <Link
            href="/test"
            className="group mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-warm-900 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-peach-100"
          >
            Take the attachment style quiz
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </Link>
          <p className="mt-5 text-xs text-warm-400">Free · Private · No account required</p>
        </div>
      </section>
    </div>
  );
}
