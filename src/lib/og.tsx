import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { site } from '@/content';
import type { Marked } from '@/components/ui/Heading';

/** Size of every share preview (og:image), the common 1.91:1 card. */
export const ogSize = { width: 1200, height: 630 };

const font = (file: string) => readFile(join(process.cwd(), 'node_modules/geist/dist/fonts', file));

/**
 * Share preview (og:image) in the site's look: the logo and tagline on top, the
 * page's heading with its lime marker in the middle, a mono label below.
 * Drawn from the copy, so it follows the page. Colours are the dark values of
 * tokens.css; CSS variables are not available here. `size` shrinks long headings.
 */
export async function shareImage({ title, label, tagline, size = 104 }: { title: Marked; label: string; tagline: string; size?: number }) {
  const [sans, mono] = await Promise.all([font('geist-sans/Geist-Regular.ttf'), font('geist-mono/GeistMono-Medium.ttf')]);
  const monoStyle = { fontFamily: 'Geist Mono', fontSize: 20, letterSpacing: 1.4, textTransform: 'uppercase', color: '#A6A6A6' } as const;
  const gap = Math.round(size * 0.21);
  const words = (s: string) => s.trim().split(/\s+/).filter(Boolean);
  // Punctuation right after the marked phrase stays outside the marker, as on the page.
  const punct = /^[.,;:!?]+/.exec(title.after)?.[0] ?? '';
  const tail = words(title.after.slice(punct.length));

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64, background: '#050505', color: '#FFFFFF', fontFamily: 'Geist' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, letterSpacing: -1.2 }}>
            <svg width="30" height="30" viewBox="0 0 14 14" fill="#FFFFFF"><path d="M1 1h4v4H1zM1 9h4v4H1zM9 5h4v4H9z" /></svg>
            {site.name.toLowerCase()}
          </div>
          <div style={monoStyle}>{tagline}</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', fontSize: size, lineHeight: 1.02, letterSpacing: -size * 0.04, maxWidth: 1040 }}>
          {words(title.before).map((w, i) => <span key={`b${i}`} style={{ marginRight: gap }}>{w}</span>)}
          <span style={{ display: 'flex', marginRight: gap }}>
            <span style={{ padding: '0 12px', background: '#B8F47A', color: '#050505' }}>{title.mark}</span>
            {punct}
          </span>
          {tail.map((w, i) => <span key={`a${i}`} style={{ marginRight: gap }}>{w}</span>)}
        </div>
        <div style={{ ...monoStyle, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 10, height: 10, background: '#B8F47A' }} />
          {label}
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Geist', data: sans, weight: 400, style: 'normal' },
        { name: 'Geist Mono', data: mono, weight: 500, style: 'normal' },
      ],
    },
  );
}
