import { AttachmentStyle, QuizResult } from '@/types';
import { questions } from '@/data/questions';

export function calculateResult(answers: Record<number, number>): QuizResult {
  const scores = {
    secure: 0,
    anxious: 0,
    avoidant: 0,
    fearful: 0
  };

  // Calculate scores based on answers
  Object.entries(answers).forEach(([questionId, optionIndex]) => {
    const question = questions.find((q) => q.id === parseInt(questionId));
    if (question && question.options[optionIndex]) {
      const option = question.options[optionIndex];
      const style: AttachmentStyle = option.style;
      scores[style] += option.score;
    }
  });

  // Determine dominant style
  const style = (Object.entries(scores).reduce((a, b) =>
    scores[a[0] as AttachmentStyle] > scores[b[0] as AttachmentStyle] ? a : b
  )[0]) as AttachmentStyle;

  return {
    style,
    scores,
    date: new Date().toISOString(),
    totalQuestions: Object.keys(answers).length
  };
}

export function isCompleteQuizAnswers(
  value: unknown
): value is Record<number, number> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }

  const answers = value as Record<string, unknown>;

  return (
    Object.keys(answers).length === questions.length &&
    questions.every((question) => {
      const answer = answers[String(question.id)];
      return (
        typeof answer === 'number' &&
        Number.isInteger(answer) &&
        answer >= 0 &&
        answer < question.options.length
      );
    })
  );
}

export function isQuizResult(value: unknown): value is QuizResult {
  if (!value || typeof value !== 'object') return false;

  const result = value as Partial<QuizResult>;
  const scores = result.scores;

  return (
    ['secure', 'anxious', 'avoidant', 'fearful'].includes(result.style || '') &&
    !!scores &&
    typeof scores.secure === 'number' &&
    typeof scores.anxious === 'number' &&
    typeof scores.avoidant === 'number' &&
    typeof scores.fearful === 'number' &&
    typeof result.totalQuestions === 'number'
  );
}

export function quizResultMatchesAnswers(
  result: unknown,
  answers: Record<number, number>
) {
  if (!isQuizResult(result)) {
    return false;
  }

  const calculated = calculateResult(answers);

  return (
    result.style === calculated.style &&
    result.totalQuestions === calculated.totalQuestions &&
    result.scores.secure === calculated.scores.secure &&
    result.scores.anxious === calculated.scores.anxious &&
    result.scores.avoidant === calculated.scores.avoidant &&
    result.scores.fearful === calculated.scores.fearful
  );
}

export function saveResult(result: QuizResult): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('attachmentStyleResult', JSON.stringify(result));
  }
}

export function getStoredResult(): QuizResult | null {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('attachmentStyleResult');
    return stored ? JSON.parse(stored) : null;
  }
  return null;
}

export function getStyleDescription(style: AttachmentStyle): {
  title: string;
  description: string;
  characteristics: string[];
  recommendations: string[];
} {
  const descriptions = {
    secure: {
      title: 'Secure Attachment',
      description: 'You have a secure attachment style. This means you are comfortable with intimacy and independence, balanced in your relationships, and able to trust others while maintaining a strong sense of self.',
      characteristics: [
        'Comfortable with emotional intimacy',
        'Trusting and reliable in relationships',
        'Good at communicating needs and boundaries',
        'Able to handle conflict constructively',
        'Balanced view of self and others'
      ],
      recommendations: [
        'Continue nurturing your healthy relationship patterns',
        'Help partners feel secure by maintaining consistency',
        'Be patient with partners who may have different attachment styles',
        'Keep developing your emotional intelligence'
      ]
    },
    anxious: {
      title: 'Anxious-Preoccupied Attachment',
      description: 'You have an anxious attachment style. You may crave closeness and worry about your relationships, sometimes seeking excessive reassurance. You are often very caring but may struggle with feelings of insecurity.',
      characteristics: [
        'Strong desire for closeness and intimacy',
        'Tendency to worry about relationships',
        'May seek frequent reassurance',
        'Can be highly empathetic and caring',
        'May fear abandonment or rejection'
      ],
      recommendations: [
        'Work on building self-esteem independently of relationships',
        'Practice self-soothing techniques when feeling anxious',
        'Communicate your needs clearly rather than seeking reassurance',
        'Develop interests and friendships outside of romantic relationships',
        'Consider therapy to explore root causes of anxiety'
      ]
    },
    avoidant: {
      title: 'Dismissive-Avoidant Attachment',
      description: 'You have an avoidant attachment style. You value independence and self-sufficiency, sometimes to the point of avoiding emotional intimacy. You may feel uncomfortable with too much closeness.',
      characteristics: [
        'Highly values independence and self-reliance',
        'Uncomfortable with emotional intimacy',
        'May suppress or dismiss emotions',
        'Prefers to handle problems alone',
        'Can appear emotionally distant'
      ],
      recommendations: [
        'Practice identifying and expressing emotions',
        'Challenge beliefs about vulnerability being weakness',
        'Take small steps toward emotional intimacy',
        'Recognize that interdependence can be healthy',
        'Consider therapy to explore fears around closeness'
      ]
    },
    fearful: {
      title: 'Fearful-Avoidant Attachment',
      description: 'You have a fearful-avoidant attachment style (also called disorganized). You desire closeness but simultaneously fear it, leading to conflicted feelings in relationships. This often stems from past relationship trauma.',
      characteristics: [
        'Mixed feelings about intimacy',
        'Desire closeness but fear getting hurt',
        'May have unpredictable relationship patterns',
        'Can be both clingy and distant',
        'Often stems from past trauma or inconsistent caregiving'
      ],
      recommendations: [
        'Seek therapy to address underlying trauma',
        'Work on developing a coherent sense of self',
        'Practice mindfulness to manage conflicting emotions',
        'Build trust gradually in relationships',
        'Learn to recognize and interrupt harmful patterns'
      ]
    }
  };

  return descriptions[style];
}
