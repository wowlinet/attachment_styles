import type { AttachmentStyle } from '@/types';

export const goals = {
  space: {
    label: 'Stop pulling away when I feel overwhelmed',
    scene: 'When you need a break',
    prompt: 'Do you want the conversation to end, or would a little time help you stay in it?',
    script: 'I care about this conversation. I need a little time to settle down. Can we pick it up again at seven?',
    practice: 'Pick a realistic time to reconnect and set a reminder to follow through.',
  },
  uncertainty: {
    label: 'Handle uncertainty without overthinking',
    scene: 'When a reply is late',
    prompt: 'What do you know about the delay, and what are you filling in yourself?',
    script: 'I’m looking forward to seeing you. Could you let me know by five if we’re still on for tonight?',
    practice: 'Write down one observable fact and two possible explanations before deciding whether to follow up.',
  },
  availability: {
    label: 'Recognize when someone is available for a relationship',
    scene: 'When plans keep falling through',
    prompt: 'When plans change, does the other person help make new ones?',
    script: 'I like spending time with you. When plans change, it helps me to have another date in mind. What works for you?',
    practice: 'Look back at the last two changes of plan. Note who suggested a new time and whether it happened.',
  },
  conflict: {
    label: 'Talk through conflict without escalating',
    scene: 'When a disagreement gets heated',
    prompt: 'What is the one decision you need to make together today?',
    script: 'I think we’re talking past each other. Can we each take a minute to explain what mattered most about last night?',
    practice: 'Rehearse summarizing one point of disagreement without using “always” or “never.”',
  },
  needs: {
    label: 'Check whether my needs are being met',
    scene: 'When a boundary needs attention',
    prompt: 'Have you made a specific request? How has the other person responded over time?',
    script: 'I need some quiet time after work. Could we wait until after dinner to talk through our plans?',
    practice: 'Identify one request you made recently. Write down what changed afterward and what still needs attention.',
  },
  connection: {
    label: 'Build a steadier connection',
    scene: 'When you want more time together',
    prompt: 'What small routine would help you feel connected on a busy week?',
    script: 'I miss our walks together. Would you like to take a short walk after dinner on Thursday?',
    practice: 'Choose one small shared routine and suggest a time that leaves room for either person to adjust.',
  },
};

export type Goal = keyof typeof goals;
export const goalKeys = Object.keys(goals) as Goal[];
export function isGoal(value: unknown): value is Goal {
  return typeof value === 'string' && Object.hasOwn(goals, value);
}

export const patterns = {
  fearful: {
    title: 'Find a way back after pulling away',
    steps: ['You want to feel close', 'Opening up starts to feel risky', 'You step back to feel safer', 'The distance makes you miss the connection'],
    tip: 'Before stepping back, try naming both needs. You can care about someone and still need time.',
    goal: 'space',
  },
  avoidant: {
    title: 'Stay close while keeping your independence',
    steps: ['Someone asks for more time together', 'Your own plans feel at risk', 'You keep your thoughts to yourself', 'They may ask again because they are unsure'],
    tip: 'Name what you can offer alongside the time you want for yourself.',
    goal: 'needs',
  },
  anxious: {
    title: 'Ask for reassurance when a reply feels overdue',
    steps: ['Contact slows down', 'You wonder if something changed', 'You reach out for reassurance', 'Relief may last until the next gap'],
    tip: 'Pause before sending another message. Separate the change you noticed from what you fear it means.',
    goal: 'uncertainty',
  },
  secure: {
    title: 'Keep your connection strong through change',
    steps: ['Something feels different', 'You check what each person needs', 'You agree on a small adjustment', 'Following through makes the next check-in easier'],
    tip: 'When an agreement works, say which part helped. That makes it easier to repeat.',
    goal: 'connection',
  },
} as const satisfies Record<AttachmentStyle, { title: string; steps: readonly string[]; tip: string; goal: Goal }>;

export const conversations: Record<Goal, [string, string]> = {
  space: ['I’m starting to shut down. Could we take a walk separately and meet back here in half an hour?', 'I’m back as promised. Can we start with the part that hurt most?'],
  uncertainty: ['I noticed our usual check-ins changed this week. Could we talk about what works for both of us now?', 'Would a quick heads-up on busy days be realistic for you?'],
  availability: ['I’d like to see each other regularly. How much time do you want to make for dating right now?', 'Could we choose our next date together before we leave today?'],
  conflict: ['I got defensive earlier. Can we go back to what you were trying to tell me?', 'Let me check that I understood. Was it the change of plans or how late I told you?'],
  needs: ['When I share a hard day, it helps to feel heard first. Could you listen for a few minutes?', 'Thanks for listening. Would now be a good time to talk through ideas together?'],
  connection: ['I enjoyed having breakfast together last weekend. Would you like to do that again?', 'Which morning would fit your schedule? We could keep it short.'],
};

export function practiceScenes(style: AttachmentStyle, focus: Goal) {
  return Array.from(new Set<Goal>([focus, patterns[style].goal, 'conflict', 'connection', 'needs'])).slice(0, 3);
}
