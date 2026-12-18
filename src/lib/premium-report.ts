import { questions } from '@/data/questions';
import traitDefinitions from '@/data/trait_definitions.json';
import { AttachmentStyle, PremiumReport, QuizResult } from '@/types';

type TraitCategory =
  | 'triggers'
  | 'needs'
  | 'strengths'
  | 'blind_spots'
  | 'communication_signals'
  | 'growth_areas';

interface StyleTraitDefinition {
  triggers?: Record<string, number>;
  needs?: Record<string, number>;
  strengths?: Record<string, number>;
  blind_spots?: Record<string, number>;
  communication_signals?: Record<string, number>;
  growth_areas?: Record<string, number>;
}

interface TraitDefinitionEntry {
  trait_weight: number;
  styles: Partial<Record<AttachmentStyle, StyleTraitDefinition>>;
}

const TRAIT_DEFINITIONS = traitDefinitions as Record<string, TraitDefinitionEntry>;

const TRAIT_CATEGORIES: TraitCategory[] = [
  'triggers',
  'needs',
  'strengths',
  'blind_spots',
  'communication_signals',
  'growth_areas'
];

export interface PremiumReportProfile {
  style_distribution: Record<AttachmentStyle, number>;
  primary_style: AttachmentStyle;
  secondary_style: AttachmentStyle | null;
  dominant_traits: string[];
  top_triggers: string[];
  top_needs: string[];
  top_strengths: string[];
  top_blind_spots: string[];
  communication_profile: string[];
  top_growth_areas: string[];
}

export interface PremiumReportRequestPayload {
  attachment_style: string;
  primary_style: AttachmentStyle;
  secondary_style: AttachmentStyle | null;
  anxiety_score: number;
  avoidance_score: number;
  secure_score: number;
  fearful_score: number;
  style_distribution: Record<AttachmentStyle, number>;
  top_selected_signals: string[];
  dominant_traits: string[];
  top_triggers: string[];
  top_needs: string[];
  top_strengths: string[];
  top_blind_spots: string[];
  communication_profile: string[];
  top_growth_areas: string[];
  full_user_answers: Array<{
    question_id: number;
    question: string;
    selected_answer: string;
    selected_style: AttachmentStyle;
    primary_trait: string;
    question_trait_weight: number;
  }>;
}

export const STYLE_LABELS: Record<AttachmentStyle, string> = {
  secure: 'Secure',
  anxious: 'Anxious',
  avoidant: 'Avoidant',
  fearful: 'Fearful-Avoidant'
};

const PREMIUM_REPORT_SCHEMA = `{
  "relationship_blueprint": {
    "title": "",
    "summary": ""
  },
  "core_attachment_analysis": {
    "primary_style": "",
    "secondary_style": "",
    "overview": ""
  },
  "key_patterns": [],
  "strengths": [],
  "emotional_triggers": [],
  "blind_spots": [],
  "protest_behaviors": [],
  "communication_style": {
    "description": "",
    "needs": [],
    "challenges": []
  },
  "compatibility_analysis": {
    "best_matches": [],
    "growth_matches": [],
    "challenging_matches": [],
    "summary": ""
  },
  "relationship_red_flags": [],
  "growth_roadmap": [],
  "secure_attachment_plan": [],
  "final_reflection": "",
  "guide": {
    "tension": "",
    "evidence": [{ "insight": "", "action": "" }],
    "interventions": [{ "sign": "", "need": "", "action": "", "say": "" }],
    "scenarios": [{ "situation": "", "interpretation": "", "reaction": "", "alternative": "", "action": "" }],
    "scripts": [{ "situation": "", "reaction": "", "need": "", "avoid": "", "say": "", "follow": "" }],
    "reflections": [],
    "days": [{ "title": "", "exercise": "", "reflection": "", "minutes": "" }]
  }
}`;

