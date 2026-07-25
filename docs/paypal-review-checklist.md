# PayPal Website Review Checklist

## Review URL

Submit this public product URL to PayPal:

`https://attachmentstyles.io/relationship-report`

The homepage, product page, checkout flow, and all policy links must be publicly
accessible over HTTPS without a login.

## Product shown to the reviewer

- Product: Personalized Attachment Relationship Report
- Type: Personalized digital educational content
- Price: USD 9.90, one-time payment
- Fulfillment: Generated from a completed 12-question quiz
- Delivery: On screen after payment, with an email delivery request
- Shipping: None; this is a digital product
- Subscription: None
- Medical status: Educational self-reflection only; not diagnosis or treatment

## Required production configuration

Set the following values in the production hosting environment:

- `NEXT_PUBLIC_BASE_URL=https://attachmentstyles.io`
- `NEXT_PUBLIC_SUPPORT_EMAIL=` a monitored mailbox on the site domain
- `NEXT_PUBLIC_BUSINESS_LEGAL_NAME=` optional public legal name
- `NEXT_PUBLIC_BUSINESS_ADDRESS=` optional customer-facing business address
- `NEXT_PUBLIC_SUPPORT_PHONE=` optional public support number
- `NEXT_PUBLIC_PAYPAL_CLIENT_ID=` the live PayPal app client ID
- `PAYPAL_CLIENT_ID=` the same live app client ID
- `PAYPAL_CLIENT_SECRET=` the live PayPal app secret
- `PAYPAL_ENV=live`
- `DEEPSEEK_API_KEY=` the production API key
- `DEEPSEEK_MODEL=deepseek-chat` or the chosen production model

Never commit the PayPal secret or AI API key.

## Before requesting PayPal review

1. Confirm the PayPal Business account legal name, business type, address, phone,
   beneficial-owner information, bank details, and website domain are accurate and
   mutually consistent.
   For a Mainland China individual seller, PayPal's current registration page says
   to choose a Business account and provide the individual operator's identity
   information. `Attachment Styles Team` may be entered as the editable trading
   name, but it must not replace the account holder's real identity. A registered
   company must use the legal name and representative information that matches its
   business license.
2. Confirm `support@attachmentstyles.io` (or the configured support mailbox) can
   receive external email and is monitored.
3. Complete one live low-value purchase from the quiz result page.
4. Verify PayPal shows the item name, USD 9.90 amount, and no shipping requirement.
5. Verify the payment captures once, the report opens, and the delivery email arrives.
6. Verify the footer links to Product Details, Terms, Privacy, Refund Policy,
   Digital Delivery, and Contact.
7. Verify the site contains no placeholder domain, email, company name, or test
   credentials.
8. Save evidence of the test order, delivered report, and refund procedure for any
   follow-up request from PayPal.

## Suggested business description for PayPal

> Attachment Styles Team operates AttachmentStyles.io, which provides free
> educational attachment-style quizzes and sells an optional one-time personalized
> digital relationship report for USD 9.90. The report is generated from the
> customer's completed quiz responses and delivered digitally on screen and by
> email. No physical goods, subscriptions, medical diagnosis, therapy, or regulated
> healthcare services are provided.

## Suggested fulfillment description for PayPal

> Digital delivery. After PayPal confirms payment, the customer's personalized
> report is generated and displayed in the browser, normally within a few minutes.
> A delivery request is also sent to the email entered at checkout. No shipping is
> required.

## Notes

Website improvements can make the business easy to verify, but PayPal approval is
not guaranteed. PayPal also evaluates the account holder's identity, business
records, transaction risk, jurisdiction, and compliance history, which are outside
the website code.
