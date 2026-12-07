import type { ReactNode } from 'react';
import type { Dictionary } from '@/content';
import { Pill } from '@/components/ui/Controls';
import { Heading, Lead, SectionLabel } from '@/components/ui/Heading';
import { Section } from '@/components/ui/Layout';
import { LogoMark } from '@/components/ui/icons';
import { pad } from './format';

type Home = Dictionary['home'];

const Check = () => (
  <span className="how-chk" aria-hidden="true">
    <svg width="9" height="9" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1.5 4.8l2 2L7.5 2.4" /></svg>
  </span>
);

/**
 * A small piece of what the client gets at each step, built from the samples shown
 * elsewhere on the page (sample report, invoice workflow), so nothing new is claimed.
 * Decorative for screen readers: the step's text says the same.
 */
function Artefact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="panel how-art" aria-hidden="true">
      <span className="mono">{label}</span>
      {children}
    </div>
  );
}

function HowStep({ i, step, art, delay }: { i: number; step: Home['how']['steps'][number]; art: ReactNode; delay: number }) {
  return (
    <li className="how-step" data-rv="" style={{ ['--dl' as string]: `${delay}s` }}>
      {art}
      <span className="mono">{pad(i)}.</span>
      <h3 className="md">{step.title}</h3>
      <p className="sub">{step.body}</p>
    </li>
  );
}

export function HowWeWork({ how, report, workflow, you }: { how: Home['how']; report: Home['analysis']['report']; workflow: Home['workflow']; you: string }) {
  const [a, b, c] = how.cadence;
  const slash = <span className="sub" aria-hidden="true">/</span>;
  const row = report.rows[0];
  const logs = workflow.logs;
  const last = logs[logs.length - 1];
  const art = how.artefacts;
  const arts = [
    <Artefact key="call" label={art.call}>
      <div className="how-pair">
        <span className="how-logo"><LogoMark size={16} /></span>
        <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M6 0v12M0 6h12" /></svg>
        <span className="mono how-you">{you}</span>
      </div>
    </Artefact>,
    <Artefact key="report" label={art.report}>
      <div className="how-rep">
        <span className="how-rep-name">{row.name}<Pill tone="good">{report.levels.high}</Pill></span>
        <span className="rep-bar"><span className="bar" style={{ ['--w' as string]: '100%' }} /><span className="mono hrs">{row.before} {report.unit}</span></span>
        <span className="rep-bar after"><span className="bar" style={{ ['--w' as string]: `${Math.max(4, Math.round((row.after / row.before) * 100))}%` }} /><span className="mono hrs">{row.after} {report.unit}</span></span>
      </div>
    </Artefact>,
    <Artefact key="test" label={art.test}>
      <ul className="list mono how-log">
        {[logs[0], logs[2], logs[3]].map((l) => <li key={l.t + l.msg}><Check /><span>{l.msg}</span></li>)}
      </ul>
    </Artefact>,
    <Artefact key="run" label={art.run}>
      <div className="how-run">
        <span className="mono c-tx how-run-name"><span className="hc-dot live" />{workflow.name} · <span className="c-acc">{workflow.railStatus.running}</span></span>
        <span className="mono how-run-log"><span className="wf-time">{last.t}</span> {last.msg}</span>
      </div>
    </Artefact>,
  ];
  return (
    <Section id="how" titleId="how-title">
      <SectionLabel>{how.label}</SectionLabel>
      <Heading id="how-title" text={how.title} width="14ch" className="how-title" />
      <div className="cadence">
        {/* Each value rises from its own mask, like the headings; the slash stays with the value before it. */}
        <h3 className="lg cadence-line" data-rv="" aria-label={how.cadenceLabel}>
          <span className="wd" style={{ ['--words' as string]: 3 }}>
            <span className="w"><span style={{ ['--i' as string]: 0 }}><span className="nw">{a}</span>&nbsp;{slash}</span></span>{' '}
            <span className="w"><span style={{ ['--i' as string]: 1 }}><span className="nw">{b}</span>&nbsp;{slash}</span></span>{' '}
            <span className="w"><span style={{ ['--i' as string]: 2 }}><span className="nw">{c}</span></span></span>
          </span>
        </h3>
        <Lead width="38ch" style={{ ['--dl' as string]: '.35s' }}>{how.cadenceLead}</Lead>
      </div>
      <ol className="how">
        {how.steps.map((s, i) => <HowStep key={s.title} i={i} step={s} art={arts[i]} delay={i * 0.08} />)}
      </ol>
    </Section>
  );
}
