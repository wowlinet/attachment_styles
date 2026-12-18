import type { useInsights } from './useInsights';
import PracticePreview, { type FocusProps } from './PracticePreview';
import GuideSample from '@/components/GuideSample';
import { patterns, goals } from '@/lib/relationship-guide';
import { useEffect, useRef } from 'react';
import { trackQuiz } from '@/lib/quiz-events';
import { ResultEvidence } from './ResultEvidence';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { formatProductPrice, RELATIONSHIP_REPORT_PRODUCT } from '@/lib/product';
import { getStyleDescription } from '@/lib/quiz';
import type { AIInsightsPreview, AttachmentStyle, QuizResult } from '@/types';

interface ResultsProps extends FocusProps {
  preview: ReturnType<typeof useInsights>;
  result: QuizResult;
  answers: Record<number, number>;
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
      Get My Guide — {formatProductPrice()}
    </button>
  );
}

const examplePatterns = {
  secure: 'You may find it easier to bring up small changes early, while there is still room to adjust together.',
  anxious: 'When contact slows down, you may spend more time looking for clues than asking about the change directly.',
  avoidant: 'Taking time to think may help you find the right words. Someone else may be unsure when you want to talk again.',
  fearful: 'You may go quiet just when you most want reassurance. It can be hard for someone else to know what would help.',
};

const exampleTriggers = {
  secure: ['A change in routines', 'Unclear expectations', 'An unresolved disagreement'],
  anxious: ['A longer wait for a reply', 'Plans changing at short notice', 'Uncertainty after a disagreement'],
  avoidant: ['Pressure to answer immediately', 'Less time to yourself', 'A request to share before you feel ready'],
  fearful: ['Opening up about a sensitive topic', 'Taking space without a plan to reconnect', 'Mixed signals about closeness'],
};

