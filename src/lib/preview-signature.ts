import { createHmac, timingSafeEqual } from 'node:crypto';
import { normalizeAIInsights } from './insights-preview';
import type { AIInsightsPreview } from '@/types';

export function signPreview(answers: Record<number, number>, preview: AIInsightsPreview) {
  const secret = process.env.REPORT_ACCESS_SECRET?.trim();
  if (!secret || secret.length < 32) return undefined;
  return createHmac('sha256', secret).update('quiz-preview:v1:')
    .update(JSON.stringify([answers, preview])).digest('base64url');
}

export function verifyPreview(answers: Record<number, number>, value: unknown, signature: unknown) {
  if (typeof signature !== 'string' || !/^[\w-]{43}$/.test(signature)) return;
  const preview = normalizeAIInsights(value);
  if (!preview) return;
  const expected = signPreview(answers, preview);
  if (expected && timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return preview;
}
