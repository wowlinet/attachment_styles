export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    style: AttachmentStyle;
    score: number;
  }[];
}

export type AttachmentStyle = 'secure' | 'anxious' | 'avoidant' | 'fearful';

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
