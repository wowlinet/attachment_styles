import { parseCompletionJson } from '@/lib/completion-json';
import {
  buildPremiumReportPayload,
  buildPremiumReportUserPrompt,
  normalizePremiumReport,
  STYLE_LABELS,
  PREMIUM_REPORT_SYSTEM_PROMPT
} from '@/lib/premium-report';
import type { AIInsightsPreview } from '@/types';
import { guideContext, guidePrompt, hasGuideContent, makeGuide } from '@/lib/paid-guide';
import { patterns, type Goal } from '@/lib/relationship-guide';
import { calculateResult } from '@/lib/quiz';

class GenerationError extends Error {
  constructor(reason: string, readonly retryable = true) {
    super(reason);
  }
}

async function requestReport(apiKey: string, prompt: string, attempt: number, signal: AbortSignal) {
  const response = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    signal,
    body: JSON.stringify({
      model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
      thinking: { type: 'disabled' },
      messages: [
        { role: 'system', content: PREMIUM_REPORT_SYSTEM_PROMPT },
        { role: 'user', content: prompt }
      ],
      response_format: { type: 'json_object' },
      temperature: attempt === 1 ? 0.3 : 0,
      max_tokens: 5800
    })
  });

  if (!response.ok) {
    // Let the existing order queue handle rate limits and configuration failures.
    throw new GenerationError(`DeepSeek HTTP ${response.status}`, response.status >= 500 || response.status === 408);
  }
  const data = await response.json();
  const choice = data?.choices?.[0];
  const content = choice?.message?.content;
  if (choice?.finish_reason !== 'stop' || typeof content !== 'string' || !content.trim()) {
    throw new GenerationError(choice?.finish_reason === 'length' ? 'Truncated completion' : 'Incomplete completion');
  }

  const parsed = parseCompletionJson(content, 'paid', attempt);
  const report = normalizePremiumReport(parsed);
  if (!report) throw new GenerationError('Missing report sections');
  if (!parsed || typeof parsed !== 'object' || !('guide' in parsed) || !hasGuideContent(parsed.guide)) {
    throw new GenerationError('Incomplete workbook');
  }
  return { report, guide: parsed.guide };
}

export async function generatePaidReport(answers: Record<number, number>, goal?: Goal, preview?: AIInsightsPreview) {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) throw new Error('Report generation is not configured.');

  const result = calculateResult(answers);
  const payload = buildPremiumReportPayload(result, answers);
  const { primary_style, secondary_style } = payload;
  const focus = goal ?? patterns[primary_style].goal;
  const context = guideContext(result, answers, focus, preview);
  const prompt = buildPremiumReportUserPrompt(payload) + guidePrompt(context);

  // Both attempts share a budget, leaving time for storage and email in the 120s handler.
  const signal = AbortSignal.timeout(80_000);
  for (let attempt = 1; ; attempt++) {
    try {
      const { report, guide } = await requestReport(apiKey, prompt, attempt, signal);
      const profile = report.core_attachment_analysis;
      const overview = report.relationship_blueprint.summary + ' ' + profile.overview;
      if (!context.tied.length && /\b(?:tie (?:is )?between|tied (?:at|for|across)|scores? (?:are |is )?tied)\b/i.test(overview)) {
        throw new GenerationError('Inconsistent score summary');
      }
      if (report.relationship_blueprint.title.length > 115) {
        report.relationship_blueprint.title = patterns[primary_style].title;
      }
      profile.primary_style = STYLE_LABELS[primary_style];
      profile.secondary_style = secondary_style ? STYLE_LABELS[secondary_style] : '';
      report.guide = makeGuide(guide, context, primary_style, focus);
      return report;
    } catch (error) {
      // Never log the provider body or a parser exception containing personal answers.
      const reason = error instanceof SyntaxError ? 'Invalid report JSON' : 'Report request failed';
      const failure = error instanceof GenerationError ? error : new GenerationError(signal.aborted ? 'Generation timeout' : reason);
      console.warn('[report:generation]', { attempt, reason: failure.message });
      if (attempt >= 2 || signal.aborted || !failure.retryable) throw failure;
    }
  }
}
