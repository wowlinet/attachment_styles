import { createHash, randomUUID } from 'crypto';
import { RELATIONSHIP_REPORT_PRODUCT } from '@/lib/product';
import { QuizResult } from '@/types';

type PayPalOrder = {
  id?: string;
  status?: string;
  purchase_units?: Array<{
    custom_id?: string;
    reference_id?: string;
    amount?: {
      currency_code?: string;
      value?: string;
    };
  }>;
  details?: Array<{
    issue?: string;
    description?: string;
  }>;
  message?: string;
};

const PAYPAL_API_BASE =
  process.env.PAYPAL_ENV === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';

function getCredentials() {
  const clientId =
    process.env.PAYPAL_CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error('PayPal credentials are not configured on the server.');
  }

  return { clientId, clientSecret };
}

async function getAccessToken() {
  const { clientId, clientSecret } = getCredentials();
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  const response = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
    cache: 'no-store',
  });

  const data = (await response.json()) as {
    access_token?: string;
    error_description?: string;
  };

  if (!response.ok || !data.access_token) {
    throw new Error(data.error_description || 'Unable to authenticate with PayPal.');
  }

  return data.access_token;
}

async function paypalRequest(
  path: string,
  init: RequestInit,
  requestId?: string
): Promise<PayPalOrder> {
  const accessToken = await getAccessToken();
  const response = await fetch(`${PAYPAL_API_BASE}${path}`, {
    ...init,
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(requestId ? { 'PayPal-Request-Id': requestId } : {}),
      ...init.headers,
    },
    cache: 'no-store',
  });

  const data = (await response.json()) as PayPalOrder;

  if (!response.ok) {
    const detail = data.details?.[0];
    throw new Error(
      detail?.description || data.message || 'PayPal could not process the request.'
    );
  }

  return data;
}

export function buildPurchaseReference(
  result: QuizResult,
  answers: Record<number, number>
) {
  const orderedAnswers = Object.entries(answers)
    .map(([questionId, optionIndex]) => [Number(questionId), optionIndex] as const)
    .sort(([left], [right]) => left - right);

  return createHash('sha256')
    .update(
      JSON.stringify({
        style: result.style,
        scores: result.scores,
        answers: orderedAnswers,
      })
    )
    .digest('hex');
}

export async function createPayPalOrder({
  result,
  answers,
  baseUrl,
}: {
  result: QuizResult;
  answers: Record<number, number>;
  baseUrl: string;
}) {
  const purchaseReference = buildPurchaseReference(result, answers);
  const requestId = randomUUID();

  return paypalRequest(
    '/v2/checkout/orders',
    {
      method: 'POST',
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            reference_id: RELATIONSHIP_REPORT_PRODUCT.id,
            custom_id: purchaseReference,
            invoice_id: `ASR-${requestId}`,
            description: RELATIONSHIP_REPORT_PRODUCT.checkoutDescription,
            amount: {
              currency_code: RELATIONSHIP_REPORT_PRODUCT.currency,
              value: RELATIONSHIP_REPORT_PRODUCT.price,
              breakdown: {
                item_total: {
                  currency_code: RELATIONSHIP_REPORT_PRODUCT.currency,
                  value: RELATIONSHIP_REPORT_PRODUCT.price,
                },
              },
            },
            items: [
              {
                name: RELATIONSHIP_REPORT_PRODUCT.name,
                description: RELATIONSHIP_REPORT_PRODUCT.description,
                sku: RELATIONSHIP_REPORT_PRODUCT.sku,
                url: `${baseUrl}/relationship-report`,
                quantity: '1',
                category: 'DIGITAL_GOODS',
                unit_amount: {
                  currency_code: RELATIONSHIP_REPORT_PRODUCT.currency,
                  value: RELATIONSHIP_REPORT_PRODUCT.price,
                },
              },
            ],
          },
        ],
        payment_source: {
          paypal: {
            experience_context: {
              brand_name: 'AttachmentStyles.io',
              shipping_preference: 'NO_SHIPPING',
              user_action: 'PAY_NOW',
              return_url: `${baseUrl}/thank-you?status=success`,
              cancel_url: `${baseUrl}/thank-you?status=cancelled`,
            },
          },
        },
      }),
    },
    requestId
  );
}

export async function capturePayPalOrder(orderId: string) {
  return paypalRequest(
    `/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
    {
      method: 'POST',
      body: '{}',
    },
    `${orderId}-capture`
  );
}

export async function getPayPalOrder(orderId: string) {
  return paypalRequest(`/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
    method: 'GET',
  });
}

export async function verifyCompletedProductOrder(orderId: string) {
  const order = await getPayPalOrder(orderId);
  const purchaseUnit = order.purchase_units?.[0];

  return (
    order.status === 'COMPLETED' &&
    purchaseUnit?.reference_id === RELATIONSHIP_REPORT_PRODUCT.id &&
    purchaseUnit.amount?.currency_code === RELATIONSHIP_REPORT_PRODUCT.currency &&
    purchaseUnit.amount.value === RELATIONSHIP_REPORT_PRODUCT.price
  );
}

export async function verifyPaidReportOrder({
  orderId,
  result,
  answers,
}: {
  orderId: string;
  result: QuizResult;
  answers: Record<number, number>;
}) {
  const order = await getPayPalOrder(orderId);
  const purchaseUnit = order.purchase_units?.[0];

  return (
    order.status === 'COMPLETED' &&
    purchaseUnit?.reference_id === RELATIONSHIP_REPORT_PRODUCT.id &&
    purchaseUnit.custom_id === buildPurchaseReference(result, answers) &&
    purchaseUnit.amount?.currency_code === RELATIONSHIP_REPORT_PRODUCT.currency &&
    purchaseUnit.amount.value === RELATIONSHIP_REPORT_PRODUCT.price
  );
}
