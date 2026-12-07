'use client';

import { useId, useRef, useState } from 'react';
import type { Dictionary, Locale } from '@/content';
import { PrimaryButton } from '@/components/ui/Button';
import { tag, trackEvent } from '@/lib/analytics';

type Calc = Dictionary['home']['analysis']['calc'];

/** Working weeks in a year, after holidays and leave. Named in the note under the results. */
export const WEEKS = 46;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Number.isFinite(v) ? v : lo));
/** What the visitor typed, as a number in range; an empty or half-typed field counts as 0. */
const read = (s: string, hi: number) => clamp(parseFloat(s), 0, hi);

/** The estimate, shared with the contact form so both read the same numbers. */
export function estimate(people: number, hours: number, share: number) {
  const weekly = Math.round(people * hours * (share / 100));
  return { weekly, yearly: weekly * WEEKS };
}

/**
 * Savings estimate on the visitor's own numbers. Nothing here is a claim of ours:
 * every input, the automatable share included, is theirs to set. "Send these numbers"
 * opens the contact form with the estimate written into the message.
 */
export function Calculator({ calc, locale, contactHref }: { calc: Calc; locale: Locale; contactHref: string }) {
  const id = useId();
  // Fields keep the text as typed, so a field can be cleared and retyped; the sums read it as a number.
  const [peopleText, setPeople] = useState('2');
  const [hoursText, setHours] = useState('10');
  const [share, setShare] = useState(50);
  const [costText, setCost] = useState('');
  // calculator_use: which fields visitors change, each once per page view. Never the values.
  const used = useRef(new Set<string>());
  const use = (field: string) => { if (!used.current.has(field)) { used.current.add(field); trackEvent('calculator_use', 'analysis', field); } };
  const people = read(peopleText, 10000);
  const hours = read(hoursText, 168);
  const cost = read(costText, 10000);
  const { weekly, yearly } = estimate(people, hours, share);
  const num = new Intl.NumberFormat(locale);
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  const query = new URLSearchParams({ people: String(people), hours: String(hours), share: String(share) });

  return (
    <div className="panel lift calc" data-rv="">
      <div className="calc-head">
        <h3 className="md">{calc.title}</h3>
        <p className="sub calc-lead">{calc.lead}</p>
      </div>
      <div className="calc-body">
        <div className="calc-in">
          <div className="fld">
            <label className="mono" htmlFor={`${id}-p`}>{calc.people}</label>
            <input className="inp" id={`${id}-p`} type="number" inputMode="numeric" min={1} max={10000} value={peopleText} onChange={(e) => { setPeople(e.target.value); use('people'); }} />
          </div>
          <div className="fld">
            <label className="mono" htmlFor={`${id}-h`}>{calc.hours}</label>
            <input className="inp" id={`${id}-h`} type="number" inputMode="numeric" min={0} max={168} value={hoursText} onChange={(e) => { setHours(e.target.value); use('hours'); }} />
          </div>
          <div className="fld calc-share">
            <label className="mono" htmlFor={`${id}-s`}>{calc.share}<output htmlFor={`${id}-s`} className="c-tx num">{share} %</output></label>
            <input className="calc-range" id={`${id}-s`} type="range" min={10} max={90} step={5} value={share} onChange={(e) => { setShare(e.target.valueAsNumber); use('share'); }} />
            <span className="sub fld-hint">{calc.shareHint}</span>
          </div>
          <div className="fld">
            <label className="mono" htmlFor={`${id}-c`}>{calc.cost}</label>
            <input className="inp" id={`${id}-c`} type="number" inputMode="numeric" min={0} max={10000} placeholder={calc.costPlaceholder} value={costText} onChange={(e) => { setCost(e.target.value); use('cost'); }} />
          </div>
        </div>
        <div className="calc-out" aria-live="polite">
          <div className="calc-big"><span className="num">{num.format(weekly)}</span> <span className="sub">{calc.weekly}</span></div>
          <div className="calc-row"><span className="num c-tx">{num.format(yearly)}</span> {calc.yearly}</div>
          {cost > 0 ? <div className="calc-row"><span className="num c-acc">{money.format(yearly * cost)}</span> {calc.money}</div> : null}
          <p className="mono calc-note">{calc.note.replace('{weeks}', String(WEEKS))}</p>
          <PrimaryButton href={`${contactHref}?${query}`} label={calc.send} scramble={false} className="self-start" track={tag('cta_click', 'analysis', 'calculator')} />
        </div>
      </div>
    </div>
  );
}
