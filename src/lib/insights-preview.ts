import { questions } from '@/data/questions';
import type { AIInsightsPreview } from '@/types';

function shortText(value: unknown, limit: number) {
  if (typeof value !== 'string') return undefined;
  const text = value.trim();
  return text && text.length <= limit ? text : undefined;
}

function phrases(value: unknown) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map(item => shortText(item, 140)).filter((s): s is string => !!s))];
}

// Normalize each section separately. An invalid reference must never change the displayed answers.
export function normalizeAIInsights(value: unknown): AIInsightsPreview | null {
  if (!value || typeof value !== 'object') return null;
  const candidate = value as AIInsightsPreview;
  const preview: AIInsightsPreview = {};
  const ids = candidate.answer_analysis?.question_ids;
  const summary = shortText(candidate.answer_analysis?.summary, 480);
  if (summary && Array.isArray(ids) && ids.length === 3 && new Set(ids).size === 3 &&
      ids.every(id => questions.some(question => question.id === id))) {
    preview.answer_analysis = { question_ids: ids, summary };
  }
  const conflict = shortText(candidate.inner_conflict, 360);
  if (conflict) preview.inner_conflict = conflict;

  const rawSteps = candidate.relationship_cycle?.steps;
  const steps = phrases(rawSteps);
  const tip = shortText(candidate.relationship_cycle?.tip, 280);
  if (tip && rawSteps?.length === 4 && steps.length === 4) {
    preview.relationship_cycle = { steps, tip };
  }
  const triggers = phrases(candidate.emotional_triggers).slice(0, 4);
  if (triggers.length) preview.emotional_triggers = triggers;
  const pattern = shortText(candidate.relationship_pattern, 600);
  if (pattern) preview.relationship_pattern = pattern;
  const focus = shortText(candidate.growth_focus, 360);
  if (focus) preview.growth_focus = focus;
  return Object.keys(preview).length ? preview : null;
}

export function isCompletePreview(preview: AIInsightsPreview | null) {
  return !!(preview?.answer_analysis && preview.inner_conflict && preview.relationship_cycle &&
    preview.emotional_triggers && preview.relationship_pattern && preview.growth_focus);
}
