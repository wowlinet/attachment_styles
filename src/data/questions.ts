import { Question } from '@/types';

export const questions: Question[] = [
  {
    id: 1,
    text: "How do you typically feel about getting close to others?",
    primaryTrait: "comfort_with_closeness",
    questionTraitWeight: 1,
    options: [
      { text: "I feel comfortable being close and interdependent", style: 'secure', score: 4 },
      { text: "I worry that others won't want to be as close as I'd like", style: 'anxious', score: 4 },
      { text: "I prefer to maintain independence and self-sufficiency", style: 'avoidant', score: 4 },
      { text: "I want closeness but fear getting hurt", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 2,
    text: "When you're stressed, how do you prefer to handle it?",
    primaryTrait: "support_seeking",
    questionTraitWeight: 1,
    options: [
      { text: "I seek support from my partner or close friends", style: 'secure', score: 4 },
      { text: "I become clingy and need constant reassurance", style: 'anxious', score: 4 },
      { text: "I prefer to deal with it on my own", style: 'avoidant', score: 4 },
      { text: "I want help but struggle to ask for it", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 3,
    text: "How comfortable are you expressing your feelings to a romantic partner?",
    primaryTrait: "emotional_expression",
    questionTraitWeight: 1,
    options: [
      { text: "Very comfortable, I share openly and honestly", style: 'secure', score: 4 },
      { text: "I often over-share and worry about their response", style: 'anxious', score: 4 },
      { text: "I prefer to keep my feelings to myself", style: 'avoidant', score: 4 },
      { text: "I want to share but fear being vulnerable", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 4,
    text: "How do you react when your partner needs space?",
    primaryTrait: "separation_security",
    questionTraitWeight: 1,
    options: [
      { text: "I respect their need and use the time for myself", style: 'secure', score: 4 },
      { text: "I feel anxious and worry they're losing interest", style: 'anxious', score: 4 },
      { text: "I appreciate it and enjoy the independence", style: 'avoidant', score: 4 },
      { text: "I'm relieved but also worried about abandonment", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 5,
    text: "What's your view on depending on others?",
    primaryTrait: "interdependence",
    questionTraitWeight: 1,
    options: [
      { text: "It's healthy to be interdependent in relationships", style: 'secure', score: 4 },
      { text: "I depend on others heavily for emotional support", style: 'anxious', score: 4 },
      { text: "I don't like depending on anyone", style: 'avoidant', score: 4 },
      { text: "I want to depend on others but don't trust them", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 6,
    text: "How do you handle conflicts in relationships?",
    primaryTrait: "conflict_regulation",
    questionTraitWeight: 1,
    options: [
      { text: "I address issues calmly and work toward resolution", style: 'secure', score: 4 },
      { text: "I get emotional and fear the relationship is ending", style: 'anxious', score: 4 },
      { text: "I withdraw and avoid confrontation", style: 'avoidant', score: 4 },
      { text: "I vacillate between confronting and withdrawing", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 7,
    text: "What are your thoughts about past relationships?",
    primaryTrait: "relationship_reflection",
    questionTraitWeight: 1,
    options: [
      { text: "I learned from them and can recall both good and bad", style: 'secure', score: 4 },
      { text: "I often replay what went wrong and blame myself", style: 'anxious', score: 4 },
      { text: "I don't dwell on them much", style: 'avoidant', score: 4 },
      { text: "I have mixed feelings and struggle to make sense of them", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 8,
    text: "How do you feel about commitment?",
    primaryTrait: "commitment_comfort",
    questionTraitWeight: 1,
    options: [
      { text: "I'm comfortable with commitment when it feels right", style: 'secure', score: 4 },
      { text: "I crave commitment and want it quickly", style: 'anxious', score: 4 },
      { text: "Commitment feels restrictive and uncomfortable", style: 'avoidant', score: 4 },
      { text: "I want commitment but fear losing my independence", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 9,
    text: "How do you respond to your partner's achievements?",
    primaryTrait: "partner_security",
    questionTraitWeight: 1,
    options: [
      { text: "I feel genuinely happy and celebrate with them", style: 'secure', score: 4 },
      { text: "I'm happy but worry they might not need me anymore", style: 'anxious', score: 4 },
      { text: "I acknowledge it but don't get too involved emotionally", style: 'avoidant', score: 4 },
      { text: "I feel happy but also threatened or insecure", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 10,
    text: "What's your biggest fear in relationships?",
    primaryTrait: "core_attachment_fear",
    questionTraitWeight: 1,
    options: [
      { text: "Growing apart due to lack of communication", style: 'secure', score: 4 },
      { text: "Being abandoned or rejected", style: 'anxious', score: 4 },
      { text: "Losing my independence and freedom", style: 'avoidant', score: 4 },
      { text: "Getting hurt or being betrayed", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 11,
    text: "How do you view intimacy?",
    primaryTrait: "intimacy_comfort",
    questionTraitWeight: 1,
    options: [
      { text: "It's an important part of a healthy relationship", style: 'secure', score: 4 },
      { text: "I crave it intensely and constantly", style: 'anxious', score: 4 },
      { text: "I can take it or leave it", style: 'avoidant', score: 4 },
      { text: "I desire it but it makes me uncomfortable", style: 'fearful', score: 4 }
    ]
  },
  {
    id: 12,
    text: "When your partner is upset with you, how do you react?",
    primaryTrait: "relationship_repair",
    questionTraitWeight: 1,
    options: [
      { text: "I try to understand and resolve the issue", style: 'secure', score: 4 },
      { text: "I panic and do everything to fix it immediately", style: 'anxious', score: 4 },
      { text: "I feel it's their problem to deal with", style: 'avoidant', score: 4 },
      { text: "I feel defensive and want to escape", style: 'fearful', score: 4 }
    ]
  }
];