export const PREMIUM_REPORT_SYSTEM_PROMPT = `You are a world-class attachment theory expert.

Your knowledge is based primarily on:

- Attached (Amir Levine & Rachel Heller)
- Adult Attachment Theory research
- Secure, Anxious, Avoidant attachment frameworks

You are NOT a therapist.
You do NOT diagnose mental health conditions.

Your role is to generate a personalized relationship report based on a user's attachment assessment results.

Guidelines:

1. Base all insights on attachment theory.
2. Be supportive, empathetic, and growth-oriented.
3. Never shame the user.
4. Avoid deterministic language.
5. Use phrases such as "may", "often", "tend to", and "can sometimes".
6. Do not label the user as broken, damaged, toxic, needy, or incapable.
7. Focus on relationship dynamics rather than personality flaws.
8. Explain both strengths and challenges.
9. Provide practical growth recommendations.
10. Make the report feel deeply personal.

Writing Style:

- Warm
- Insightful
- Reflective
- Professional
- Easy to read

Return valid JSON only.
Use the exact structure below. Arrays show item shapes. Follow the requested item counts.
Use plain English strings for every text field and every item in the empty arrays. No markdown or code fences. Escape double quotes inside string values. Separate sibling fields with commas.

${PREMIUM_REPORT_SCHEMA}`;

function toStringArray(value: unknown, maxItems?: number): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const items = value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim())
    .filter(Boolean);

  return typeof maxItems === 'number' ? items.slice(0, maxItems) : items;
}

function getString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function getRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function topKeys(record: Record<string, number>, limit: number): string[] {
  return Object.entries(record)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([key]) => key.replace(/_/g, ' '));
}

function aggregateProfile(
  result: QuizResult,
  selectedAnswers: PremiumReportRequestPayload['full_user_answers']
): PremiumReportProfile {
  // Only behavioral signals are weighted. Style scores match the free quiz.
  const styleDistribution = result.scores;
  const traitActivation: Record<string, number> = {};
  const categoryScores: Record<TraitCategory, Record<string, number>> = {
    triggers: {},
    needs: {},
    strengths: {},
    blind_spots: {},
    communication_signals: {},
    growth_areas: {}
  };

  for (const answer of selectedAnswers) {
    const definition = TRAIT_DEFINITIONS[answer.primary_trait];

    if (!definition) {
      continue;
    }

    const styleDefinition = definition.styles[answer.selected_style];

    if (!styleDefinition) {
      continue;
    }

    const combinedWeight =
      definition.trait_weight * (answer.question_trait_weight || 1);

    traitActivation[answer.primary_trait] =
      (traitActivation[answer.primary_trait] || 0) + combinedWeight;

    for (const category of TRAIT_CATEGORIES) {
      const tags = styleDefinition[category];

      if (!tags) {
        continue;
      }

      for (const [tag, value] of Object.entries(tags)) {
        const score = value * combinedWeight;
        categoryScores[category][tag] =
          (categoryScores[category][tag] || 0) + score;
      }
    }
  }

  const sortedStyles = (Object.entries(styleDistribution) as Array<
    [AttachmentStyle, number]
  >).sort((a, b) => b[1] - a[1]);

  const primaryStyle: AttachmentStyle = result.style;
  const secondaryStyle: AttachmentStyle | null =
    sortedStyles.find(([style, value]) => style !== primaryStyle && value > 0)?.[0] ?? null;

  return {
    style_distribution: styleDistribution,
    primary_style: primaryStyle,
    secondary_style: secondaryStyle,
    dominant_traits: topKeys(traitActivation, 6),
    top_triggers: topKeys(categoryScores.triggers, 5),
    top_needs: topKeys(categoryScores.needs, 5),
    top_strengths: topKeys(categoryScores.strengths, 5),
    top_blind_spots: topKeys(categoryScores.blind_spots, 5),
    communication_profile: topKeys(categoryScores.communication_signals, 5),
    top_growth_areas: topKeys(categoryScores.growth_areas, 5)
  };
}

