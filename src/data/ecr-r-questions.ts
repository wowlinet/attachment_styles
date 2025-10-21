import { ECRRQuestion } from '@/types';

// ECR-R (Experiences in Close Relationships-Revised) 36-item questionnaire
// Based on Fraley, Waller, & Brennan (2000)
// Items 1-18: Attachment-related anxiety scale
// Items 19-36: Attachment-related avoidance scale
// Items 9 and 11 are reverse-scored in the anxiety scale

export const ecrrQuestions: ECRRQuestion[] = [
  // Anxiety Scale Items (1-18)
  {
    id: 1,
    text: "I worry about being abandoned.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 2,
    text: "I need a lot of reassurance from my partner.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 3,
    text: "I want to get very close to my partner, and this sometimes scares them away.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 4,
    text: "I worry that my partner won't care about me as much as I care about him or her.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 5,
    text: "I often wish that my partner's feelings for me were as strong as my feelings for him or her.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 6,
    text: "When my partner is out of sight, I worry that he or she might become interested in someone else.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 7,
    text: "When I show my feelings for my partner, I'm afraid he or she will not feel the same about me.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 8,
    text: "I rarely worry about my partner leaving me.",
    scale: 'anxiety',
    reverse: true
  },
  {
    id: 9,
    text: "My partner only seems to notice me when I'm angry.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 10,
    text: "My partner really understands me and my needs.",
    scale: 'anxiety',
    reverse: true
  },
  {
    id: 11,
    text: "I do not often worry about being abandoned.",
    scale: 'anxiety',
    reverse: true
  },
  {
    id: 12,
    text: "I find that my partner doesn't want to get as close as I would like.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 13,
    text: "Sometimes my partner changes their feelings about me for no apparent reason.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 14,
    text: "My desire to be very close sometimes scares people away.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 15,
    text: "I'm afraid that once my partner gets to know me, he or she won't like who I really am.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 16,
    text: "It makes me mad that I don't get the affection and support I need from my partner.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 17,
    text: "I worry that I won't measure up to other people.",
    scale: 'anxiety',
    reverse: false
  },
  {
    id: 18,
    text: "My partner makes me doubt myself.",
    scale: 'anxiety',
    reverse: false
  },

  // Avoidance Scale Items (19-36)
  {
    id: 19,
    text: "I prefer not to show my partner how I feel deep down.",
    scale: 'avoidance',
    reverse: false
  },
  {
    id: 20,
    text: "I feel comfortable sharing my private thoughts and feelings with my partner.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 21,
    text: "I find it difficult to depend on romantic partners.",
    scale: 'avoidance',
    reverse: false
  },
  {
    id: 22,
    text: "It's very important to me to feel independent and self-sufficient.",
    scale: 'avoidance',
    reverse: false
  },
  {
    id: 23,
    text: "I don't feel comfortable opening up to romantic partners.",
    scale: 'avoidance',
    reverse: false
  },
  {
    id: 24,
    text: "I prefer not to show others how I feel deep down.",
    scale: 'avoidance',
    reverse: false
  },
  {
    id: 25,
    text: "I often discuss my problems and concerns with my partner.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 26,
    text: "It helps to turn to my romantic partner in times of need.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 27,
    text: "I tell my partner just about everything.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 28,
    text: "I talk things over with my partner.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 29,
    text: "I am very comfortable being close to romantic partners.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 30,
    text: "My partner is one of the first people I turn to when I feel upset.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 31,
    text: "I usually discuss my problems and concerns with my partner.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 32,
    text: "It's easy for me to be affectionate with my partner.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 33,
    text: "My partner really understands me and my needs.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 34,
    text: "I find it relatively easy to get close to my partner.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 35,
    text: "It's not difficult for me to get close to my partner.",
    scale: 'avoidance',
    reverse: true
  },
  {
    id: 36,
    text: "I don't mind asking my partner for comfort, advice, or help.",
    scale: 'avoidance',
    reverse: true
  }
];