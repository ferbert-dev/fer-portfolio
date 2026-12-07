'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from 'react';
import type { Dictionary } from '@/content';
import { site } from '@/content';
import { ArrowTile, SubmitButton } from '@/components/ui/Button';
import { Field, ToggleChip } from '@/components/ui/Controls';
import { onLeave, trackEvent } from '@/lib/analytics';
import { estimate } from '@/components/home/Calculator';

type Props = { form: Dictionary['contact']['form']; sent: Dictionary['contact']['sent']; privacyHref: string };
type Errors = Partial<Record<'name' | 'email' | 'message', string>>;
type Values = { name: string; email: string; company: string; size: string; message: string };

/** Some mail apps cut longer mailto links; the message is shortened to stay under this. */
const MAX_MAILTO = 1800;

/**
 * Builds the email the visitor sends from their own mail app (decision 17):
 * the message, then one line per detail.
 */
function mailtoHref(form: Props['form'], v: Values, topics: string[]): string {
  const m = form.mail;
  const subject = `${m.subject} ${v.name || m.anonymous}${v.company ? `, ${v.company}` : ''}`;
  const details = [
    `${m.name}: ${v.name}`,
    `${m.email}: ${v.email}`,
    `${m.company}: ${v.company || m.none}`,
    `${m.size}: ${v.size}`,
    `${m.topics}: ${topics.join(', ') || m.none}`,
  ].join('\n');
  const build = (message: string) =>
    `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n${details}`)}`;
  let message = v.message;
  let href = build(message);
  while (href.length > MAX_MAILTO && message.length > 1) {
    message = `${message.slice(0, Math.max(0, message.length - Math.ceil((href.length - MAX_MAILTO) / 3) - 1)).trimEnd()}…`;
    href = build(message);
  }
  return href;
}

export function ContactForm({ form, sent, privacyHref }: Props) {
  const [on, setOn] = useState<boolean[]>(form.topicList.map((_, i) => i === 0));
  const [mailto, setMailto] = useState<string | null>(null);
  const [values, setValues] = useState<Values | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  // Coming from the savings estimate on the home page: start the message with its numbers.
  const [fromEstimate, setFromEstimate] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const [people, hours, share] = ['people', 'hours', 'share'].map((k) => Number(q.get(k)));
    if (!(people > 0 && hours >= 0 && share > 0 && share <= 100)) return;
    const { weekly } = estimate(people, hours, share);
    const v: Record<string, number> = { people, hours, share, weekly };
    setFromEstimate(form.estimate.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? '')));
  }, [form.estimate]);

  /*
   * Form funnel (docs/analytics.md): form_start on the first field entered, form_field the first
   * time each field is left filled in, form_error on a blocked send, form_abandon when the visitor
   * leaves after starting without sending. Only field names are recorded, never what is typed.
   */
  const funnel = useRef({ started: false, sent: false, last: '', filled: new Set<string>() });
  const fieldOf = (t: EventTarget) => (t as HTMLInputElement).name || ((t as Element).closest?.('.cf-topics') ? 'topics' : '');
  const filled = (field: string) => {
    const f = funnel.current;
    if (!field || f.filled.has(field)) return;
    f.filled.add(field);
    trackEvent('form_field', 'contact', field);
  };
  const onFocus = (e: FocusEvent<HTMLFormElement>) => {
    const field = fieldOf(e.target);
    if (!field) return;
    const f = funnel.current;
    f.last = field;
    if (!f.started) {
      f.started = true;
      trackEvent('form_start', 'contact', field);
    }
  };
  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    const t = e.target as EventTarget as HTMLInputElement;
    if (t.name && t.value.trim() && t.tagName !== 'SELECT') filled(t.name);
  };
  useEffect(
    () =>
      onLeave(() => {
        const f = funnel.current;
        if (f.started && !f.sent) trackEvent('form_abandon', 'contact', f.last, { filled: f.filled.size });
      }),
    [],
  );

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? '');
    const input: Values = {
      name: get('name').trim(),
      email: get('email').trim(),
      company: get('company').trim(),
      size: get('size'),
      message: get('message').trim(),
    };
    const next: Errors = {};
    if (!input.name) next.name = form.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) next.email = form.errors.email;
    if (!input.message) next.message = form.errors.message;
    setErrors(next);
    if (Object.keys(next).length) {
      trackEvent('form_error', 'contact', Object.keys(next).join(','));
      const first = Object.keys(next)[0];
      (e.currentTarget.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    const topics = form.topicList.filter((_, i) => on[i]);
    const href = mailtoHref(form, input, topics);
    funnel.current.sent = true;
    // Topics only: never names, emails or message text.
    trackEvent('contact_submit', 'contact', topics.join(', '));
    setValues(input);
    setMailto(href);
    window.location.href = href;
  };

  if (mailto) {
    return (
      <div role="status" className="sent">
        <span className="sent-ico">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 5h14v10H3z M3 5l7 6 7-6" /></svg>
        </span>
        <h2 className="md">{sent.title}</h2>
        <p className="sub">{sent.body.replace('{email}', site.email)}</p>
        <p className="sub">
          {sent.fallbackBefore} <a href={mailto} className="c-tx">{sent.fallbackLink}</a> {sent.fallbackAfter}{' '}
          <a href={`mailto:${site.email}`} className="c-tx">{site.email}</a>.
        </p>
        <button type="button" className="lnk mono btn-plain" onClick={() => setMailto(null)}>
          {sent.back}
          <ArrowTile />
        </button>
      </div>
    );
  }

  const aria = (k: keyof Errors) => (errors[k] ? { 'aria-invalid': true, 'aria-describedby': `${k}-err` } : {});

  return (
    <form id="contact-form" onSubmit={submit} onFocus={onFocus} onBlur={onBlur} noValidate aria-label={form.label} className="cform">
      <div className="f2">
        <Field htmlFor="n" label={form.name} error={errors.name} errorId="name-err"><input className="inp" id="n" name="name" type="text" autoComplete="name" required defaultValue={values?.name} {...aria('name')} /></Field>
        <Field htmlFor="e" label={form.email} error={errors.email} errorId="email-err"><input className="inp" id="e" name="email" type="email" autoComplete="email" spellCheck={false} required defaultValue={values?.email} {...aria('email')} /></Field>
        <Field htmlFor="co" label={form.company}><input className="inp" id="co" name="company" type="text" autoComplete="organization" defaultValue={values?.company} /></Field>
        <Field htmlFor="sz" label={form.size}>
          <select className="inp" id="sz" name="size" onChange={() => filled('size')} defaultValue={values?.size ?? form.sizeDefault}>
            {form.sizes.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
      </div>
      <fieldset className="cf-topics">
        <legend className="mono">{form.topics}</legend>
        <div className="cf-chips">
          {form.topicList.map((label, i) => (
            <ToggleChip key={label} variant="topic" pressed={on[i]} onClick={() => { setOn((v) => v.map((x, j) => (j === i ? !x : x))); filled('topics'); }}>{label}</ToggleChip>
          ))}
        </div>
      </fieldset>
      <Field htmlFor="msg" label={form.message} error={errors.message} errorId="message-err" hint={form.hint}>
        <textarea key={fromEstimate ? 'estimate' : 'empty'} className="inp" id="msg" name="message" rows={6} placeholder={form.placeholder} defaultValue={values?.message ?? (fromEstimate ? `${fromEstimate}\n\n` : undefined)} {...aria('message')} />
      </Field>
      <div className="cf-foot">
        <span className="sub cf-note">{form.opensMail} {form.privacy} <Link href={privacyHref} className="c-tx">{form.privacyLink}</Link></span>
        <SubmitButton label={form.submit} />
      </div>
    </form>
  );
}
