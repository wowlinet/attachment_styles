import type { LucideIcon } from 'lucide-react';
import { findingText } from './reportPresentation';
import styles from './ReportView.module.css';

export function Findings({ title, entries, ordered = false, tone = 'plain', icon: Icon }: {
  title: string;
  entries?: string[];
  ordered?: boolean;
  tone?: 'plain' | 'green' | 'amber' | 'rose';
  icon?: LucideIcon;
}) {
  if (!entries?.length) return null;
  const List = ordered ? 'ol' : 'ul';

  return (
    <div className={styles.finding} data-tone={tone}>
      <h3>{Icon && <Icon size={17} strokeWidth={1.65} aria-hidden="true" />}{title}</h3>
      <List className={ordered ? styles.steps : styles.findingList} role={ordered ? 'list' : undefined}>
        {entries.map((entry, index) => {
          const { label, body } = findingText(entry, index, ordered);
          return (
            <li key={`${index}-${entry}`}>
              {label && <strong>{label}</strong>}{body}
            </li>
          );
        })}
      </List>
    </div>
  );
}
