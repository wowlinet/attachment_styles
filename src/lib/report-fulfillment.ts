import { generatePaidReport } from '@/lib/generate-paid-report';
import { orderToken, requiredEnv, siteUrl, updateOrder } from '@/lib/report-orders';

async function sendReportLink(id: string, email: string) {
  const link = siteUrl(`/report/${id}`);
  link.hash = orderToken(id, 'email');
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${requiredEnv('REPORT_RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `relationship-report/${id}`,
    },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      from: requiredEnv('REPORT_FROM_EMAIL'),
      to: [email],
      subject: 'Your personalized relationship report is ready',
      text: `View your personalized relationship report:\n\n${link.href}\n\nKeep this private link to access your report later.`,
    }),
  });
  if (!response.ok) throw new Error(`Report email failed (${response.status}).`);
}

export async function fulfillOrder(id: string) {
  const now = Date.now();
  const lease = new Date(now + 150_000).toISOString();
  const order = await updateOrder(id, {
    state: 'in.(paid,ready)',
    delivered_at: 'is.null',
    or: `(lease_until.is.null,lease_until.lt.${new Date(now).toISOString()})`,
  }, { lease_until: lease });
  if (!order) return;

  const ownership = { lease_until: `eq.${lease}` };
  try {
    if (!order.report) {
      const report = await generatePaidReport(order.answers);
      const saved = await updateOrder(id, ownership, { report, state: 'ready' });
      if (!saved) return;
    }
    await sendReportLink(id, order.email);
    await updateOrder(id, ownership, { delivered_at: new Date().toISOString(), lease_until: null });
  } catch (error) {
    await updateOrder(id, ownership, { lease_until: new Date(Date.now() + 60_000).toISOString() });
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
