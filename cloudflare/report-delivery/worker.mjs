const endpoint = 'https://attachmentstyles.io/api/internal/report-delivery';

const worker = {
  async scheduled(controller, env) {
    // The next minute is the retry. Do not replay failed batches immediately.
    controller.noRetry();
    const secret = env.REPORT_CRON_SECRET?.trim();
    if (!secret) throw new Error('Missing REPORT_CRON_SECRET');
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}` },
      redirect: 'manual',
      signal: AbortSignal.timeout(125_000),
    });
    if (!response.ok) throw new Error(`Report delivery HTTP ${response.status}`);
    const { checked, failed } = await response.json();
    if (!Number.isSafeInteger(checked) || checked < 0 || failed !== 0) {
      throw new Error('Invalid or unsuccessful delivery result');
    }
    console.info({ event: 'report_delivery', checked, failed });
  },
};

export default worker;
