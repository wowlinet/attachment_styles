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
  emotional_triggers: string[];
  relationship_pattern: string;
  growth_focus: string;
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
