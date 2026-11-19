# Waffo Pancake report checkout

The 12-question result page sells a one-time USD 5.99 report without a website account. The browser returns to the order status page. A signed Waffo `order.completed` event records the payment and starts report generation. Supabase stores the paid order and report. Resend sends a private link that works across devices.

## Sandbox setup

1. Use the existing test product `PROD_4N59ycPUSakM9SUAJMNrRU` in Waffo store `STO_6u6G2uyl9BB6itLSsKm4Ah`. Its dashboard price is USD 5.99 with the SaaS tax category. This site's signed checkout request sets USD 5.99 and Digital Goods per session. Set `WAFFO_PRODUCT_ID` to that product ID, use a freshly issued test key, and set `WAFFO_ENV=test`.
2. Apply [report-orders.sql](./report-orders.sql) in your Supabase test project. Set `REPORT_SUPABASE_URL` and the server-only `REPORT_SUPABASE_SERVICE_ROLE_KEY`. Keep the report access secret stable across deployments. Generate it and a separate cron secret with `openssl rand -hex 32`.
3. Configure DeepSeek and Resend. Set `REPORT_FROM_EMAIL` to a sender on a verified Resend domain. Disable click tracking for report delivery so the private link goes straight to this site.
4. Set `NEXT_PUBLIC_BASE_URL` to the public HTTPS address for this environment. Register `<base URL>/api/webhooks/waffo` in Waffo with test mode enabled and subscribe to `order.completed`.
5. Schedule an HTTPS POST to `/api/internal/report-delivery` with `Authorization: Bearer <REPORT_CRON_SECRET>` once a minute. This resumes paid orders after provider or host failures even if the buyer closed the page. Give the webhook and delivery routes up to 120 seconds on the hosting platform.
6. From the same browser, take the free quiz, enter a test inbox address, pay using a Waffo sandbox card, and verify the report opens both from the return page and from the email in a separate browser. Test a declined card and confirm the order stays locked.

Use separate test and production credentials and databases. Before switching to `WAFFO_ENV=prod`, publish the product, set the production product ID and key, and register the production webhook. The active signing key determines which Waffo environment checkout uses.

Source: [Waffo Pancake integration guide](https://pancake.waffo.ai/api/skill/waffo-pancake).
