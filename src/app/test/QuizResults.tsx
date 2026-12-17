import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { formatProductPrice } from '@/lib/product';
import { getStyleDescription } from '@/lib/quiz';
import type { AIInsightsPreview, AttachmentStyle, QuizResult } from '@/types';

interface ResultsProps {
  result: QuizResult;
  insights: AIInsightsPreview | null;
  loading: boolean;
  retrying: boolean;
  error: string | null;
  onRetry: () => void;
  onPurchase: () => void;
  onShare: () => void;
  onRetake: () => void;
}

const summary = {
  secure: 'You may feel comfortable leaning on someone you trust while keeping space for your own needs.',
  anxious: 'You value closeness. When a reply takes longer than expected, you may find yourself wondering where you stand.',
  avoidant: 'You value independence. When someone wants more closeness, you may need time to sort through your feelings.',
  fearful: 'You may want to feel close to someone and still find yourself pulling back when you feel vulnerable.',
};

const styles = {
  secure: ['Balanced & confident', 'text-emerald-700', 'bg-emerald-500'],
  anxious: ['Seeking reassurance', 'text-orange-700', 'bg-orange-400'],
  avoidant: ['Independent & self-reliant', 'text-indigo-600', 'bg-indigo-400'],
  fearful: ['Cautious about closeness', 'text-purple-700', 'bg-purple-400'],
};

const benefits = [
  ['Personalized Insights', 'See how your strongest and second strongest styles may shape the way you respond to distance or conflict.'],
  ['Actionable Advice', 'Identify what you need from a partner and find ways to ask for it during difficult conversations.'],
  ['Growth Plan', 'Choose a pattern to work on and follow a sequence of small steps toward a more secure connection.'],
];

const panel = 'mt-7 rounded-[1.75rem] border border-white bg-white/75 p-5 shadow-[0_12px_42px_-20px_#643b6338] ring-1 ring-[#7b5162]/5 sm:p-9 lg:p-11';
const title = 'font-serif text-[2rem] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-[2.65rem]';
const label = 'text-xs font-semibold uppercase tracking-[0.16em] text-[#a34126]';
const list = 'list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-[#564e60] marker:text-[#e96a40]';

function PurchaseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-14 w-full max-w-sm cursor-pointer items-center justify-center gap-2 rounded-full bg-linear-to-r from-[#f16b2d] via-[#ef542c] to-[#ed4838] px-3 py-4 text-sm font-bold text-white shadow-[0_9px_22px_-8px_#ea562e99] transition hover:brightness-95 focus-visible:outline-offset-4 sm:min-h-16 sm:gap-3 sm:text-base"
    >
      <LockKeyhole size={17} aria-hidden="true" />
      Get Your Full Report — {formatProductPrice()}
    </button>
  );
}

