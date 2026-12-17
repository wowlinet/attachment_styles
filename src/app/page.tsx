import Image from 'next/image';
import Link from 'next/link';
import {
  ChartNoAxesColumn, Clock3, Heart, Lightbulb, MailCheck, ShieldCheck,
  Sprout, TrendingUp, UserRound, UsersRound, Zap,
} from 'lucide-react';

const insights = [
  {
    title: 'Your Attachment Style',
    description: 'Discover which of the four attachment styles best matches your answers.',
    icon: UserRound,
    color: 'bg-[#ffebe0] text-[#ba4c21]',
  },
  {
    title: 'Personalized Insights',
    description: 'See how your style may shape the way you respond to closeness and distance.',
    icon: ChartNoAxesColumn,
    color: 'bg-[#fff0e1] text-[#ba5623]',
  },
  {
    title: 'Actionable Advice',
    description: 'Find practical ways to express your needs and handle disagreements.',
    icon: Lightbulb,
    color: 'bg-[#efebf7] text-[#685899]',
  },
  {
    title: 'Growth Plan',
    description: 'Explore your next steps with a personal growth plan in the optional paid report.',
    icon: Sprout,
    color: 'bg-[#e9f2eb] text-[#347259]',
  },
];

const benefits = [
  { title: 'Deeper Awareness', icon: Heart, description: 'Notice what you feel when a partner needs space or reaches for closeness.' },
  { title: 'Healthier Relationships', icon: UsersRound, description: 'Put your needs into words and make room for your partner’s perspective.' },
  { title: 'More Confidence', icon: TrendingUp, description: 'Practice setting boundaries and asking for support when you need it.' },
];

