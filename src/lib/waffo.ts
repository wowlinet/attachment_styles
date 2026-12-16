import { WaffoPancake } from '@waffo/pancake-ts';
import { requiredEnv } from '@/lib/report-orders';

export function waffoMode() {
  const mode = requiredEnv('WAFFO_ENV');
  if (mode !== 'test' && mode !== 'prod') throw new Error('Set WAFFO_ENV to test or prod.');
  return mode;
}

export function waffoClient() {
  return new WaffoPancake({
    merchantId: requiredEnv('WAFFO_MERCHANT_ID'),
    privateKey: requiredEnv('WAFFO_PRIVATE_KEY'),
    fetch: (input, init) => fetch(input, { ...init, signal: AbortSignal.timeout(8000) }),
  });
}