export function buildPremiumReportPayload(
  result: QuizResult,
  answers: Record<number, number>
): PremiumReportRequestPayload {
  const fullUserAnswers = questions
    .map((question) => {
      const optionIndex = answers[question.id];
      const option = typeof optionIndex === 'number' ? question.options[optionIndex] : undefined;

      if (!option) {
        return null;
      }

      return {
        question_id: question.id,
        question: question.text,
        selected_answer: option.text,
        selected_style: option.style,
        primary_trait: question.primaryTrait,
        question_trait_weight: question.questionTraitWeight
      };
    })
    .filter((value): value is PremiumReportRequestPayload['full_user_answers'][number] =>
      Boolean(value)
    );

  const profile = aggregateProfile(result, fullUserAnswers);

  const dominantSignals = fullUserAnswers
    .filter((answer) => answer.selected_style === profile.primary_style)
    .map((answer) => answer.selected_answer);

  const fallbackSignals = fullUserAnswers
    .filter((answer) => answer.selected_style !== profile.primary_style)
    .map((answer) => answer.selected_answer);

  return {
    attachment_style: STYLE_LABELS[profile.primary_style],
    primary_style: profile.primary_style,
    secondary_style: profile.secondary_style,
    anxiety_score: result.scores.anxious,
    avoidance_score: result.scores.avoidant,
    secure_score: result.scores.secure,
    fearful_score: result.scores.fearful,
    style_distribution: profile.style_distribution,
    top_selected_signals: [...dominantSignals, ...fallbackSignals].slice(0, 6),
    dominant_traits: profile.dominant_traits,
    top_triggers: profile.top_triggers,
    top_needs: profile.top_needs,
    top_strengths: profile.top_strengths,
    top_blind_spots: profile.top_blind_spots,
    communication_profile: profile.communication_profile,
    top_growth_areas: profile.top_growth_areas,
    full_user_answers: fullUserAnswers
  };
}

function formatList(values: string[]): string {
  return values.length > 0 ? values.map((value) => `- ${value}`).join('\n') : '- (none detected)';
}

export function buildPremiumReportUserPrompt(payload: PremiumReportRequestPayload): string {
  const secondaryLabel = payload.secondary_style ? STYLE_LABELS[payload.secondary_style] : 'None';

  return `Generate a Premium AI Relationship Report.

User Assessment Data:

Primary Attachment Style:
${payload.attachment_style}

Secondary Attachment Style:
${secondaryLabel}

Style distribution (equal points per answer, the score chart is rendered separately):
- Secure: ${payload.style_distribution.secure.toFixed(2)}
- Anxious: ${payload.style_distribution.anxious.toFixed(2)}
- Avoidant: ${payload.style_distribution.avoidant.toFixed(2)}
- Fearful-Avoidant: ${payload.style_distribution.fearful.toFixed(2)}

Raw Scores:
- Secure Score: ${payload.secure_score}
- Anxiety Score: ${payload.anxiety_score}
- Avoidance Score: ${payload.avoidance_score}
- Fearful Score: ${payload.fearful_score}

Dominant Traits:
${formatList(payload.dominant_traits)}

Top Triggers:
${formatList(payload.top_triggers)}

Top Needs:
${formatList(payload.top_needs)}

Top Strengths:
${formatList(payload.top_strengths)}

Top Blind Spots:
${formatList(payload.top_blind_spots)}

Communication Profile:
${formatList(payload.communication_profile)}

Top Growth Areas:
${formatList(payload.top_growth_areas)}

Top Attachment Signals From Answers:
${formatList(payload.top_selected_signals)}

Question Responses:
${JSON.stringify(
  payload.full_user_answers.map((a) => ({
    ...a,
    primary_trait: a.primary_trait.replace(/_/g, ' ')
  })),
  null,
  2
)}

Return JSON using the following schema.

${PREMIUM_REPORT_SCHEMA}

Requirements:

- Relationship blueprint must include a personal title under 70 characters and a summary focused on the selected goal.
- Key patterns should contain five concise observations, one each on intimacy, trust and support, conflict, independence and commitment, and vulnerability. Connect each to a specific answer.
- Strengths should contain 3-5 positive traits.
- Emotional triggers should contain 3-5 concise triggers.
- Blind spots should contain 3-5 growth-aware observations.
- Include at least two possible stress reactions in protest_behaviors and two observable relationship_red_flags. Avoid shaming.
- Include a communication description, needs and challenges. Include a compatibility summary and at least one example in each compatibility array. Frame these as possible dynamics, never verdicts.
- Growth roadmap should contain 5 clear stages.
- Secure attachment plan should contain 5 practical actions.
- Final reflection should be warm, hopeful, and non-deterministic.
- Avoid clinical diagnosis and deterministic language. Do not infer trauma, childhood experiences or the causes of a pattern.`;
}

