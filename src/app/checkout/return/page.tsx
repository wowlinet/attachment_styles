import type { Metadata } from 'next';
import CheckoutStatus from '@/components/CheckoutStatus';

export const metadata: Metadata = {
  title: 'Report order status',
  robots: { index: false, follow: false },
};

export default async function CheckoutReturn({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  return <CheckoutStatus order={typeof order === 'string' ? order : ''} />;
}
