'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import type { GuideCard } from './guidePresentation';

const backgrounds = { lilac: '#f4eff8', mint: '#eaf5ef', sand: '#faf1e5', paper: '#fffefa' };

function Progress({ storageKey }: { storageKey: string }) {
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    try { setChecked(localStorage.getItem(storageKey) === '1'); } catch { /* Session only. */ }
  }, [storageKey]);
  return (
    <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold">
      <input type="checkbox" className="size-5 accent-[#346759]" checked={checked} onChange={e => {
        const done = e.currentTarget.checked;
        setChecked(done);
        try {
          if (done) localStorage.setItem(storageKey, '1');
          else localStorage.removeItem(storageKey);
        } catch { /* Still allow practice without persistence. */ }
      }} />
      {checked ? 'Completed' : 'Mark as complete'}
    </label>
  );
}

export function GuideCardView({ card, progressId }: { card: GuideCard; progressId?: string }) {
  const [status, setStatus] = useState('');
  async function copy() {
    if (!card.message) return;
    try {
      await navigator.clipboard.writeText(card.message);
      setStatus('Copied');
    } catch {
      setStatus('Select the message above to copy it.');
    }
  }
  return (
    <article style={{ background: backgrounds[card.tone] }} className="rounded-3xl border border-[#23473917] p-5 text-[#192d28] [overflow-wrap:anywhere] sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[.14em] text-[#81552f]">{card.label}</p>
      <h3 className="mt-2 font-serif text-2xl font-medium leading-tight tracking-tight">{card.title}</h3>
      <dl className="mt-4 space-y-3">
        {card.rows.map(([label, value]) => (
          <div key={label}>
            {label && <dt className="mb-1 text-xs font-bold uppercase tracking-wider text-[#346759]">{label}</dt>}
            <dd className={label === 'Try saying' || label === 'You chose' ? 'border-l-2 border-[#bc9364] pl-4 font-serif text-xl leading-snug' : 'text-[.97rem] leading-relaxed'}>{value}</dd>
          </div>
        ))}
      </dl>
      {card.message && (
        <button type="button" onClick={copy} className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-[#193e34] px-5 text-sm font-semibold text-white">
          {status === 'Copied' ? <Check size={16} /> : <Copy size={16} />}{status || 'Copy opening message'}
        </button>
      )}
      {card.day && progressId && <Progress storageKey={`guide-day:${progressId}:${card.day}`} />}
    </article>
  );
}
