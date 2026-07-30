'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { QuizResult } from '@/types';

type PayPalButtonsInstance = {
  render: (container: HTMLElement) => Promise<void>;
  close?: () => Promise<void>;
};

type PayPalNamespace = {
  Buttons: (options: {
    style?: Record<string, string | boolean>;
    createOrder: () => Promise<string>;
    onApprove: (data: { orderID: string }) => Promise<void>;
    onCancel?: () => void;
    onError?: (error: unknown) => void;
  }) => PayPalButtonsInstance;
};

declare global {
  interface Window {
    paypal?: PayPalNamespace;
  }
}

interface PayPalCheckoutProps {
  result: QuizResult;
  answers: Record<number, number>;
  onApproved: (orderId: string) => Promise<void>;
  onError: (message: string) => void;
}

export default function PayPalCheckout({
  result,
  answers,
  onApproved,
  onError,
}: PayPalCheckoutProps) {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<PayPalButtonsInstance | null>(null);
  const onApprovedRef = useRef(onApproved);
  const onErrorRef = useRef(onError);
  const [sdkReady, setSdkReady] = useState(false);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    onApprovedRef.current = onApproved;
    onErrorRef.current = onError;
  }, [onApproved, onError]);

  useEffect(() => {
    if (!sdkReady || !window.paypal || !containerRef.current) {
      return;
    }

    containerRef.current.innerHTML = '';
    const buttons = window.paypal.Buttons({
      style: {
        layout: 'vertical',
        color: 'gold',
        shape: 'rect',
        label: 'paypal',
        height: '48',
        tagline: false,
      },
      createOrder: async () => {
        onErrorRef.current('');
        const response = await fetch('/api/paypal/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ result, answers }),
        });
        const data = (await response.json()) as { id?: string; error?: string };

        if (!response.ok || !data.id) {
          throw new Error(data.error || 'Unable to start PayPal checkout.');
        }

        return data.id;
      },
      onApprove: async ({ orderID }) => {
        setProcessing(true);
        onErrorRef.current('');

        try {
          const response = await fetch(
            `/api/paypal/orders/${encodeURIComponent(orderID)}/capture`,
            { method: 'POST' }
          );
          const data = (await response.json()) as {
            status?: string;
            error?: string;
          };

          if (!response.ok || data.status !== 'COMPLETED') {
            throw new Error(data.error || 'Payment could not be completed.');
          }

          await onApprovedRef.current(orderID);
          window.location.assign(
            `/thank-you?status=success&orderId=${encodeURIComponent(orderID)}`
          );
        } catch (error) {
          setProcessing(false);
          onErrorRef.current(
            error instanceof Error
              ? error.message
              : 'Payment could not be completed. Please try again.'
          );
          window.location.assign('/thank-you?status=failed');
        }
      },
      onCancel: () => {
        onErrorRef.current('Checkout was cancelled. You have not been charged.');
        window.location.assign('/thank-you?status=cancelled');
      },
      onError: (error) => {
        console.error('[paypal:checkout]', error);
        onErrorRef.current(
          error instanceof Error
            ? error.message
            : 'PayPal checkout is temporarily unavailable.'
        );
        window.location.assign('/thank-you?status=failed');
      },
    });

    buttonsRef.current = buttons;
    void buttons.render(containerRef.current);

    return () => {
      void buttonsRef.current?.close?.();
      buttonsRef.current = null;
    };
  }, [answers, result, sdkReady]);

  if (!clientId) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
        PayPal checkout is being configured. Please contact{' '}
        <a
          href="mailto:support@attachmentstyles.io"
          className="font-semibold underline"
        >
          support@attachmentstyles.io
        </a>{' '}
        if you need help.
      </div>
    );
  }

  const sdkUrl = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
    clientId
  )}&currency=USD&intent=capture&components=buttons`;

  return (
    <div>
      <Script
        id="paypal-js-sdk"
        src={sdkUrl}
        strategy="afterInteractive"
        onLoad={() => setSdkReady(true)}
        onError={() => onError('Unable to load PayPal checkout. Please try again.')}
      />
      {!sdkReady && (
        <div className="flex items-center justify-center gap-3 rounded-2xl bg-[#f6f7fa] p-4 text-sm text-[#6f7787]">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#d5d8e0] border-t-[#3569ea]" />
          Loading secure checkout…
        </div>
      )}
      {processing && (
        <div className="mb-3 rounded-2xl bg-[#edf3ff] p-4 text-center text-sm font-medium text-[#315cb8]">
          Payment received. Preparing your report…
        </div>
      )}
      <div ref={containerRef} className={processing ? 'pointer-events-none opacity-50' : ''} />
    </div>
  );
}
