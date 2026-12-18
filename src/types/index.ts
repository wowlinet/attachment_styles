export interface Question {
  id: number;
  text: string;
  primaryTrait: string;
  questionTraitWeight: number;
  options: {
    text: string;
    style: AttachmentStyle;
    score: number;
  }[];
}

export type AttachmentStyle = 'secure' | 'anxious' | 'avoidant' | 'fearful';

export interface AIInsightsPreview {
  answer_analysis?: { question_ids: number[]; summary: string };
  inner_conflict?: string;
  relationship_cycle?: { steps: string[]; tip: string };
  emotional_triggers?: string[];
  relationship_pattern?: string;
  growth_focus?: string;
}

export interface GuideDetails {
  focus: string;
  summary: string;
  balance: string;
  tension: string;
  evidence: { question: string; answer: string; insight: string; action: string }[];
  steps: string[];
  tip: string;
  interventions: { sign: string; need: string; action: string; say: string }[];
  scenarios: { situation: string; interpretation: string; reaction: string; alternative: string; action: string }[];
  scripts: { situation: string; reaction: string; need: string; avoid: string; say: string; follow: string }[];
  reflections: string[];
  days: { title: string; exercise: string; reflection: string; minutes: string }[];
}

export interface PremiumReport {
  guide?: GuideDetails;
  practice?: { focus: string; scripts: string[]; days: string[] };
  relationship_blueprint: {
    title: string;
    summary: string;
  };
  core_attachment_analysis: {
    primary_style: string;
    secondary_style: string;
    overview: string;
  };
  key_patterns: string[];
  strengths: string[];
  emotional_triggers: string[];
  blind_spots: string[];
  protest_behaviors: string[];
  communication_style: {
    description: string;
    needs: string[];
    challenges: string[];
  };
  compatibility_analysis: {
    best_matches: string[];
    growth_matches: string[];
    challenging_matches: string[];
    summary: string;
  };
  relationship_red_flags: string[];
  growth_roadmap: string[];
  secure_attachment_plan: string[];
  final_reflection: string;
}

export interface QuizResult {
  style: AttachmentStyle;
  scores: {
    secure: number;
    anxious: number;
    avoidant: number;
    fearful: number;
  };
  date: string;
  totalQuestions: number;
}

export interface QuizSnapshot {
  quizeType: 'attachment_style';
  version: 'v1';
  completedAt: string;
  primaryType: AttachmentStyle;
  scores: QuizResult['scores'];
  answers: Record<number, number>;
  traits: string[];
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  content: string;
  date: string;
  author: string;
  readTime: string;
  image?: string;
}

// ECR-R specific types
export interface ECRRQuestion {
  id: number;
  text: string;
  scale: 'anxiety' | 'avoidance';
  reverse?: boolean; // For reverse-scored items
}

export interface ECRRResponse {
  questionId: number;
  value: number; // 1-7 scale
}

export interface ECRRResult {
  anxietyScore: number; // Average of items 1-18 (with reverse scoring)
  avoidanceScore: number; // Average of items 19-36
  gender: 'male' | 'female';
  completedAt: Date;
  responses: ECRRResponse[];
  attachmentStyle: AttachmentDimensions;
}

export interface AttachmentDimensions {
  anxiety: 'low' | 'moderate' | 'high';
  avoidance: 'low' | 'moderate' | 'high';
  style: 'secure' | 'anxious' | 'avoidant' | 'fearful-avoidant';
}

export interface ECRRProgress {
  currentQuestion: number;
  responses: ECRRResponse[];
  gender?: 'male' | 'female';
  startedAt: Date;
}
