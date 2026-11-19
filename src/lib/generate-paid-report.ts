import {
  buildPremiumReportPayload,
  buildPremiumReportUserPrompt,
  normalizePremiumReport,
  PREMIUM_REPORT_SYSTEM_PROMPT
} from '@/lib/premium-report';
import { calculateResult } from '@/lib/quiz';

export async function generatePaidReport(answers: Record<number, number>) {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) throw new Error('Report generation is not configured.');

  const promptPayload = buildPremiumReportPayload(calculateResult(answers), answers);
  const response = await fetch('https://api.deepseek.com/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(95_000),
    body: JSON.stringify({
      model: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
      thinking: { type: 'disabled' },
      messages: [
        { role: 'system', content: PREMIUM_REPORT_SYSTEM_PROMPT },
        { role: 'user', content: buildPremiumReportUserPrompt(promptPayload) }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 3000
    })
  });

  if (!response.ok) throw new Error(`Report generation failed (${response.status}).`);
  const data = await response.json();
  const choice = data?.choices?.[0];
  if (choice?.finish_reason === 'length' || typeof choice?.message?.content !== 'string') {
    throw new Error('Incomplete report response.');
  }

  const report = normalizePremiumReport(JSON.parse(choice.message.content));
  if (!report) throw new Error('Invalid premium report response.');

  return report;
}
