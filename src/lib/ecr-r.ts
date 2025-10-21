import { ECRRResponse, ECRRResult, AttachmentDimensions } from '@/types';
import { ecrrQuestions } from '@/data/ecr-r-questions';

// Calculate ECR-R scores with proper reverse scoring
export function calculateECRRScores(responses: ECRRResponse[], gender: 'male' | 'female'): ECRRResult {
  // Separate anxiety and avoidance responses
  const anxietyResponses = responses.filter(r => r.questionId <= 18);
  const avoidanceResponses = responses.filter(r => r.questionId > 18);

  // Calculate anxiety score (items 1-18) with reverse scoring for items 8, 10, 11
  let anxietySum = 0;
  anxietyResponses.forEach(response => {
    const question = ecrrQuestions.find(q => q.id === response.questionId);
    if (question?.reverse) {
      // Reverse score: 7 becomes 1, 6 becomes 2, etc.
      anxietySum += (8 - response.value);
    } else {
      anxietySum += response.value;
    }
  });
  const anxietyScore = anxietySum / anxietyResponses.length;

  // Calculate avoidance score (items 19-36) with reverse scoring for many items
  let avoidanceSum = 0;
  avoidanceResponses.forEach(response => {
    const question = ecrrQuestions.find(q => q.id === response.questionId);
    if (question?.reverse) {
      // Reverse score: 7 becomes 1, 6 becomes 2, etc.
      avoidanceSum += (8 - response.value);
    } else {
      avoidanceSum += response.value;
    }
  });
  const avoidanceScore = avoidanceSum / avoidanceResponses.length;

  // Determine attachment style
  const attachmentStyle = determineAttachmentStyle(anxietyScore, avoidanceScore);

  return {
    anxietyScore: Math.round(anxietyScore * 100) / 100, // Round to 2 decimal places
    avoidanceScore: Math.round(avoidanceScore * 100) / 100,
    gender,
    completedAt: new Date(),
    responses,
    attachmentStyle
  };
}

// Determine attachment style based on anxiety and avoidance scores
export function determineAttachmentStyle(anxietyScore: number, avoidanceScore: number): AttachmentDimensions {
  // Using standard cutoffs based on research (approximately median splits)
  const anxietyLevel = anxietyScore < 3.5 ? 'low' : anxietyScore < 5.0 ? 'moderate' : 'high';
  const avoidanceLevel = avoidanceScore < 3.0 ? 'low' : avoidanceScore < 4.5 ? 'moderate' : 'high';

  let style: 'secure' | 'anxious' | 'avoidant' | 'fearful-avoidant';

  if (anxietyLevel === 'low' && avoidanceLevel === 'low') {
    style = 'secure';
  } else if (anxietyLevel === 'high' && avoidanceLevel === 'low') {
    style = 'anxious';
  } else if (anxietyLevel === 'low' && avoidanceLevel === 'high') {
    style = 'avoidant';
  } else {
    style = 'fearful-avoidant';
  }

  return {
    anxiety: anxietyLevel,
    avoidance: avoidanceLevel,
    style
  };
}

// Save ECR-R result to localStorage
export function saveECRRResult(result: ECRRResult): void {
  if (typeof window !== 'undefined') {
    const storageData = {
      result,
      version: '1.0',
      timestamp: Date.now()
    };
    localStorage.setItem('ecrr_result', JSON.stringify(storageData));
  }
}

// Retrieve saved ECR-R result from localStorage
export function getStoredECRRResult(): ECRRResult | null {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('ecrr_result');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        return data.result;
      } catch (error) {
        console.error('Error parsing stored ECR-R result:', error);
        return null;
      }
    }
  }
  return null;
}

// Save ECR-R progress to localStorage
export function saveECRRProgress(currentQuestion: number, responses: ECRRResponse[], gender?: 'male' | 'female'): void {
  if (typeof window !== 'undefined') {
    const progress = {
      currentQuestion,
      responses,
      gender,
      startedAt: new Date()
    };
    localStorage.setItem('ecrr_progress', JSON.stringify(progress));
  }
}

// Retrieve ECR-R progress from localStorage
export function getStoredECRRProgress(): { currentQuestion: number; responses: ECRRResponse[]; gender?: 'male' | 'female' } | null {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('ecrr_progress');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (error) {
        console.error('Error parsing stored ECR-R progress:', error);
        return null;
      }
    }
  }
  return null;
}

// Clear ECR-R progress from localStorage
export function clearECRRProgress(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('ecrr_progress');
  }
}

// Get attachment style description
export function getAttachmentStyleDescription(style: 'secure' | 'anxious' | 'avoidant' | 'fearful-avoidant') {
  const descriptions = {
    secure: {
      title: 'Secure Attachment',
      description: 'You tend to be comfortable with intimacy and autonomy. You find it relatively easy to get close to others and are comfortable depending on them and having them depend on you.',
      characteristics: [
        'Comfortable with intimacy and independence',
        'Effective communication in relationships',
        'Trusting and reliable in relationships',
        'Good emotional regulation',
        'Positive view of self and others'
      ],
      recommendations: [
        'Continue nurturing your secure attachment patterns',
        'Support partners who may have different attachment styles',
        'Maintain healthy boundaries while being supportive',
        'Use your secure base to help others feel safe'
      ]
    },
    anxious: {
      title: 'Anxious Attachment',
      description: 'You tend to be comfortable with intimacy but worry about your relationships. You may seek high levels of closeness, intimacy, and responsiveness from your partner.',
      characteristics: [
        'Strong desire for closeness and intimacy',
        'Worry about partner\'s availability and responsiveness',
        'Sensitive to relationship threats',
        'May seek frequent reassurance',
        'Emotionally expressive in relationships'
      ],
      recommendations: [
        'Practice self-soothing techniques when anxious',
        'Communicate needs clearly rather than seeking reassurance',
        'Develop secure friendships and support networks',
        'Work on building self-esteem and self-worth',
        'Consider mindfulness practices to manage anxiety'
      ]
    },
    avoidant: {
      title: 'Avoidant Attachment',
      description: 'You tend to be comfortable with autonomy but may find intimacy challenging. You prefer to maintain independence and may be uncomfortable with too much closeness.',
      characteristics: [
        'Values independence and self-sufficiency',
        'May find intimacy uncomfortable or threatening',
        'Tends to suppress or minimize emotions',
        'Prefers to handle problems alone',
        'May have difficulty trusting others completely'
      ],
      recommendations: [
        'Practice gradually opening up to trusted partners',
        'Work on identifying and expressing emotions',
        'Challenge beliefs about the dangers of dependence',
        'Practice asking for support when needed',
        'Consider therapy to explore attachment patterns'
      ]
    },
    'fearful-avoidant': {
      title: 'Fearful-Avoidant Attachment',
      description: 'You may have mixed feelings about close relationships. While you want emotionally close relationships, you tend to feel uncomfortable with intimacy and worry that others will hurt you.',
      characteristics: [
        'Wants close relationships but fears getting hurt',
        'May have unpredictable relationship patterns',
        'Struggles with trust and vulnerability',
        'May alternate between seeking and avoiding closeness',
        'Often has negative views of self and others'
      ],
      recommendations: [
        'Work on building self-awareness of attachment patterns',
        'Practice gradual trust-building in relationships',
        'Develop emotional regulation skills',
        'Consider professional support to work through past hurts',
        'Focus on building a secure sense of self-worth'
      ]
    }
  };

  return descriptions[style];
}