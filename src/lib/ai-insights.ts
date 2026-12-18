import { questions } from '@/data/questions';
import type { QuizResult } from '@/types';

export const AI_INSIGHTS_SYSTEM_PROMPT = `Write a short, compassionate, English-language reflection on a 12-question attachment quiz.
Use attachment concepts from Attached by Amir Levine and Rachel Heller as a framework. Ground every observation in the selected responses. Scores count choices, not clinical measurements. Respect tied scores and mixed responses.
Address the reader as "you". Describe possibilities, never diagnoses or fixed traits. Do not infer trauma, childhood experiences, motives, a partner's behavior, or events that were not reported. Do not invent a problem for someone with consistent answers.
Return one JSON object only, with plain text values and no markdown.`;

export function buildAIInsightsPayload(result: QuizResult, answers: Record<number, number>) {
  return {
    primary_style: result.style,
    scores: result.scores,
    responses: questions.map(({ id, text, options }) => {
      const selected = options[answers[id]];
      return { id, question: text, answer: selected.text, style: selected.style };
    }),
  };
}

export function buildAIInsightsUserPrompt(payload: ReturnType<typeof buildAIInsightsPayload>): string {
  return `Read all responses and fill this exact JSON structure. Replace all example values. Use double quotes and commas between fields. Both inner_conflict and relationship_cycle are top-level fields.

{
  "answer_analysis": {
    "question_ids": [1, 2, 3],
    "summary": "Explain the connection between three answers."
  },
  "inner_conflict": "Describe two needs in one string.",
  "relationship_cycle": {
    "steps": ["Cue", "Feeling", "Response", "Effect"],
    "tip": "Suggest one action."
  },
  "emotional_triggers": ["First trigger", "Second trigger", "Third trigger"],
  "relationship_pattern": "Explain how the pattern can affect communication.",
  "growth_focus": "Suggest a practical exercise."
}

- answer_analysis: an object with "question_ids" (exactly three distinct integer IDs from responses) and "summary" (up to 45 words). Choose the most revealing combination across situations. Explain how those specific answers fit together or differ. Do not quote, print IDs, or simply restate the type.
- inner_conflict: up to 35 words about two needs suggested by those answers and how they coexist. If they are aligned, explain that balance without implying conflict.
- relationship_cycle: an object with "steps" (exactly four distinct strings of at most 12 words each) and "tip" (one specific action, up to 25 words). Use one concrete situation from the answers. Trace a cue, a feeling or need, a possible response, then how it might reinforce the pattern. A healthy cycle is valid. The tip should address one step.
- emotional_triggers: an array of 3 or 4 short phrases.
- relationship_pattern: one or two sentences on how the pattern might affect communication. Add a perspective beyond the four steps.
- growth_focus: one short, practical exercise different from the cycle tip.

Quiz data:
${JSON.stringify(payload)}`;
}