function ReportPreview({ insights, style }: { insights: AIInsightsPreview | null; style: AttachmentStyle }) {
  const triggers = insights?.emotional_triggers ?? exampleTriggers[style];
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
            <ul className={list}>
              {triggers.map(trigger => <li key={trigger}>{trigger}</li>)}
            </ul>
          </article>
          <article className="border-[#e6dcf4] bg-[#fcfaff]">
            <h3>Relationship patterns</h3>
            <p>{insights?.relationship_pattern ?? examplePatterns[style]}</p>
          </article>
          <article className="border-[#d5eae1] bg-[#f8fcf9]">
            <h3>Growth focus</h3>
            <p>{insights?.growth_focus ?? goals[patterns[style].goal].practice}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export default function QuizResults(props: ResultsProps) {
  const { result, onPurchase, onShare, onRetake } = props;
  const { insights } = props.preview;
  const viewed = useRef(false);
  useEffect(() => {
    if (!viewed.current) trackQuiz('result_viewed');
    viewed.current = true;
  }, []);
  const styleInfo = getStyleDescription(result.style);

  return (
    <div data-clarity-mask="true" className="overflow-hidden bg-[radial-gradient(ellipse_50%_500px_at_75%_6%,#ffdfcc,transparent),radial-gradient(ellipse_40%_520px_at_100%_12%,#ebe3ff,transparent),linear-gradient(160deg,#fff8f3,#fff5f0_27%,#faf6ff_55%,#fff9f5_85%,#eee9ff)] px-4 text-[#191932] sm:px-8">
      <div className="mx-auto max-w-[68rem]">
        <header className="relative pt-6 md:flex md:min-h-[340px] md:items-center md:pt-0 lg:min-h-[435px]">
          <div className="relative z-10 pb-5 md:w-[55%] md:py-10 lg:pl-9">
            <span className="inline-block rounded-full bg-[#ffe9db] px-4 py-1.5 text-sm font-semibold text-[#a34126]">Your Result</span>
            <h1 className="mt-4 max-w-[69%] font-serif text-[clamp(1.6rem,6.5vw,2.7rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-[#341d25] [overflow-wrap:anywhere] md:max-w-none md:text-[clamp(2.1rem,4.35vw,3.12rem)]">
              {styleInfo.title}
            </h1>
            <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-[#584750] sm:text-lg md:pr-6">{summary[result.style]}</p>
            <a href="#style-details" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#973c23] hover:underline">
              See why you got this result <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <Image src="/attachment-reflection.webp" alt="" width={1100} height={880} priority
            className="absolute -right-[8%] top-5 w-[43%] max-w-[215px] md:max-w-none mask-b-from-65% mask-b-to-100% sm:top-0 sm:w-[38%] md:-right-[3%] md:top-auto md:bottom-0 md:w-[49%] md:mask-none" />
        </header>

        <section id="style-details" className={`${panel} scroll-mt-24`}>
          <ResultEvidence result={result} answers={props.answers} insights={insights} />
          <p className="mt-5 text-xs text-[#625969]">For self-reflection only. This quiz does not provide a clinical diagnosis.</p>
          <details className="mt-5 border-t border-[#eadfdb] pt-4" onToggle={e => { if (e.currentTarget.open) trackQuiz('details_expanded'); }}>
            <summary className="cursor-pointer font-semibold text-[#973c23]">See your scores and growth tips</summary>
            <p className="my-4 text-sm text-[#564e60]">Each answer counts equally. Percentages show the share of your answers in each category, rounded to the nearest whole number. They can change over time.</p>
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
            <div className="mt-8 grid scroll-mt-24 gap-6 border-t border-[#eee2de] pt-8 md:grid-cols-2">
              <p className="leading-relaxed text-[#564e60] md:col-span-2">{styleInfo.description}</p>
              {[
                { heading: 'What you may notice', items: styleInfo.characteristics },
                { heading: 'Your growth path', items: styleInfo.recommendations },
              ].map(({ heading, items }) => (
                <section key={heading}>
                  <h2 className="mb-4 font-serif text-3xl font-semibold tracking-tight">{heading}</h2>
                  <ul className={list}>{items.map(item => <li key={item}>{item}</li>)}</ul>
                </section>
              ))}
            </div>
          </details>
        </section>

        <section className={panel}>
          <PracticePreview cycle={insights?.relationship_cycle} style={result.style} goal={props.goal} onGoal={props.onGoal} />
        </section>

        <section className={`${panel} bg-linear-to-br from-[#f6f1ff] via-[#fffafa] to-[#fff0e7]`}>
          <p className={label}>{RELATIONSHIP_REPORT_PRODUCT.name}</p>
          <h2 className={`${title} mt-3`}>{props.goal ? goals[props.goal].label : patterns[result.style].title}</h2>
          <p className="mt-4 font-semibold">{props.goal
              ? `Start with a conversation you can adapt · “${goals[props.goal].scene}”.`
              : `Your practice focus · ${goals[patterns[result.style].goal].label}`}</p>
          <ul className={`${list} my-5`}>
            <li>See how to respond at each step of your relationship cycle.</li>
            <li>Try conversation scripts for three situations, with a follow-up for each.</li>
            <li>Follow seven daily exercises online or print your PDF workbook.</li>
          </ul>
          <details className="mb-5" onToggle={e => { if (e.currentTarget.open) trackQuiz('sample_viewed'); }}>
            <summary className="cursor-pointer py-2 font-semibold text-[#973c23]">Preview sample guide pages</summary>
            <GuideSample />
          </details>
          <div className="text-center">
            <PurchaseButton onClick={() => { trackQuiz('purchase_cta_clicked', 'preview'); onPurchase(); }} />
            <p className="mt-3 text-sm text-[#655965]">One-time payment · No subscription · Online and PDF</p>
          </div>
        </section>

        <ReportPreview insights={insights} style={result.style} />

        <section className="py-10 text-center">
          <div className="mb-8 grid gap-5 text-sm leading-relaxed text-[#564e60] sm:grid-cols-3 sm:divide-x sm:divide-[#ded0da] [&_h3]:mb-1 [&_h3]:font-semibold [&_h3]:text-[#191932]">
            <div className="px-4"><h3>Secure Payment</h3>One-time payment. No subscription.</div>
            <div className="px-4"><h3>Digital Delivery</h3>Generation starts after payment. Read online or by email as soon as it’s ready.</div>
            <div className="px-4"><h3>Report Guarantee</h3>Missing or unusable report? <Link href="/refund-policy" className="underline">See refund coverage</Link>.</div>
          </div>
          <PurchaseButton onClick={() => { trackQuiz('purchase_cta_clicked', 'footer'); onPurchase(); }} />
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
