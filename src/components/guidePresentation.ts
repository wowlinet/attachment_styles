import type { GuideDetails } from '@/types';

export interface GuideCard {
  label: string;
  title: string;
  rows: [string, string][];
  tone: 'lilac' | 'mint' | 'sand' | 'paper';
  message?: string;
  day?: number;
}

export function scriptCard(script: GuideDetails['scripts'][number], index: number): GuideCard {
  return {
    label: `Conversation 0${index + 1}`, title: script.situation, tone: 'mint',
    rows: [['Possible reaction', script.reaction], ['What you need', script.need], ['Watch for', script.avoid],
      ['Try saying', script.say], ['Follow up', script.follow]],
    message: script.say,
  };
}

export function dayCard(day: GuideDetails['days'][number], index: number): GuideCard {
  return {
    label: `Day 0${index + 1}   ·   ${day.minutes}`, title: day.title, tone: 'paper', day: index + 1,
    rows: [['Practice', day.exercise], ['Reflect', day.reflection]],
  };
}

export function presentGuide(guide: GuideDetails) {
  return {
    focus: guide.focus,
    summary: guide.summary,
    balance: { label: 'Inner balance', title: 'The needs you may be balancing', tone: 'lilac',
      rows: [['', guide.balance], ['In practice', guide.tension]] } satisfies GuideCard,
    evidence: guide.evidence.map((e, i): GuideCard => ({
      label: `Your answer 0${i + 1}`, title: e.question, tone: 'paper',
      rows: [['You chose', `“${e.answer}”`], ['How this can help or hinder', e.insight], ['Try this', e.action]],
    })),
    steps: guide.steps, tip: guide.tip,
    interventions: guide.interventions.map((e, i): GuideCard => ({
      label: `Step 0${i + 1}`, title: guide.steps[i], tone: 'mint',
      rows: [['Notice', e.sign], ['Possible need', e.need], ['Try this', e.action], ['Try saying', e.say]],
    })),
    scenarios: guide.scenarios.map((e, i): GuideCard => ({
      label: `Situation 0${i + 1}`, title: e.situation, tone: 'sand',
      rows: [['First interpretation', e.interpretation], ['Possible response', e.reaction], ['Another possibility', e.alternative], ['Next step', e.action]],
    })),
    scripts: guide.scripts.map(scriptCard),
    reflection: { label: 'Relationship check-in', title: 'What happens when you ask for what you need?', tone: 'lilac',
      rows: guide.reflections.map((q, i): [string, string] => [`0${i + 1}`, q]) } satisfies GuideCard,
    days: guide.days.map(dayCard),
  };
}
