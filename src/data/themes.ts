export type Theme = {
  id: string;
  name: string;
  scheme: 'dark' | 'light';
  bg: string;
  surface: string;
  text: string;
  muted: string;
  accent: string;
  border: string;
  shadow: string;
};

/**
 * Gotham, in two modes. The dark palette is the default; the light one is a
 * warm newsprint interpretation for daylight reading. Both keep the comic-red
 * accent and the same pixelated masthead.
 */
export const themes: Theme[] = [
  {
    id: 'gotham',
    name: 'Gotham',
    scheme: 'dark',
    bg: '#0A0A0B',
    surface: '#141416',
    text: '#F2F2F0',
    muted: '#8C8C8A',
    accent: '#E23A3A',
    border: '#2A2A2C',
    shadow: 'rgba(0, 0, 0, 0.55)',
  },
  {
    id: 'gotham-light',
    name: 'Gotham Light',
    scheme: 'light',
    bg: '#F4F1EA',
    surface: '#EAE5DA',
    text: '#141414',
    muted: '#66625B',
    accent: '#B3261E',
    border: '#D6CFC2',
    shadow: 'rgba(20, 20, 20, 0.12)',
  },
];

export const defaultTheme = 'gotham';

export const themeCSS = themes
  .map(
    (t) => `[data-theme='${t.id}'] {
  --bg: ${t.bg};
  --surface: ${t.surface};
  --text: ${t.text};
  --muted: ${t.muted};
  --accent: ${t.accent};
  --border: ${t.border};
  --shadow: ${t.shadow};
}`,
  )
  .join('\n\n');

export const themeBootstrap = `(function () {
  var ids = ${JSON.stringify(themes.map((t) => t.id))};
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  var theme = ids.indexOf(stored) > -1 ? stored : 'gotham';
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme === 'gotham-light' ? 'light' : 'dark';
})();`;
