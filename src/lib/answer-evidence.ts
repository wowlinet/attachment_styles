import { questions } from '@/data/questions';
import type { AIInsightsPreview, AttachmentStyle, QuizResult } from '@/types';

const meaning = {
  secure: 'balancing closeness with independence',
  anxious: 'looking for reassurance when things feel uncertain',
  avoidant: 'protecting your independence',
  fearful: 'wanting closeness while feeling wary of it',
};

const balance = {
  secure: 'You may find it possible to ask for support and still make your own decisions. Where does that balance feel easiest?',
  anxious: 'You may want reassurance and also worry about asking for too much. What would help you ask directly?',
  avoidant: 'You may value time on your own and still want someone to understand you. What feels comfortable to share?',
  fearful: 'You may want to be close and also need time to feel safe. What would make a small step toward connection feel manageable?',
};

export function answerEvidence(result: QuizResult, answers: Record<number, number>, insights?: AIInsightsPreview | null) {
  const ranked = (Object.keys(result.scores) as AttachmentStyle[])
    .filter(key => result.scores[key] > 0)
    .sort((a, b) => result.scores[b] - result.scores[a]);
  const other = ranked.find(key => key !== result.style);
  const tied = ranked.filter(key => result.scores[key] === result.scores[result.style]);
  const selected = questions.map(q => ({ question: q, answer: q.options[answers[q.id]] }));
  const defaults = selected.filter(item => item.answer?.style === result.style).slice(0, other ? 2 : 3);
  const contrast = other && selected.find(item => item.answer?.style === other);
  if (contrast) defaults.push(contrast);
  const analysis = insights?.answer_analysis;
  const examples = analysis?.question_ids.map(id => selected.find(item => item.question.id === id)!) ?? defaults;
  const summary = analysis?.summary ?? (tied.length > 1
          ? 'Explore how these patterns fit different situations.'
          : `Your most frequent theme was ${meaning[result.style]}.${other ? ` You also chose answers about ${meaning[other]}.` : ''}`);
  return { tied, examples, summary, balance: insights?.inner_conflict ?? balance[result.style] };
}