function ReportPreview({ insights, loading, retrying, error, onRetry, onPurchase }: Pick<ResultsProps, 'insights' | 'loading' | 'retrying' | 'error' | 'onRetry' | 'onPurchase'>) {
  return (
    <section className={`${panel} relative overflow-hidden bg-[radial-gradient(ellipse_at_bottom_right,#ffeae3,transparent_45%)]`}>
      <div className="relative flex min-h-36 flex-col justify-center sm:min-h-52 sm:pr-[33%]">
        <Image src="/result_deep_icon_rt.png" width={413} height={349} alt=""
          className="absolute -right-5 -top-3 w-[35%] max-w-[310px] sm:-right-6 sm:top-1/2 sm:-translate-y-1/2" />
        <p className={label}>Personal preview</p>
        <h2 className="mt-3 max-w-[69%] font-serif text-[1.8rem] font-semibold leading-[1.04] tracking-[-0.035em] sm:max-w-lg sm:text-5xl lg:text-[3.4rem]">
          Relationship report preview
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-[#564e60] sm:text-lg">
          Explore what brings up strong feelings, how you respond, and what you could try next.
        </p>
      </div>

      <div className="mt-8" aria-live="polite">
        <div className="grid gap-4 text-[0.95rem] leading-relaxed text-[#564e60] [overflow-wrap:anywhere] lg:grid-cols-3 [&_article]:rounded-3xl [&_article]:border [&_article]:p-5 sm:[&_article]:p-6 [&_h3]:mb-4 [&_h3]:font-serif [&_h3]:text-[1.55rem] [&_h3]:font-semibold [&_h3]:leading-tight [&_h3]:tracking-tight [&_h3]:text-[#191932]">
          <article className="border-[#ffdccb] bg-[#fffaf6]">
            <h3>Emotional triggers</h3>
            {insights ? (
              <ul className={list}>
                {insights.emotional_triggers.map(trigger => <li key={trigger}>{trigger}</li>)}
              </ul>
            ) : <p>Recognize situations that can leave you feeling uncertain or overwhelmed.</p>}
          </article>
          <article className="border-[#e6dcf4] bg-[#fcfaff]">
            <h3>Relationship patterns</h3>
            <p>{insights?.relationship_pattern ?? 'Explore how you tend to seek closeness or space when a relationship feels strained.'}</p>
          </article>
          <article className="border-[#d5eae1] bg-[#f8fcf9]">
            <h3>Growth focus</h3>
            <p>{insights?.growth_focus ?? 'Find a practical way to communicate your needs and build trust with a partner.'}</p>
          </article>
        </div>
        {loading ? (
          <p className="mt-5 text-center text-sm">{retrying ? 'Retrying your preview…' : 'Personalizing your preview…'}</p>
        ) : (error || !insights) && (
          <div className="mt-5 text-center text-sm">
            {error || 'Your personalized preview is not ready yet.'}{' '}
            <button type="button" className="cursor-pointer font-semibold underline" onClick={onRetry}>
              {error ? 'Try again' : 'Generate preview'}
            </button>
          </div>
        )}
      </div>

      <div className="my-6 rounded-3xl border border-[#f7dfd7] bg-white/60 p-5 sm:px-9">
        <h3 className="mb-3 text-center text-lg font-semibold">More in your full report</h3>
        <ul className={`${list} mx-auto grid max-w-3xl gap-x-10 gap-y-2 space-y-0 md:grid-cols-2`}>
          <li>Primary and secondary attachment styles</li>
          <li>Compatibility with other styles</li>
          <li>Communication needs and blind spots</li>
          <li>Personal growth plan and downloadable PDF</li>
        </ul>
      </div>
      <div className="text-center">
        <PurchaseButton onClick={onPurchase} />
        <p className="mt-4 text-sm text-[#655965]">One-time payment · No subscription</p>
      </div>
    </section>
  );
}

export default function QuizResults(props: ResultsProps) {
  const { result, onPurchase, onShare, onRetake } = props;
  const styleInfo = getStyleDescription(result.style);

  return (
    <div className="overflow-hidden bg-[radial-gradient(ellipse_50%_500px_at_75%_6%,#ffdfcc,transparent),radial-gradient(ellipse_40%_520px_at_100%_12%,#ebe3ff,transparent),linear-gradient(160deg,#fff8f3,#fff5f0_27%,#faf6ff_55%,#fff9f5_85%,#eee9ff)] px-4 text-[#191932] sm:px-8">
      <div className="mx-auto max-w-[68rem]">
        <header className="relative pt-6 md:flex md:min-h-[340px] md:items-center md:pt-0 lg:min-h-[435px]">
          <div className="relative z-10 pb-5 md:w-[55%] md:py-10 lg:pl-9">
            <span className="inline-block rounded-full bg-[#ffe9db] px-4 py-1.5 text-sm font-semibold text-[#a34126]">Your Result</span>
            <h1 className="mt-4 max-w-[69%] font-serif text-[clamp(1.6rem,6.5vw,2.7rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[#341d25] [overflow-wrap:anywhere] md:max-w-none md:text-[clamp(2.1rem,4.35vw,3.12rem)]">
              {styleInfo.title}
            </h1>
            <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-[#584750] sm:text-lg md:pr-6">{summary[result.style]}</p>
            <a href="#style-details" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#973c23] hover:underline">
              Learn more about this style <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <Image src="/attachment-reflection.webp" alt="" width={1100} height={880} priority
            className="absolute -right-[8%] top-5 w-[43%] max-w-[215px] md:max-w-none mask-b-from-65% mask-b-to-100% sm:top-0 sm:w-[38%] md:-right-[3%] md:top-auto md:bottom-0 md:w-[49%] md:mask-none" />
        </header>

        <section className="relative flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#ffcfbc] bg-linear-to-r from-[#ffe9dc] via-[#fff3ef] to-[#eee6ff] p-5 text-center shadow-[0_8px_30px_-14px_#cc805f55] md:flex-row md:gap-8 md:p-8 md:text-left lg:px-11">
          <div>
            <h2 className="font-serif text-xl font-semibold tracking-tight min-[375px]:text-2xl sm:text-3xl">Unlock Your Full Report</h2>
            <p className="mt-2 hidden max-w-md text-sm min-[375px]:block leading-relaxed text-[#554856] sm:text-base">Get personalized insights, practical communication advice, and a growth plan you can download.</p>
          </div>
          <div className="w-full max-w-sm text-center md:w-[44%] md:shrink-0">
            <PurchaseButton onClick={onPurchase} />
            <p className="mt-3 text-xs text-[#6d4854] sm:text-sm">Secure checkout · One-time purchase</p>
          </div>
        </section>

        <ReportPreview {...props} />

        <section className={panel}>
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Your Score Breakdown</h2>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {(Object.keys(styles) as AttachmentStyle[]).map(style => {
              const [description, color, bar] = styles[style];
              const points = result.scores[style];
              const percentage = points / (result.totalQuestions * 4) * 100;
              return (
                <div key={style} className={`flex flex-col rounded-2xl border bg-white/70 p-3 sm:p-6 ${style === result.style ? 'border-[#ebad90]' : 'border-[#ebe5ee]'}`}>
                  <h3 className="font-semibold capitalize">{style}</h3>
                  <p className="mt-1 grow text-xs text-[#655965] sm:text-sm">{description}</p>
                  <p className={`mt-5 text-2xl font-semibold sm:text-3xl ${color}`}>{Math.round(percentage)}%</p>
                  <div className="my-3 h-2 overflow-hidden rounded-full bg-[#eeeaf1]">
                    <div className={`h-full rounded-full ${bar}`} style={{ width: `${percentage}%` }} />
                  </div>
                  <p className="text-xs text-[#655965]">{points} points</p>
                </div>
              );
            })}
          </div>
          <div id="style-details" className="mt-8 grid scroll-mt-24 gap-6 border-t border-[#eee2de] pt-8 md:grid-cols-2">
            <p className="leading-relaxed text-[#564e60] md:col-span-2">{styleInfo.description}</p>
            {[
              { heading: 'Your strengths', items: styleInfo.characteristics },
              { heading: 'Your growth path', items: styleInfo.recommendations },
            ].map(({ heading, items }) => (
              <section key={heading}>
                <h2 className="mb-4 font-serif text-3xl font-semibold tracking-tight">{heading}</h2>
                <ul className={list}>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </section>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#655965]">This quiz is for self-reflection and does not provide a clinical diagnosis.</p>
        </section>

        <section className={`${panel} bg-linear-to-br from-[#f6f1ff] via-[#fffafa] to-[#fff0e7]`}>
          <p className={`${label} text-center`}>Why upgrade?</p>
          <h2 className={`${title} mt-3 text-center`}>Go Beyond the Basics</h2>
          <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.6fr_1fr] lg:gap-16">
            <dl className="space-y-5">
              {benefits.map(([name, detail]) => (
                <div key={name} className="border-l-2 border-[#efad8e] pl-5">
                  <dt className="font-semibold">{name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#564e60]">{detail}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-3xl border border-[#ffdac2] bg-[#fff4e7] p-7 text-center">
              <p className={label}>A question to try</p>
              <p className="mt-4 font-serif text-2xl italic leading-snug text-[#703a30]">“When I feel distant from someone, what do I wish I could ask them for?”</p>
            </div>
          </div>
        </section>

        <section className="py-10 text-center">
          <div className="mb-8 grid gap-5 text-sm leading-relaxed text-[#564e60] sm:grid-cols-3 sm:divide-x sm:divide-[#ded0da] [&_h3]:mb-1 [&_h3]:font-semibold [&_h3]:text-[#191932]">
            <div className="px-4"><h3>Secure Payment</h3>One-time payment. No subscription.</div>
            <div className="px-4"><h3>Instant Access</h3>Generation starts after payment. Read online or by email as soon as it’s ready.</div>
            <div className="px-4"><h3>Report Guarantee</h3>Missing or unusable report? <Link href="/refund-policy" className="underline">See refund coverage</Link>.</div>
          </div>
          <PurchaseButton onClick={onPurchase} />
        </section>

        <div className="flex flex-wrap justify-center gap-x-7 gap-y-4 border-t border-[#dfd4dd] py-8 text-sm font-medium text-[#564e60]">
          <button onClick={onShare} className="cursor-pointer hover:underline">Send invite</button>
          <button onClick={onRetake} className="cursor-pointer hover:underline">Retake Quiz</button>
          <Link href="/articles" className="hover:underline">Learning Center</Link>
          <Link href="/" className="hover:underline">Back to Home</Link>
        </div>
      </div>
    </div>
  );
}
