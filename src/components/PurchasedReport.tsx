'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ReportView from '@/components/ReportView';
import type { PremiumReport, QuizResult } from '@/types';

export default function PurchasedReport({ id }: { id: string }) {
  const [purchase, setPurchase] = useState<{ report: PremiumReport; quizResult: QuizResult }>();
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    async function readReport() {
      const token = window.location.hash.slice(1);
      try {
        const response = await fetch(`/api/checkout/${encodeURIComponent(id)}?view=report`, {
          method: token ? 'POST' : 'GET',
          headers: token ? { 'Content-Type': 'application/json' } : undefined,
          body: token ? JSON.stringify({ token }) : undefined,
          signal: controller.signal,
          cache: 'no-store',
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Unable to open your report. Please reload and try again.');
        if (token) window.history.replaceState(null, '', window.location.pathname);
        if (data.report) {
          setPurchase({ report: data.report, quizResult: data.quizResult });
        } else {
          window.location.replace(`/checkout/return?order=${encodeURIComponent(id)}`);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error.message : 'Unable to open your report.');
        }
      }
    }
    void readReport();
    return () => controller.abort();
  }, [id]);

  if (purchase) {
    return <div data-clarity-mask="true"><ReportView purchased={{ ...purchase, progressId: id }} /></div>;
  }
  return (
    <div className="mx-auto min-h-[55vh] max-w-xl px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold text-warm-900">Your relationship guide</h1>
      <p role="status" className="mt-4 text-warm-700">{error || 'Opening your report…'}</p>
      {error && <Link className="mt-5 inline-block underline" href="/contact">Contact support</Link>}
    </div>
  );
}
