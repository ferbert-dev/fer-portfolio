import { track } from '@vercel/analytics';
import { site } from '@/content/site';

/**
 * Custom analytics events, sent to Umami Cloud (decision 24) and, when
 * NEXT_PUBLIC_ANALYTICS_EVENTS=1 (Vercel Pro only), also to Vercel.
 * Page views are tracked automatically by both scripts; everything here is extra.
 *
 * Every event carries the same two properties so exports line up in one table:
 *   location: where on the site it happened (header, hero, pricing, a page path, ...)
 *   label:    what was chosen (a section id, a link target, a field name, ...)
 * A few events add more properties (see docs/analytics.md); Vercel only receives the first two.
 * Never put personal data (names, emails, message text, typed values) into an event.
 * Full list: docs/analytics.md.
 */
export type EventName =
  | 'section_view'
  | 'scroll_depth'
  | 'page_exit'
  | 'cta_click'
  | 'nav_click'
  | 'email_click'
  | 'demo_question'
  | 'faq_open'
  | 'offer_details'
  | 'calculator_use'
  | 'form_start'
  | 'form_field'
  | 'form_error'
  | 'form_abandon'
  | 'contact_submit'
  | 'contact_channel'
  | 'theme_change'
  | 'blog_filter';

type Data = Record<string, string | number>;
type Umami = { track: (name: string, data?: Data) => void };

/** Vercel custom events need a Pro plan; on Hobby the switch stays off. */
export const eventsEnabled = process.env.NEXT_PUBLIC_ANALYTICS_EVENTS === '1';
/** Any custom events at all: Umami is on whenever site.umami is set. */
export const analyticsEnabled = eventsEnabled || site.umami !== null;

// Umami loads after the page is interactive; events from before that wait here.
const pending: [string, Data][] = [];
const umami = () => (typeof window === 'undefined' ? undefined : (window as unknown as { umami?: Umami }).umami);

/** Sends the events queued before the Umami script was ready (called from its onLoad). */
export function flushQueue() {
  const u = umami();
  if (!u) return;
  for (const [name, data] of pending.splice(0)) u.track(name, data);
}

export function trackEvent(name: EventName, location: string, label = '', extra: Data = {}) {
  if (eventsEnabled) track(name, { location, label });
  if (!site.umami) return;
  const data = { location, label, ...extra };
  const u = umami();
  if (u) u.track(name, data);
  else if (pending.length < 50) pending.push([name, data]);
}

/** Attributes that tag a clickable element; the delegated listener in Tracker.tsx sends them. */
export type TrackTag = { 'data-track': EventName; 'data-track-location': string; 'data-track-label'?: string };

export function tag(name: EventName, location: string, label?: string): TrackTag {
  return { 'data-track': name, 'data-track-location': location, ...(label ? { 'data-track-label': label } : {}) };
}

/** Rough time on a page, in buckets so reports stay readable. */
export function timeBucket(ms: number): string {
  const s = ms / 1000;
  return s < 10 ? '0-10s' : s < 30 ? '10-30s' : s < 60 ? '30-60s' : s < 180 ? '1-3m' : s < 600 ? '3-10m' : '10m+';
}

/**
 * Runs `fn` once when the visitor leaves: the tab is hidden or closed, or the
 * component unmounts (client-side navigation). Hidden counts as leaving because
 * on phones it is often the last moment a page can send anything. Returns the cleanup.
 */
export function onLeave(fn: () => void): () => void {
  let done = false;
  const once = () => {
    if (done) return;
    done = true;
    fn();
  };
  const onHide = () => { if (document.visibilityState === 'hidden') once(); };
  document.addEventListener('visibilitychange', onHide);
  window.addEventListener('pagehide', once);
  return () => {
    document.removeEventListener('visibilitychange', onHide);
    window.removeEventListener('pagehide', once);
    once();
  };
}
