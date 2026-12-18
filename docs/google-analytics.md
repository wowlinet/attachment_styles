# Google Analytics Setup Guide

This guide explains how to set up and use Google Analytics with the Attachment Styles Quiz application.

## Prerequisites

- A Google account
- Access to [Google Analytics](https://analytics.google.com/)

## Step 1: Create a Google Analytics Property

1. Go to [Google Analytics](https://analytics.google.com/)
2. Sign in with your Google account
3. Click **Admin** (gear icon in the bottom left)
4. In the **Property** column, click **Create Property**
5. Enter your property details:
   - **Property name**: Attachment Styles Quiz (or your preferred name)
   - **Reporting time zone**: Select your timezone
   - **Currency**: Select your currency
6. Click **Next**
7. Fill in your business details and click **Create**
8. Accept the Terms of Service

## Step 2: Set Up a Data Stream

1. After creating the property, you'll be prompted to set up a data stream
2. Select **Web** as the platform
3. Enter your website details:
   - **Website URL**: Your production domain (e.g., https://yourattachmentquiz.com)
   - **Stream name**: Attachment Styles Quiz Website (or your preferred name)
4. Click **Create stream**
5. You'll see your **Measurement ID** (format: `G-XXXXXXXXXX`)
6. **Copy this Measurement ID** - you'll need it in the next step

## Step 3: Configure Your Application

1. Create a `.env.local` file in your project root (if it doesn't exist):
   ```bash
   cp .env.example .env.local
   ```

2. Add your Google Analytics Measurement ID to `.env.local`:
   ```env
   NEXT_PUBLIC_BASE_URL=https://yourattachmentquiz.com
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

   Replace `G-XXXXXXXXXX` with your actual Measurement ID from Step 2.

3. **Important**: Never commit `.env.local` to version control. It's already included in `.gitignore`.

## Step 4: Verify Installation

### Local Development

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Open your browser's Developer Tools (F12)
3. Go to the **Network** tab
4. Filter by "google-analytics" or "gtag"
5. Navigate through your site
6. You should see requests to Google Analytics endpoints

### Production Verification

1. Deploy your application with the `NEXT_PUBLIC_GA_ID` environment variable set
2. Visit your live site
3. Open Google Analytics
4. Go to **Reports** → **Realtime**
5. You should see your visit tracked in real-time

### Using Google Tag Assistant (Recommended)

1. Install the [Google Tag Assistant Chrome Extension](https://chrome.google.com/webstore/detail/tag-assistant-legacy-by-g/kejbdjndbnbjgmefkgdddjlbokphdefk)
2. Visit your website
3. Click the Tag Assistant icon
4. Click **Enable** and refresh the page
5. Verify that your GA4 tag is detected and working

## What Gets Tracked

The implementation automatically tracks:

- **Page Views**: Every page navigation
- **Page Titles**: Title of each page visited
- **Referrer Information**: Where visitors came from
- **User Location**: Country, region, city (anonymized)
- **Device Information**: Device type, browser, screen size
- **Session Duration**: How long users stay on your site

## Enhanced Tracking (Optional)

If you want to track custom events (like quiz completions, share button clicks, etc.), you can add event tracking:

```typescript
// Example: Track quiz completion
if (typeof window !== 'undefined' && window.gtag) {
  window.gtag('event', 'quiz_completed', {
    attachment_style: result.style,
    total_score: result.scores[result.style]
  });
}
```

## Privacy Considerations

### GDPR Compliance

This implementation uses Google Analytics 4 (GA4), which has improved privacy features:

- **IP Anonymization**: Enabled by default in GA4
- **Cookie-less Tracking**: GA4 can work without cookies (for logged-out users)
- **Data Retention**: Configure in GA4 Admin settings

### Cookie Consent

If your users are in the EU/EEA, you should:

1. Implement a cookie consent banner
2. Only load Google Analytics after user consent
3. Update your Privacy Policy to mention GA usage

Example conditional loading:

```typescript
// In layout.tsx
{gaId && userHasConsented && <GoogleAnalytics gaId={gaId} />}
```

### Privacy Policy Update

Your Privacy Policy already mentions analytics. Ensure it includes:

- What data is collected
- How it's used
- How users can opt-out
- Link to [Google's Privacy Policy](https://policies.google.com/privacy)

## Useful Google Analytics Reports

### Key Reports to Monitor

1. **Realtime Overview**: See current active users
2. **Acquisition Overview**: Where users come from
3. **Engagement Overview**: Most viewed pages
4. **User Attributes**: Demographics and interests
5. **Events**: Track custom events (if implemented)

### Recommended Custom Reports

Create these custom reports for quiz-specific insights:

1. **Quiz Funnel**:
   - Home page views → Test page views → Quiz completions

2. **Article Performance**:
   - Most read articles
   - Average time on article pages

3. **User Journey**:
   - Path from landing to quiz completion

## Troubleshooting

### Google Analytics Not Showing Data

1. **Check Environment Variable**:
   ```bash
   # In your terminal
   echo $NEXT_PUBLIC_GA_ID
   ```
   Should output your Measurement ID

2. **Verify Build**:
   - Environment variables must be set before building
   - For production, set in your hosting platform (Vercel, Netlify, etc.)

3. **Check Browser Console**:
   - Look for any errors related to Google Analytics
   - Verify gtag is loaded: `console.log(window.gtag)`

4. **Ad Blockers**:
   - Ad blockers may prevent GA from loading
   - Test in incognito mode or with ad blocker disabled

### Data Appears Delayed

- Realtime reports show data within seconds
- Standard reports may take 24-48 hours to process
- This is normal Google Analytics behavior

### Multiple Measurement IDs

If you have multiple environments:

```env
# .env.development.local
NEXT_PUBLIC_GA_ID=G-DEV-XXXXXXXXXX

# .env.production.local
NEXT_PUBLIC_GA_ID=G-PROD-XXXXXXXXXX
```

## Additional Resources

- [Google Analytics 4 Documentation](https://support.google.com/analytics/answer/10089681)
- [Next.js Third-Party Libraries Guide](https://nextjs.org/docs/pages/guides/third-party-libraries#google-analytics)
- [@next/third-parties Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/third-party-libraries)
- [GA4 Event Reference](https://developers.google.com/analytics/devguides/collection/ga4/events)

## Support

If you encounter issues:

1. Check the [Next.js Discussions](https://github.com/vercel/next.js/discussions)
2. Review [Google Analytics Help Center](https://support.google.com/analytics)
3. Verify your implementation matches this guide

## 12-question quiz funnel

With NEXT_PUBLIC_GA_ID set at build time, the quiz emits these browser events.

- quiz_completed fires for a new submission. result_viewed also includes returning visitors.
- personalized_insight_viewed and relationship_cycle_viewed fire on first visibility per result mount. details_expanded records opening the score details.
- cycle_feedback, goal_selected, script_copied and sample_viewed count interactions. No answers, goals, styles or text are included as event parameters.
- purchase_cta_clicked includes placement (preview or footer). Register placement as an event-scoped custom dimension for GA reports.
- email_modal_opened, email_modal_closed, checkout_failed and checkout_started capture the email step. checkout_started means the app received a checkout URL.
- Use a session funnel with optional interactions. Count sessions with the event to avoid counting repeated selections.

Payment and private report pages do not load the analytics component. The production Waffo webhook logs purchase_completed on the first confirmed transition, with value and currency. The fulfillment service logs report_generated after the first successful save. These are server logs, separate from GA. Reconcile using D1 for durable counts. Orders are grouped by creation date in UTC.

```sql
SELECT date(created_at) AS cohort, count(*) AS purchases,
       sum(amount_cents) / 100.0 AS gross_usd,
       sum(state = 'ready') AS generated,
       sum(delivered_at IS NOT NULL) AS email_accepted
FROM report_orders
WHERE mode = 'prod' AND currency = 'USD' AND state IN ('paid', 'ready')
GROUP BY date(created_at);
```

Compare aggregate purchases and gross revenue with quiz completions over matching periods. This estimate has no individual attribution and can be affected by blocked analytics, delayed checkouts and refunds.
