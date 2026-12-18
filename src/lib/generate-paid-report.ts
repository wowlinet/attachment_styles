import {
  buildPremiumReportPayload,
  buildPremiumReportUserPrompt,
  normalizePremiumReport,
  STYLE_LABELS,
  PREMIUM_REPORT_SYSTEM_PROMPT
} from '@/lib/premium-report';
import type { AIInsightsPreview } from '@/types';
import { guideContext, guidePrompt, makeGuide } from './paid-guide';
import { patterns, type Goal } from '@/lib/relationship-guide';
import { calculateResult } from '@/lib/quiz';

export async function generatePaidReport(answers: Record<number, number>, goal?: Goal, preview?: AIInsightsPreview) {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) throw new Error('Report generation is not configured.');

  const result = calculateResult(answers);
  const promptPayload = buildPremiumReportPayload(result, answers);
  const focus = goal ?? patterns[promptPayload.primary_style].goal;
  const context = guideContext(result, answers, focus, preview);
  const response = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(95_000),
    body: JSON.stringify({
      model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
      thinking: { type: 'disabled' },
      messages: [
        { role: 'system', content: PREMIUM_REPORT_SYSTEM_PROMPT },
        { role: 'user', content: buildPremiumReportUserPrompt(promptPayload) + guidePrompt(context) }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 5800
    })
  });

  if (!response.ok) throw new Error(`Report generation failed (${response.status}).`);
  const data = await response.json();
  const choice = data?.choices?.[0];
  if (choice?.finish_reason === 'length' || typeof choice?.message?.content !== 'string') {
    throw new Error('Incomplete report response.');
  }

  const parsed = JSON.parse(choice.message.content);
  const report = normalizePremiumReport(parsed);
  if (!report) throw new Error('Invalid premium report response.');

  const { primary_style, secondary_style } = promptPayload;
  if (report.relationship_blueprint.title.length > 115) {
    report.relationship_blueprint.title = patterns[primary_style].title;
  }
  report.core_attachment_analysis.primary_style = STYLE_LABELS[primary_style];
  report.core_attachment_analysis.secondary_style = secondary_style ? STYLE_LABELS[secondary_style] : '';
  report.guide = makeGuide(parsed.guide, context, primary_style, focus);
  return report;
}
