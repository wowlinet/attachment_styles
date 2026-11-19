'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const messages = {
  pending: ['Confirming your payment', 'This page updates when Waffo confirms your payment. If you left checkout before paying, you can return to your saved quiz result.'],
  paid: ['Preparing your report', 'Payment confirmed. You can leave this page and open your report from the delivery email when it is ready.'],
  ready: ['Your report is ready', 'Open your full report to see your relationship patterns and personalized growth roadmap.'],
  unavailable: ['Order status unavailable', 'Open the private link in your delivery email, or contact support with the reference from your receipt.'],
} as const;

export default function CheckoutStatus({ order }: { order: string }) {
  const [state, setState] = useState<keyof typeof messages>(order ? 'pending' : 'unavailable');

  useEffect(() => {
    if (!order) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      try {
        const response = await fetch(`/api/checkout/${encodeURIComponent(order)}`, {
          signal: controller.signal, cache: 'no-store',
        });
        if (response.status === 404) {
          setState('unavailable');
          return;
        }
        if (response.ok) {
          const { state } = await response.json();
          setState(state);
          if (state === 'ready') return;
        }
      } catch {
        // Retry temporary connection failures while the page is open.
      }
      if (!controller.signal.aborted) timer = setTimeout(poll, 4000);
    }

    void poll();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [order]);

  const [title, description] = messages[state];
  return (
    <div className="min-h-[65vh] bg-cream px-6 py-20">
      <section className="mx-auto max-w-xl rounded-3xl border border-warm-200 bg-white p-8 sm:p-12">
        <div role="status">
          <h1 className="text-3xl font-semibold text-warm-900">{title}</h1>
          <p className="mt-4 leading-7 text-warm-700">{description}</p>
        </div>
        {state === 'ready' && (
          <Link className="mt-6 inline-block rounded-full bg-peach-500 px-6 py-3 font-semibold text-white" href={`/report/${encodeURIComponent(order)}`}>
            View my full report
          </Link>
        )}
        {state === 'pending' && <Link className="mt-6 inline-block underline" href="/test">Back to your result</Link>}
        {(state === 'paid' || state === 'unavailable') && <Link className="mt-6 inline-block underline" href="/contact">Contact support</Link>}
      </section>
    </div>
  );
}
