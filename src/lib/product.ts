export const RELATIONSHIP_REPORT_PRODUCT = {
  id: 'personalized-relationship-report',
  sku: 'AS-PERSONALIZED-REPORT-001',
  name: 'Personalized Attachment Relationship Report',
  shortName: 'Personalized Relationship Report',
  description:
    'A personalized digital report generated from your Attachment Styles Quiz responses, including relationship patterns, emotional triggers, compatibility insights, and a practical growth roadmap.',
  checkoutDescription:
    'Personalized digital attachment report with relationship insights and a practical growth plan.',
  price: '3.99',
  currency: 'USD',
  delivery: 'Digital delivery on screen and by email after successful payment.',
} as const;

export const BUSINESS_DETAILS = {
  brandName: 'AttachmentStyles.io',
  tradingName: 'Attachment Styles Team',
  legalName: process.env.NEXT_PUBLIC_BUSINESS_LEGAL_NAME || '',
  businessAddress: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || '',
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || '',
  website: 'https://attachmentstyles.io',
  supportEmail:
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'support@attachmentstyles.io',
  serviceType: 'Digital educational content and personalized self-reflection reports',
  responseTime: 'within 2 business days',
} as const;

export function formatProductPrice() {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: RELATIONSHIP_REPORT_PRODUCT.currency,
  }).format(Number(RELATIONSHIP_REPORT_PRODUCT.price));
}
