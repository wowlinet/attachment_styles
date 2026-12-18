import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { trackQuiz } from '@/lib/quiz-events';
import { goalKeys, goals, patterns, type Goal } from '@/lib/relationship-guide';
import type { AIInsightsPreview, AttachmentStyle } from '@/types';
import { Seen } from './ResultEvidence';

export interface FocusProps {
  goal?: Goal;
  onGoal: (goal?: Goal) => void;
}

function Script({ goal }: { goal: Goal }) {
  const example = goals[goal];
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(example.script);
      setStatus('Copied');
      trackQuiz('script_copied');
    } catch {
      setStatus('Select the text above to copy it.');
    }
  }
  return (
    <article className="mt-5 rounded-3xl bg-[#f2f8f5] p-5 text-[#234c43] sm:p-7">
      <h3 className="font-serif text-2xl font-semibold">{example.scene}</h3>
      <p className="mt-2 text-sm leading-relaxed">{example.prompt}</p>
      <p className="mt-5 text-xs font-bold uppercase tracking-widest">Try saying</p>
      <blockquote className="mt-2 font-serif text-xl leading-snug sm:text-2xl">“{example.script}”</blockquote>
      <button className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold underline" onClick={copy} type="button">
        <Copy size={15} />{status || 'Copy this example'}
      </button>
    </article>
  );
}

export default function PracticePreview({ style, goal, onGoal, cycle }: FocusProps & {
  style: AttachmentStyle;
  cycle?: AIInsightsPreview['relationship_cycle'];
}) {
  const pattern = cycle ?? patterns[style];
  const [response, setResponse] = useState<{ steps: readonly string[]; choice: string }>();
  const feedback = response?.steps === pattern.steps ? response.choice : undefined;
  return (
    <>
      <Seen event="relationship_cycle_viewed">
        <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">A pattern you may recognize</h2>
        <ol className="my-5 grid gap-2 md:grid-cols-4">
          {pattern.steps.map((step, i) => (
            <li key={step} className="flex items-center gap-3 rounded-2xl bg-[#fff3eb] p-4 text-sm font-medium text-[#593b36] md:flex-col md:items-start">
              <span className="font-serif text-2xl text-[#a34126]">0{i + 1}</span>{step}
            </li>
          ))}
        </ol>
        <p className="font-semibold">Does this sound familiar?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {['Often', 'Sometimes', 'Not really'].map(choice => (
            <button key={choice} type="button" aria-pressed={feedback === choice} onClick={() => {
              setResponse({ steps: pattern.steps, choice });
              trackQuiz('cycle_feedback');
            }} className="min-h-11 cursor-pointer rounded-full border border-[#e1c9be] px-4 text-sm aria-pressed:bg-[#703828] aria-pressed:text-white">{choice}</button>
          ))}
        </div>
        <p className="mt-4 leading-relaxed text-[#564e60]" aria-live="polite">{feedback === 'Not really'
          ? 'You can set this example aside. Choose a situation below that fits your experience.'
          : pattern.tip}</p>
      </Seen>
      <fieldset className="mt-8">
        <legend className="font-serif text-3xl font-semibold tracking-tight">What would you like to work on?</legend>
        <p className="my-3 text-sm text-[#625969]">Optional. Choose a focus for your example and report. Your score stays the same.</p>
        <div className="grid gap-2 md:grid-cols-2">
          {goalKeys.map(key => (
            <button key={key} type="button" aria-pressed={key === goal} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border border-[#e5dce6] bg-white p-3 text-left text-sm hover:border-[#be7057] aria-pressed:border-[#a34126] aria-pressed:bg-[#fff1e9]" onClick={() => {
              if (goal !== key) trackQuiz('goal_selected');
              onGoal(goal === key ? undefined : key);
            }}>
              <span className="grid size-5 shrink-0 place-items-center rounded-full border border-[#bd998d] text-[#973c23]">{goal === key && <Check size={15} />}</span>
              {goals[key].label}
            </button>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite"><Script key={goal ?? patterns[style].goal} goal={goal ?? patterns[style].goal} /></div>
    </>
  );
}
