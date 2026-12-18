'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { Activity, ArrowDown, ArrowRight, Download, Compass, Eye, HeartHandshake, LockKeyhole, ShieldAlert, Sparkles } from 'lucide-react';
import type { PremiumReport, QuizResult } from '@/types';
import { Findings } from './Findings';
import { GuideCardView } from './GuideCardView';
import { RELATIONSHIP_REPORT_PRODUCT } from '@/lib/product';
import { answersChapter, cycleChapter, paragraphsFor, presentReport, type SavedReport } from './reportPresentation';
import styles from './ReportView.module.css';

const STORED_PREMIUM_REPORT_KEY = 'attachmentStylePremiumReport';
const STORED_RESULT_KEY = 'attachmentStyleResult';

function Chapter({ chapter, children }: { chapter: { id: string; title: string }; children: ReactNode }) {
  return (
    <section className={styles.chapter} id={chapter.id} aria-labelledby={`${chapter.id}-title`}>
      <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
      {children}
    </section>
  );
}

function Prose({ text }: { text: string }) {
  return <div className={styles.prose}>{paragraphsFor(text).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>;
}

function ReportDocument({ report, quizResult, progressId }: SavedReport) {
  const data = presentReport({ report, quizResult });
  const { primary, secondary, distribution, guide, chapters } = data;
  const [overview, patterns, communication, compatibility, growth] = [chapters[0], ...chapters.slice(-4)];
  const [download, setDownload] = useState<'idle' | 'busy' | 'error'>('idle');

  async function downloadPdf() {
    setDownload('busy');
    try {
      const { createReportPdf } = await import('./ReportPdf');
      const url = URL.createObjectURL(await createReportPdf(data));
      const link = document.createElement('a');
      link.href = url;
      link.download = guide ? 'attachment-relationship-guide.pdf' : 'relationship-report.pdf';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      setDownload('idle');
    } catch {
      setDownload('error');
    }
  }

  return (
    <article className={styles.report}>
      <header className={styles.cover}>
        <div className={styles.contours} aria-hidden="true">
          <i /><i /><i /><i /><i /><i />
        </div>
        <div className={styles.coverInner}>
          <div className={styles.coverLabel}>
            <span className={styles.coverIcon}><Compass size={19} strokeWidth={1.5} aria-hidden="true" /></span>
            {guide ? RELATIONSHIP_REPORT_PRODUCT.name : 'Personalized Relationship Report'}
          </div>
          <div className={styles.coverContent}>
            <div>
              <h1>{data.title}</h1>
              {guide && <p className="mt-5 max-w-xl text-lg text-[#f3dfbf]">Your focus · {guide.focus}</p>}
              <div className={styles.actions}>
                <button type="button" className={styles.download} onClick={downloadPdf} disabled={download === 'busy'}>
                  <Download size={16} aria-hidden="true" />
                  {download === 'busy' ? 'Preparing PDF…' : 'Download PDF'}
                </button>
                <a className={styles.coverLink} href="#overview">Read your profile <ArrowDown size={15} aria-hidden="true" /></a>
              </div>
              {download === 'error' && <p role="alert">Couldn’t create your PDF. Please try again.</p>}
            </div>
            {primary && (
              <div className={styles.coverProfile}>
                <p>Primary attachment pattern</p>
                <strong>{primary}</strong>
              </div>
            )}
          </div>
          <span className={styles.privateLabel}><LockKeyhole size={13} aria-hidden="true" /> Private assessment</span>
        </div>
      </header>

      <div className={styles.body}>
        <nav className={styles.contents} aria-label="Report contents">
          <p>In this {guide ? 'guide' : 'report'}</p>
          <ul>
            {chapters.map(chapter => <li key={chapter.id}><a href={`#${chapter.id}`}>{chapter.title}</a></li>)}
          </ul>
        </nav>

        <div className={styles.document}>
          <Chapter chapter={overview}>
            {guide && <div className={styles.firstStep}><strong>One thing to try today</strong><p>{guide.tip}</p></div>}
            {data.tied.length > 1 && <p className="mb-4">Your top scores are tied across {data.tied.join(', ')}. The profile highlights one of these patterns.</p>}
            <div className={styles.overview}>
              <div className={styles.summary}>
                <h3>Executive summary</h3>
                <Prose text={data.summary} />
                {data.overview && (
                  <div className={styles.profileNote}>
                    <h3>What this means for you</h3>
                    <Prose text={data.overview} />
                  </div>
                )}
              </div>
              <div className={styles.profile}>
                <dl>
                  {primary && <div><dt>Primary pattern</dt><dd>{primary}</dd></div>}
                  <div><dt>Secondary pattern</dt><dd>{secondary}</dd></div>
                </dl>
                {distribution.length > 0 && (
                  <figure className={styles.distribution}>
                    <figcaption>Share of quiz score</figcaption>
                    <ul>
                      {distribution.map(({ key, label, color, share }) => {
                        return (
                          <li key={key}>
                            <div className={styles.scoreLabel}><span>{label}</span><span>{Math.round(share)}%</span></div>
                            <div className={styles.track} aria-hidden="true">
                              <span style={{ width: `${share}%`, backgroundColor: color }} />
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </figure>
                )}
              </div>
            </div>
          </Chapter>

          {guide && <>
            <Chapter chapter={answersChapter}>
              <div className={styles.interpretation}>{guide.summary}</div>
              <div className={styles.workbook}>
                {guide.evidence.map(card => <GuideCardView key={card.label} card={card} />)}
                <GuideCardView card={guide.balance} />
              </div>
            </Chapter>
            <Chapter chapter={cycleChapter}>
              <ol className={styles.cycle}>
                {guide.steps.map((step, i) => <li key={i}><b>0{i + 1}</b>{step}</li>)}
              </ol>
              <div className={styles.workbook}>
                {guide.interventions.map(card => <GuideCardView key={card.label} card={card} />)}
              </div>
            </Chapter>
          </>}

          <Chapter chapter={patterns}>
            {guide && <div className={styles.workbook}>{guide.scenarios.map(card => <GuideCardView key={card.label} card={card} />)}</div>}
            <div className={styles.findingsGrid}>
              {data.patterns.map((group, index) => (
                <Findings key={group.title} {...group} icon={[Compass, Sparkles, Activity, Eye, Activity, ShieldAlert][index]} />
              ))}
            </div>
          </Chapter>

          <Chapter chapter={communication}>
            {data.communication && <div className={styles.interpretation}><Prose text={data.communication} /></div>}
            {guide && <div className={styles.workbook}>{guide.scripts.map(card => <GuideCardView key={card.label} card={card} />)}</div>}
            <div className={styles.findingsGrid}>
              {data.needs.map((group, index) => (
                <Findings key={group.title} {...group} icon={[HeartHandshake, Compass, Compass][index]} />
              ))}
            </div>
          </Chapter>

          <Chapter chapter={compatibility}>
            {data.compatibility && <div className={styles.interpretation}><Prose text={data.compatibility} /></div>}
            {guide && <div className="mb-5"><GuideCardView card={guide.reflection} /></div>}
            <div className={styles.compatibility}>
              {data.matches.map((group) => (
                <Findings key={group.title} {...group} />
              ))}
            </div>
          </Chapter>

          <Chapter chapter={growth}>
            {guide && <>
              <p className="mb-5 text-sm">Your focus · {guide.focus}. Progress stays in this browser.</p>
              <div className={styles.workbook}>{guide.days.map(card => <GuideCardView key={card.day} card={card} progressId={progressId} />)}</div>
            </>}
            <div className={styles.actionPlan}>
              {data.plan.map((group) => (
                <Findings key={group.title} {...group} />
              ))}
            </div>
            {data.reflection && (
              <aside className={styles.reflection}>
                <h3>A final reflection</h3>
                <Prose text={data.reflection} />
              </aside>
            )}
            <p className="mt-6 text-sm">For education and self-reflection. This guide does not provide a clinical diagnosis.</p>
          </Chapter>
        </div>
      </div>
    </article>
  );
}

export default function ReportView({ purchased }: { purchased?: SavedReport }) {
  const [legacy, setLegacy] = useState<SavedReport | null>();
  useEffect(() => {
    if (purchased) return;
    try {
      const report = window.localStorage.getItem(STORED_PREMIUM_REPORT_KEY);
      if (!report) {
        setLegacy(null);
        return;
      }

      let quizResult: QuizResult | null = null;
      try {
        const result = window.localStorage.getItem(STORED_RESULT_KEY);
        if (result) quizResult = JSON.parse(result) as QuizResult;
      } catch {
        // Older saved reports can be opened without a saved score breakdown.
      }
      const parsedReport = JSON.parse(report) as PremiumReport | null;
      setLegacy(parsedReport ? { report: parsedReport, quizResult } : null);
    } catch {
      setLegacy(null);
    }
  }, [purchased]);

  const saved = purchased ?? legacy;
  if (saved) return <ReportDocument {...saved} />;

  return (
    <div className={styles.empty}>
      <Compass size={32} strokeWidth={1.4} aria-hidden="true" />
      {legacy === undefined ? <p role="status">Opening your report…</p> : (
        <>
          <h1>Your report isn’t ready yet</h1>
          <p>Open the private link from your delivery email or take the assessment to get started.</p>
          <Link href="/test">Take the assessment <ArrowRight size={15} aria-hidden="true" /></Link>
        </>
      )}
    </div>
  );
}
