'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { site } from '@/content/site';
import { analyticsEnabled, eventsEnabled, flushQueue, onLeave, timeBucket, trackEvent, type EventName } from '@/lib/analytics';

/** Umami only counts visits on the public address, never on previews or localhost. */
const domain = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? site.url).hostname;
const DEPTHS = [25, 50, 75, 100];

/**
 * One listener for the whole site, so components only need tags, not code:
 * - loads the Umami script (decision 24),
 * - clicks on any element with data-track send that event,
 * - each element with data-section sends section_view once per page view when it reaches the upper half of the window,
 * - scroll_depth at 25, 50, 75 and 100 % of the page, once each per page view,
 * - page_exit when the visitor leaves: the section on screen, the deepest section and depth reached, rough time,
 * - opening a FAQ item (details.faq) sends faq_open with its question.
 * Does nothing unless custom events are switched on (see src/lib/analytics.ts).
 */
export function Tracker() {
  const path = usePathname();

  useEffect(() => {
    if (!analyticsEnabled) return;
    if (eventsEnabled) {
      // The Vercel script loads after first paint; queue early events (the hero is on screen at once)
      // the same way Vercel's plain-HTML snippet does, so they are sent once the script is ready.
      const w = window as unknown as { va?: (...args: unknown[]) => void; vaq?: unknown[][] };
      w.va = w.va || ((...args: unknown[]) => { (w.vaq = w.vaq || []).push(args); });
    }
    const started = performance.now();
    const sections = () => Array.from(document.querySelectorAll<HTMLElement>('[data-section]'));

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (!el) return;
      trackEvent(el.dataset.track as EventName, el.dataset.trackLocation ?? '', el.dataset.trackLabel ?? '');
    };
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (d.matches?.('details.faq') && d.open) trackEvent('faq_open', 'faq', d.querySelector('summary')?.textContent?.trim() ?? '');
    };

    const seen = new Set<string>();
    let deepest = '';
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.section;
          if (!entry.isIntersecting || !id || seen.has(id)) continue;
          seen.add(id);
          trackEvent('section_view', path, id);
        }
        // Deepest = the seen section that comes last on the page.
        deepest = sections().reduce((d, el) => (seen.has(el.dataset.section ?? '') ? el.dataset.section ?? d : d), deepest);
      },
      // Counts once the section reaches the upper half of the window; works for sections taller than the screen.
      { rootMargin: '0px 0px -50% 0px' },
    );
    sections().forEach((el) => io.observe(el));

    // Scroll depth: how far the bottom of the window got, as a share of the page.
    let depth = 0;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const doc = document.documentElement;
      const pct = Math.min(100, Math.round(((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100));
      for (const d of DEPTHS) if (pct >= d && depth < d) { depth = d; trackEvent('scroll_depth', path, String(d)); }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    // A short page that fits the window counts as read to the bottom only after the visitor has been there a moment.
    const first = window.setTimeout(measure, 1500);

    // Where people stop: the section under the middle of the window when they leave.
    const stopLeave = onLeave(() => {
      const mid = window.innerHeight / 2;
      const here = sections().find((el) => { const r = el.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; });
      trackEvent('page_exit', path, here?.dataset.section ?? (deepest || 'none'), { deepest: deepest || 'none', depth, time: timeBucket(performance.now() - started) });
    });

    document.addEventListener('click', onClick, true);
    document.addEventListener('toggle', onToggle, true);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      stopLeave();
      io.disconnect();
      window.clearTimeout(first);
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('toggle', onToggle, true);
      window.removeEventListener('scroll', onScroll);
    };
  }, [path]);

  if (!site.umami) return null;
  // Cookieless; query strings are left out of page views (the contact link from the estimate carries numbers).
  return <Script id="umami-script" src={site.umami.script} data-website-id={site.umami.websiteId} data-domains={domain} data-exclude-search="true" strategy="afterInteractive" onReady={flushQueue} />;
}