const trustSignals = [
  { title: 'No Account Needed', detail: 'Your result is saved in this browser.', icon: ShieldCheck },
  { title: 'Instant Results', detail: 'See your style after the last question.', icon: Zap },
  { title: 'Free Quiz', detail: 'No email or payment required.', icon: MailCheck },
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

function QuizLink() {
  return (
    <Link
      href="/test"
      className="mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-linear-to-r from-[#ed743e] to-[#e85632] px-9 py-4 font-semibold text-white shadow-[0_12px_28px_-10px_#df703888] transition hover:brightness-90 focus-visible:outline-offset-4 sm:min-h-16 sm:px-11 sm:text-lg"
    >
      Take the Free Quiz
    </Link>
  );
}

const heading = 'font-serif text-[clamp(2.15rem,4vw,3.2rem)] leading-[1.08] tracking-[-0.04em]';
const label = 'text-xs font-semibold uppercase tracking-[0.16em] text-[#ad4924]';
const intro = 'mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#645d68] sm:text-lg';

export default function Home() {
  return (
    <div className="home-page overflow-hidden bg-[#fcf9f6] text-[#252331]">
      <section className="relative bg-[radial-gradient(ellipse_at_72%_40%,#ffe5d4,transparent_47%),linear-gradient(118deg,#fdf9f5_20%,#fff2ea_58%,#f3eafa)] px-5 sm:px-10">
        <div className="relative mx-auto max-w-[68rem] pt-12 text-center md:flex md:min-h-[520px] md:items-center md:py-20 md:text-left lg:min-h-[620px]">
          <div className="relative z-10 md:w-[54%] md:pb-8">
            <span className="inline-block rounded-full bg-[#ffecdf] px-5 py-2 text-sm font-medium text-[#ae4321]">
              Attachment Style Quiz
            </span>
            <h1 className="mt-5 font-serif text-[clamp(2.25rem,10vw,4.4rem)] leading-[1.04] tracking-[-0.05em] md:text-[clamp(2.5rem,5.65vw,4.55rem)]">
              Understand your{' '}
              <span className="block text-[#ac431e]">Attachment Style.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-[#615966] sm:text-lg md:ml-0 md:max-w-[90%] lg:max-w-md lg:text-xl">
              Discover how you connect, what you need, and how to build stronger relationships with insights from your answers.
            </p>
            <QuizLink />
            <ul className="mt-7 flex flex-wrap items-center justify-center gap-y-3 divide-x divide-[#d9c9c1] text-xs text-[#605864] md:justify-start lg:text-sm [&_li]:flex [&_li]:items-center [&_li]:gap-1.5 [&_li]:px-2 sm:[&_li]:px-4 [&_li:first-child]:pl-0 [&_li:last-child]:pr-0">
              <li><Clock3 size={15} aria-hidden="true" />5 min</li>
              <li><ShieldCheck size={15} aria-hidden="true" />No sign-up</li>
              <li><Zap size={15} aria-hidden="true" />Instant results</li>
            </ul>
          </div>
          <Image src="/attachment-profiles.webp" alt="" width={1254} height={1254} priority
            sizes="(min-width: 1200px) 580px, (min-width: 768px) 50vw, 310px"
            className="mx-auto mt-7 w-[85%] max-w-[310px] mask-b-from-70% md:absolute md:-right-[5%] md:top-1/2 md:mt-0 md:w-[52%] md:max-w-none md:-translate-y-1/2" />
        </div>
        <div className="absolute -bottom-px -left-[15%] h-10 w-[130%] rounded-t-[50%_100%] bg-[#fcf9f6] md:h-16" />
      </section>

      <div className="mx-auto max-w-[73rem] px-5 sm:px-10">
        <section className="pb-14 pt-7 sm:pb-20">
          <div className="text-center">
            <p className={label}>Discover</p>
            <h2 className={`${heading} mt-4`}>Your patterns make sense.</h2>
            <p className={intro}>
              Explore what draws you closer to someone and what makes you pull away.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {insights.map(({ title, description, icon: Icon, color }) => (
              <article key={title} className="flex items-start gap-4 rounded-3xl border border-[#f2e7e0] bg-white/65 p-5 shadow-[0_16px_45px_-25px_#72442b20] sm:gap-6 sm:p-8 lg:p-10">
                <span className={`grid size-12 shrink-0 place-items-center rounded-full sm:size-16 ${color}`}>
                  <Icon size={27} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-serif text-[1.4rem] leading-tight tracking-tight sm:text-2xl">{title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-[#645d68] sm:text-base">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#f0e6e0] py-14 text-center sm:py-20">
          <p className={label}>More than a label</p>
          <h2 className={`${heading} mt-4`}>A kinder way to move forward.</h2>
          <p className={intro}>Use what you learn about your style in everyday moments with the people you care about.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {benefits.map(({ title, description, icon: Icon }) => (
              <article key={title} className="rounded-3xl border border-[#f7e8df] bg-linear-to-br from-[#fff4ec] to-white/50 px-6 py-8">
                <Icon size={29} className="mx-auto text-[#c4542a]" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-[0.95rem] leading-relaxed text-[#645d68]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-[2.5rem] bg-[radial-gradient(circle_at_77%_42%,#ffe0c4,transparent_29%),linear-gradient(120deg,#ffeadc,#fff8f2_65%,#f0e6f8)] px-6 pt-10 text-center md:rounded-[4rem] md:px-12 md:py-16 md:text-left lg:px-20 lg:py-20">
          <div className="relative z-10 md:w-[58%]">
            <p className={label}>Take the first step</p>
            <h2 className={`${heading} mt-4 text-balance`}>Ready to discover your attachment style?</h2>
            <p className="mt-4 leading-relaxed text-[#645d68] sm:text-lg">Answer 12 questions to get your free result.</p>
            <QuizLink />
          </div>
          <Image src="/result_deep_icon_rt.png" width={413} height={349} alt=""
            className="mx-auto mt-5 w-60 md:absolute md:right-[4%] md:top-1/2 md:mt-0 md:w-[36%] md:-translate-y-1/2" />
        </section>

        <ul className="mx-auto grid max-w-5xl gap-6 py-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#e9ded6] md:py-16">
          {trustSignals.map(({ title, detail, icon: Icon }) => (
            <li key={title} className="flex items-center gap-4 px-4 lg:px-8">
              <Icon className="shrink-0" size={26} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm text-[#645d68]">{detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <section className="grid gap-8 border-t border-[#ecdfda] py-14 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-20">
          <div>
            <p className={label}>Questions, answered gently</p>
            <h2 className={`${heading} mt-4`}>Before you begin</h2>
            <p className="mt-5 leading-relaxed text-[#645d68]">
              A few practical details to help you feel comfortable taking the assessment.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map(faq => (
              <details key={faq.question} className="home-faq group rounded-2xl border border-[#efe2da] bg-white/75 px-5 open:bg-white sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-medium">
                  {faq.question}
                  <span aria-hidden="true" className="text-xl text-[#ad4924] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 leading-relaxed text-[#645d68]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
