export const RELATIONSHIP_REPORT_PRODUCT = {
  id: 'personalized-relationship-report',
  sku: 'AS-PERSONALIZED-REPORT-001',
  name: 'Personal Attachment & Relationship Guide',
  shortName: 'Personal Relationship Guide',
  description:
    'A personalized digital report generated from your Attachment Styles Quiz responses, including a relationship cycle, three conversation scripts and seven days of practice in an online guide and printable PDF.',
  checkoutDescription:
    'Personal attachment guide with conversation scripts and seven days of practice.',
  price: '5.99',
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
