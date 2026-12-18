import { presentGuide } from './guidePresentation';
import type { PremiumReport, QuizResult } from '@/types';

const attachmentStyles = [
  { key: 'secure', label: 'Secure', color: '#346759' },
  { key: 'anxious', label: 'Anxious', color: '#b27551' },
  { key: 'avoidant', label: 'Avoidant', color: '#667c91' },
  { key: 'fearful', label: 'Fearful-avoidant', color: '#967286' },
] as const;

export const chapters = [
  { id: 'overview', title: 'Attachment profile' },
  { id: 'patterns', title: 'Relationship patterns' },
  { id: 'communication', title: 'Communication' },
  { id: 'compatibility', title: 'Compatibility' },
  { id: 'growth', title: 'Growth plan' },
] as const;

export const answersChapter = { id: 'answers', title: 'What your answers reveal' };
export const cycleChapter = { id: 'cycle', title: 'Your relationship cycle' };
export const guideChapters = [
  chapters[0], answersChapter, cycleChapter,
  { id: 'patterns', title: 'Triggers and blind spots' },
  { id: 'communication', title: 'Your communication guide' },
  { id: 'compatibility', title: 'Understanding your relationships' },
  { id: 'growth', title: 'Seven days of practice' },
];

export type SavedReport = { progressId?: string; report: PremiumReport; quizResult?: QuizResult | null };

export function paragraphsFor(text: string) {
  return text.trim().split(/\n\s*\n/).flatMap(paragraph => {
    if (paragraph.length < 320 || typeof Intl.Segmenter !== 'function') return [paragraph];

    const segments = new Intl.Segmenter('en', { granularity: 'sentence' }).segment(paragraph);
    const blocks: string[] = [];
    let block = '';
    for (const { segment } of segments) {
      block += segment;
      if (block.length >= 240) {
        blocks.push(block.trim());
        block = '';
      }
    }
    if (block.trim()) blocks.push(block.trim());
    return blocks;
  });
}

export function findingText(entry: string, index: number, ordered = false) {
  const text = ordered ? entry.replace(new RegExp(`^(?:Stage|Step) ${index + 1}:\\s*`, 'i'), '') : entry;
  const named = text.match(/^(.{2,52}?)(:\s+|\s+[-–—]\s+)([\s\S]+)$/);
  return named ? { label: named[1], body: named[2] + named[3] } : { label: '', body: text };
}

export function presentReport({ report, quizResult }: SavedReport) {
  const profile = report.core_attachment_analysis;
  const blueprint = report.relationship_blueprint;
  const primary = profile.primary_style?.trim() || attachmentStyles.find(style => style.key === quizResult?.style)?.label;
  const secondary = profile.secondary_style?.trim();
  const scores = quizResult?.scores;
  const total = scores ? attachmentStyles.reduce((sum, style) => sum + scores[style.key], 0) : 0;
  const communication = report.communication_style;
  const compatibility = report.compatibility_analysis;

  return {
    guide: report.guide ? presentGuide(report.guide) : null,
    chapters: report.guide ? guideChapters : chapters,
    tied: scores && total > 0 ? attachmentStyles.filter(s => scores[s.key] === Math.max(...Object.values(scores))).map(s => s.label) : [],
    title: blueprint.title || 'Your Relationship Blueprint',
    primary,
    secondary: secondary || 'None identified',
    distribution: scores && total > 0 ? attachmentStyles.map(style => ({
      ...style, share: scores[style.key] / total * 100,
    })) : [],
    summary: blueprint.summary,
    overview: profile.overview,
    communication: communication.description,
    compatibility: compatibility.summary,
    reflection: report.final_reflection,
    patterns: [
      { title: 'Recurring patterns', entries: report.key_patterns },
      { title: 'Relationship strengths', entries: report.strengths, tone: 'green' },
      { title: 'Emotional triggers', entries: report.emotional_triggers, tone: 'amber' },
      { title: 'Potential blind spots', entries: report.blind_spots },
      { title: 'Reactions under stress', entries: report.protest_behaviors },
      { title: 'Relationship red flags', entries: report.relationship_red_flags, tone: 'rose' },
    ],
    needs: [
      ...(report.practice ? [{ title: 'Conversations to try', entries: report.practice.scripts, tone: 'green' as const }] : []),
      { title: 'What you need', entries: communication.needs, tone: 'green' },
      { title: 'Where you can grow', entries: communication.challenges, tone: 'amber' },
    ],
    matches: [
      { title: 'Complementary dynamics', entries: compatibility.best_matches, tone: 'green' },
      { title: 'Opportunities for growth', entries: compatibility.growth_matches, tone: 'amber' },
      { title: 'Dynamics that may take more effort', entries: compatibility.challenging_matches, tone: 'rose' },
    ],
    plan: [
      ...(report.practice ? [{ title: `Seven-day practice · ${report.practice.focus}`, entries: report.practice.days, tone: 'green' as const }] : []),
      { title: 'Growth roadmap', entries: report.growth_roadmap, ordered: true },
      { title: 'Secure attachment practices', entries: report.secure_attachment_plan, tone: 'green' },
    ],
  } as const;
}

export type ReportData = ReturnType<typeof presentReport>;
