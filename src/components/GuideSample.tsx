import { GuideCardView } from './GuideCardView';
import { dayCard, scriptCard } from './guidePresentation';

export default function GuideSample() {
  return (
    <div className="mt-3 space-y-4 rounded-3xl bg-[#f8f7f2] p-4 text-left sm:p-6">
      <p className="text-sm leading-relaxed text-[#50625b]">Sample pages · A fictional reader wants to take space without losing contact. Your guide uses your answers and practice focus.</p>
      <GuideCardView card={scriptCard({
        situation: 'When you need a pause during an argument',
        reaction: 'You may want to end the conversation as soon as you feel cornered.',
        need: 'Time to settle down and a clear way back into the conversation.',
        avoid: 'Leaving the other person guessing about when you’ll return.',
        say: 'I want to hear you, but I’m getting overwhelmed. Can we take twenty minutes and come back at seven?',
        follow: 'I’m back. Can we start with what felt most important to you?',
      }, 0)} />
      <GuideCardView card={dayCard({
        title: 'Spot the first signal', minutes: '5 min',
        exercise: 'Think of a recent disagreement. Write down the first moment you wanted to leave and what you noticed in your body.',
        reflection: 'How could you ask for a pause a little earlier next time?',
      }, 0)} />
    </div>
  );
}
