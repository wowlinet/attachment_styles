import { sendGAEvent } from '@next/third-parties/google';

type QuizEvent = 'quiz_completed' | 'result_viewed' | 'personalized_insight_viewed'
  | 'relationship_cycle_viewed' | 'cycle_feedback' | 'goal_selected' | 'sample_viewed'
  | 'script_copied' | 'purchase_cta_clicked' | 'email_modal_opened' | 'email_modal_closed'
  | 'checkout_started' | 'checkout_failed' | 'details_expanded';

// Never include responses, style, goal, email or payment identifiers.
export function trackQuiz(event: QuizEvent, placement?: 'preview' | 'footer') {
  if (!process.env.NEXT_PUBLIC_GA_ID) return;
  sendGAEvent('event', event, placement ? { placement } : {});
}
