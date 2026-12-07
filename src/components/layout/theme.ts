export type ThemeMode = 'auto' | 'light' | 'dark';
export const THEME_KEY = 'ferbert-theme';

/** Page background per theme (--bg in tokens.css), used for the browser's theme-color. */
export const THEME_COLORS = { dark: '#050505', light: '#FAFAF8' } as const;

/**
 * Points the <meta name="theme-color"> tags (one per system scheme) at the chosen theme,
 * so the phone's browser bar matches the page. Auto gives each tag back its own scheme's colour.
 */
export function syncThemeColor(mode: ThemeMode) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    const own = m.media.includes('light') ? THEME_COLORS.light : THEME_COLORS.dark;
    m.content = mode === 'auto' ? own : THEME_COLORS[mode];
  });
}

/** Runs in <head> before first paint so the page never flashes the wrong theme. */
export const themeScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');document.documentElement.setAttribute('data-theme',t==='light'||t==='dark'?t:'auto')}catch(e){document.documentElement.setAttribute('data-theme','auto')}})()`;
