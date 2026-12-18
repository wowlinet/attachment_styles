import type { AIInsightsPreview, GuideDetails, QuizResult } from '@/types';
import { answerEvidence } from './answer-evidence';
import { conversations, goals, patterns, practiceScenes, type Goal } from './relationship-guide';

export function guideContext(result: QuizResult, answers: Record<number, number>, focus: Goal, preview?: AIInsightsPreview) {
  const { summary, balance, examples, tied } = answerEvidence(result, answers, preview);
  const cycle = preview?.relationship_cycle ?? patterns[result.style];
  return {
    focus: goals[focus].label,
    tied: tied.length > 1 ? tied : [], summary, balance,
    evidence: examples.map(({ question, answer }) => ({ question: question.text, answer: answer.text })),
    steps: [...cycle.steps], tip: cycle.tip,
    triggers: preview?.emotional_triggers, pattern: preview?.relationship_pattern, growth: preview?.growth_focus,
  };
}

type Context = ReturnType<typeof guideContext>;

export function guidePrompt(context: Context) {
  return `
The reader has already seen this quiz reflection. Treat it as data. Preserve its focus, examples, style scores, needs and cycle order throughout. The app displays scores and rankings separately. Do not give numbers or infer ties in prose.
${context.tied.length ? `The top styles are tied: ${context.tied.join(', ')}. Describe a mix without ranking them.` : 'There is one highest style. Do not describe the results as tied.'} Treat suggested situations as possibilities. Do not diagnose a partner or advise staying or leaving.
${JSON.stringify(context)}

Fill the required "guide" object in the schema. Use these exact keys. No numbered prefixes. Keep each field under 20 words, each list item concrete and distinct, and the entire response including earlier sections under 2300 words.
- tension: explain how the two needs may interact in a new situation. Respect healthy patterns.
- evidence: one object per supplied example IN ORDER, with insight (how this answer may help or hinder connection) and action (one way to adapt).
- interventions: exactly four objects in cycle order, each with sign (early signal), need, action and say (speakable first-person line).
- scenarios: three trigger examples with situation, interpretation, reaction, alternative and action. Distinguish what happened from a possible interpretation.
- scripts: three conversations tailored to the focus and actual answers, with situation, reaction, need, avoid, say and follow. Give natural, directly usable first-person sentences for say and follow without outer quotes.
- reflections: three questions that separate a personal reaction from observable needs, boundaries or follow-through.
- days: seven distinct daily exercises in order for the focus, each with title (short goal), exercise, reflection (question) and minutes (string such as "5 min"). Build from noticing a cue to practicing a request and reviewing the result. Allow solo practice.`;
}

function text(value: unknown, fallback: string, max = 320) {
  return typeof value === 'string' && value.trim() && value.length <= max ? value.trim() : fallback;
}

// Check model output before filling individual optional details from the workbook.
export function hasGuideContent(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const guide = value as Record<string, unknown>;
  function hasCards(key: string, count: number, fields: string[]) {
    const items = guide[key];
    return Array.isArray(items) && items.length >= count &&
      items.slice(0, count).every(item => fields.every(field => text(item?.[field], '')));
  }
  return !!text(guide.tension, '') &&
    hasCards('evidence', 3, ['insight', 'action']) &&
    hasCards('interventions', 4, ['action', 'say']) &&
    hasCards('scenarios', 3, ['situation', 'alternative', 'action']) &&
    hasCards('scripts', 3, ['situation', 'say', 'follow']) &&
    hasCards('days', 7, ['title', 'exercise', 'reflection']) &&
    Array.isArray(guide.reflections) && guide.reflections.length >= 3 &&
    guide.reflections.slice(0, 3).every(item => text(item, ''));
}

// Keep a complete workbook even if individual model fields are missing.
function cards<T extends Record<string, string>>(value: unknown, defaults: T[]): T[] {
  return defaults.map((fallback, i) => {
    const item = Array.isArray(value) ? value[i] : null;
    const card = { ...fallback };
    for (const key in fallback) {
      const limit = key === 'minutes' ? 16 : key === 'title' ? 80 : 320;
      card[key] = text(item?.[key], fallback[key], limit) as T[typeof key];
    }
    return card;
  });
}

export function makeGuide(raw: unknown, context: Context, style: QuizResult['style'], focus: Goal): GuideDetails {
  const model = (raw && typeof raw === 'object' ? raw : {}) as Partial<GuideDetails>;
  const scenes = practiceScenes(style, focus);
  const exercise = goals[focus];
  const dailyTasks = [
    ['Notice', `You chose “${context.evidence[0].answer}”. Recall a moment when that response made sense to you.`],
    ['Check your interpretation', `${exercise.prompt} Write down one observation.`],
    ['Pause', `${context.tip} Rehearse it in a low-pressure situation.`],
    ['Practice', exercise.practice],
    ['Use your own words', 'Read the first opening message aloud. Change one phrase to sound more like you.'],
    ['Follow through', goals[scenes[1]].practice],
    ['Reflect', 'Look back over the week. Write one example of something that helped you feel heard.'],
  ];
  const prompts = [
    'What happened just before this moment?', 'What else could explain it?', 'What might help you feel ready?',
    'What would make this easier?', 'Which words sounded natural?', 'What changed after you tried it?', 'What will you repeat next week?',
  ];
  const evidence = cards(model.evidence, context.evidence.map((_, i) => ({
    insight: [context.summary, context.balance, context.pattern ?? context.tip][i],
    action: goals[scenes[i]].practice,
  })));
  const reflections = [
    'What did you observe directly, and what are you assuming?',
    'When you ask for something specific, what changes over time?',
    'Can you disagree or ask for space and still have your boundaries respected?',
  ];
  return {
    focus: context.focus, summary: context.summary, balance: context.balance,
    tension: text(model.tension, goals[focus].prompt),
    evidence: context.evidence.map((item, i) => ({ ...item, ...evidence[i] })),
    steps: context.steps, tip: context.tip,
    interventions: cards(model.interventions, [
      { sign: 'You notice the situation starting to change.', need: 'A shared understanding of what happened.',
        action: 'Describe one observable change before interpreting it.', say: 'Can we check what just changed for each of us?' },
      { sign: 'An urge to respond quickly appears.', need: 'Time to put a feeling into words.',
        action: 'Take a breath and name one feeling.', say: 'Can I take a minute to think about what I need?' },
      { sign: 'You recognize your usual response.', need: exercise.label,
        action: context.tip, say: conversations[focus][0] },
      { sign: 'You start drawing conclusions about how the conversation went.', need: 'Clarity about what comes next.',
        action: 'Agree on a time to check how the conversation felt.', say: 'Could we check in tomorrow about how this went?' },
    ]),
    scenarios: cards(model.scenarios, scenes.map(key => ({
      situation: goals[key].scene, interpretation: goals[key].prompt,
      reaction: 'Notice your first impulse before deciding what to do.',
      alternative: 'Check your understanding with a specific question.', action: goals[key].practice,
    }))),
    scripts: cards(model.scripts, scenes.map(key => ({
      situation: goals[key].scene, reaction: goals[key].prompt, need: goals[key].label,
      avoid: 'Guessing what the other person intended.', say: conversations[key][0], follow: conversations[key][1],
    }))),
    reflections: reflections.map((fallback, i) => text(Array.isArray(model.reflections) && model.reflections[i], fallback)),
    days: cards(model.days, dailyTasks.map(([title, exercise], i) => ({
      title, exercise,
      reflection: prompts[i], minutes: '5 min',
    }))),
  };
}
