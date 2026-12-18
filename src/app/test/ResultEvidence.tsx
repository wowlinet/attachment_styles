import { useEffect, useRef, type ReactNode } from 'react';
import { answerEvidence } from '@/lib/answer-evidence';
import { trackQuiz } from '@/lib/quiz-events';
import type { AIInsightsPreview, QuizResult } from '@/types';

export function Seen({ event, children }: {
  event: 'personalized_insight_viewed' | 'relationship_cycle_viewed';
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        trackQuiz(event);
        observer.disconnect();
      }
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [event]);
  return <div ref={ref}>{children}</div>;
}

export function ResultEvidence({ answers, result, insights }: {
  answers: Record<number, number>;
  result: QuizResult;
  insights: AIInsightsPreview | null;
}) {
  const { tied, examples, summary, balance } = answerEvidence(result, answers, insights);
  if (!examples.length) return <p>Retake the quiz to see which answers shaped your result.</p>;

  return (
    <Seen event="personalized_insight_viewed">
      <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">Why you got this result</h2>
      {tied.length > 1 && (
        <p className="mt-3 text-sm text-[#564e60]">Your highest scores are tied ({tied.join(', ')}). The heading highlights one of these patterns.</p>
      )}
      <p className="mt-3 leading-relaxed text-[#564e60]">
        {summary}
      </p>
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {examples.map(({ question, answer }) => (
          <div key={question.id} className="rounded-2xl border border-[#f3e3d9] bg-[#fffbf8] p-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#973c23]">{answer.style}</span>
            <p className="mt-2 text-sm text-[#625969]">{question.text}</p>
            <p className="mt-2 font-serif text-xl leading-snug">“{answer.text}”</p>
          </div>
        ))}
      </div>
      <aside className="mt-5 rounded-2xl bg-[#f7f2fb] p-5">
        <h3 className="font-serif text-2xl font-semibold tracking-tight">The needs you may be balancing</h3>
        <p className="mt-2 leading-relaxed text-[#564e60]">{balance}</p>
      </aside>
    </Seen>
  );
}
