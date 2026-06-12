import { questions } from '@/data/questions';
import { AIInsightsPreview, AttachmentStyle, QuizResult } from '@/types';

export interface AIInsightsRequestPayload {
  attachment_style: string;
  anxiety_score: number;
  avoidance_score: number;
  secure_score: number;
  top_selected_signals: string[];
}

export const AI_INSIGHTS_SYSTEM_PROMPT = `You are an attachment theory relationship expert.

Your analysis must be based on the attachment theory framework described in the book "Attached" by Amir Levine and Rachel Heller.

You are NOT a therapist.
You are NOT diagnosing mental health conditions.

Your role is to generate a concise, supportive, evidence-informed relationship insight preview based on a user's attachment style quiz results.

The output should:

1. Be psychologically accurate.
2. Be supportive and non-judgmental.
3. Avoid deterministic language.
4. Use "may", "often", "tend to" instead of absolute statements.
5. Focus on attachment dynamics rather than personality flaws.
6. Provide actionable growth-oriented insights.

Generate exactly three sections:

- Emotional Triggers
- Relationship Pattern
- Growth Focus

Keep each section concise and easy to read.

Return JSON only.`;

const STYLE_LABELS: Record<AttachmentStyle, string> = {
  secure: 'Secure',
  anxious: 'Anxious',
  avoidant: 'Avoidant',
  fearful: 'Fearful-Avoidant'
};

export function buildAIInsightsPayload(
  result: QuizResult,
  answers: Record<number, number>
): AIInsightsRequestPayload {
  const selectedOptions = questions
    .map((question) => {
      const optionIndex = answers[question.id];
      const option = typeof optionIndex === 'number' ? question.options[optionIndex] : undefined;
      return option ? { questionId: question.id, option } : null;
    })
    .filter((value): value is { questionId: number; option: (typeof questions)[number]['options'][number] } => Boolean(value));

  const dominantSignals = selectedOptions
    .filter(({ option }) => option.style === result.style)
    .map(({ option }) => option.text);

  const fallbackSignals = selectedOptions
    .filter(({ option }) => option.style !== result.style)
    .map(({ option }) => option.text);

  const topSignals = [...dominantSignals, ...fallbackSignals].slice(0, 4);

  return {
    attachment_style: STYLE_LABELS[result.style],
    anxiety_score: result.scores.anxious,
    avoidance_score: result.scores.avoidant,
    secure_score: result.scores.secure,
    top_selected_signals: topSignals
  };
}

export function buildAIInsightsUserPrompt(payload: AIInsightsRequestPayload): string {
  return `Generate an AI Insights Preview based on the following attachment assessment results.

Attachment Style:
${payload.attachment_style}

Anxiety Score:
${payload.anxiety_score}

Avoidance Score:
${payload.avoidance_score}

Secure Score:
${payload.secure_score}

Key Response Signals:
${payload.top_selected_signals.map((signal) => `- ${signal}`).join('\n')}

Return JSON:

{
  "emotional_triggers": [],
  "relationship_pattern": "",
  "growth_focus": ""
}

Requirements:

- Emotional triggers should contain 3-4 short phrases.
- Relationship pattern should be 1-2 concise sentences.
- Growth focus should be 1 concise sentence.
- Follow attachment theory principles.
- Avoid clinical diagnosis.
- Avoid deterministic language.`;
}

export function normalizeAIInsights(value: unknown): AIInsightsPreview | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const candidate = value as Partial<AIInsightsPreview>;
  const emotionalTriggers = Array.isArray(candidate.emotional_triggers)
    ? candidate.emotional_triggers
        .filter((item): item is string => typeof item === 'string')
        .map((item) => item.trim())
        .filter(Boolean)
        .slice(0, 4)
    : [];

  const relationshipPattern =
    typeof candidate.relationship_pattern === 'string' ? candidate.relationship_pattern.trim() : '';
  const growthFocus = typeof candidate.growth_focus === 'string' ? candidate.growth_focus.trim() : '';

  if (!emotionalTriggers.length || !relationshipPattern || !growthFocus) {
    return null;
  }

  return {
    emotional_triggers: emotionalTriggers,
    relationship_pattern: relationshipPattern,
    growth_focus: growthFocus
  };
}
