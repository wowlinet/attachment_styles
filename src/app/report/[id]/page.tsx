import type { Metadata } from 'next';
import PurchasedReport from '@/components/PurchasedReport';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: 'no-referrer',
};

export default async function PurchasedReportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <PurchasedReport id={id} />;
}