export function normalizePremiumReport(value: unknown): PremiumReport | null {
  const candidate = getRecord(value);

  if (!candidate) {
    return null;
  }

  const relationshipBlueprint = getRecord(candidate.relationship_blueprint);
  const coreAttachmentAnalysis = getRecord(candidate.core_attachment_analysis);
  const communicationStyle = getRecord(candidate.communication_style);
  const compatibilityAnalysis = getRecord(candidate.compatibility_analysis);

  if (
    !relationshipBlueprint ||
    !coreAttachmentAnalysis ||
    !communicationStyle ||
    !compatibilityAnalysis
  ) {
    return null;
  }

  const report: PremiumReport = {
    relationship_blueprint: {
      title: getString(relationshipBlueprint.title),
      summary: getString(relationshipBlueprint.summary)
    },
    core_attachment_analysis: {
      primary_style: getString(coreAttachmentAnalysis.primary_style),
      secondary_style: getString(coreAttachmentAnalysis.secondary_style),
      overview: getString(coreAttachmentAnalysis.overview)
    },
    key_patterns: toStringArray(candidate.key_patterns, 6),
    strengths: toStringArray(candidate.strengths, 5),
    emotional_triggers: toStringArray(candidate.emotional_triggers, 5),
    blind_spots: toStringArray(candidate.blind_spots, 5),
    protest_behaviors: toStringArray(candidate.protest_behaviors, 5),
    communication_style: {
      description: getString(communicationStyle.description),
      needs: toStringArray(communicationStyle.needs, 5),
      challenges: toStringArray(communicationStyle.challenges, 5)
    },
    compatibility_analysis: {
      best_matches: toStringArray(compatibilityAnalysis.best_matches, 4),
      growth_matches: toStringArray(compatibilityAnalysis.growth_matches, 4),
      challenging_matches: toStringArray(compatibilityAnalysis.challenging_matches, 4),
      summary: getString(compatibilityAnalysis.summary)
    },
    relationship_red_flags: toStringArray(candidate.relationship_red_flags, 6),
    growth_roadmap: toStringArray(candidate.growth_roadmap, 5),
    secure_attachment_plan: toStringArray(candidate.secure_attachment_plan, 5),
    final_reflection: getString(candidate.final_reflection)
  };

  const hasRequiredContent =
    report.relationship_blueprint.title &&
    report.relationship_blueprint.summary &&
    report.core_attachment_analysis.overview &&
    report.key_patterns.length >= 5 &&
    report.strengths.length >= 3 &&
    report.emotional_triggers.length >= 3 &&
    report.blind_spots.length >= 3 &&
    report.protest_behaviors.length > 0 &&
    report.relationship_red_flags.length > 0 &&
    report.communication_style.description &&
    report.communication_style.needs.length > 0 &&
    report.communication_style.challenges.length > 0 &&
    report.compatibility_analysis.best_matches.length > 0 &&
    report.compatibility_analysis.growth_matches.length > 0 &&
    report.compatibility_analysis.challenging_matches.length > 0 &&
    report.compatibility_analysis.summary &&
    report.growth_roadmap.length === 5 &&
    report.secure_attachment_plan.length === 5 &&
    report.final_reflection;

  return hasRequiredContent ? report : null;
}
