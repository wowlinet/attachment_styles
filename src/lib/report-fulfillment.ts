import { buildReportEmail } from './report-email';
import { generatePaidReport } from '@/lib/generate-paid-report';
import { claimDelivery, completeDelivery, orderToken, requiredEnv, retryDelivery, saveReport, siteUrl } from '@/lib/report-orders';

async function sendReportLink(id: string, email: string) {
  const link = siteUrl(`/report/${id}`);
  link.hash = orderToken(id, 'email');
  const sender = requiredEnv('REPORT_FROM_EMAIL');
  const message = buildReportEmail(link);
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${requiredEnv('REPORT_RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `relationship-report/${id}`,
    },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      from: sender.includes('<') ? sender : `Attachment Styles <${sender}>`,
      to: [email],
      ...message,
    }),
  });
  if (!response.ok) throw new Error(`Report email failed (${response.status}).`);
}

export async function fulfillOrder(id: string) {
  const now = Date.now();
  const lease = new Date(now + 150_000).toISOString();
  const order = await claimDelivery(id, lease, new Date(now).toISOString());
  if (!order) return;

  try {
    if (!order.report) {
      const report = await generatePaidReport(order.answers, order.goal, order.preview);
      const saved = await saveReport(id, lease, report);
      if (!saved) return;
      if (order.mode === 'prod') console.info(JSON.stringify({ event: 'report_generated' }));
    }
    await sendReportLink(id, order.email);
    await completeDelivery(id, lease, new Date().toISOString());
  } catch (error) {
    await retryDelivery(id, lease, new Date(Date.now() + 60_000).toISOString());
    throw error;
  }
}

export async function attemptFulfillment(id: string) {
  try {
    await fulfillOrder(id);
  } catch (error) {
    console.error('[report:fulfillment]', id, error instanceof Error ? error.message : 'Unknown error');
  }
}
