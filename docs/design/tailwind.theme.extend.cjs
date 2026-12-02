// tailwind.config.ts -> theme.extend  (colors reference the CSS variables in tokens.css so S/M/L and future themes keep working)
module.exports = {
  colors: {
    ink: { 0: 'var(--bg-0)', 1: 'var(--bg-1)', 2: 'var(--bg-2)', 3: 'var(--bg-3)' },
    edge: 'var(--edge)', line: 'var(--line)',
    paper: { 1: 'var(--t-1)', 2: 'var(--t-2)', 3: 'var(--t-3)' },
    vermilion: 'var(--red)', gold: 'var(--gold)', jade: 'var(--jade)', rose: 'var(--rose)', sky: 'var(--sky)',
    ok: { bg: 'var(--ok-bg)' }, bad: { bg: 'var(--bad-bg)' }, sel: { bg: 'var(--sel-bg)' }, info: { bg: 'var(--info-bg)' },
    tone: { 1: 'var(--tone-1)', 2: 'var(--tone-2)', 3: 'var(--tone-3)', 4: 'var(--tone-4)', 5: 'var(--tone-5)' },
  },
  fontFamily: {
    pixel: ['"Pixel Digits"', '"Pixelify Sans"', 'monospace'],
    body: ['"Be Vietnam Pro"', '"Noto Sans SC"', 'system-ui', 'sans-serif'],
    hanzi: ['"Noto Sans SC"', '"PingFang SC"', '"Microsoft YaHei"', 'sans-serif'],
    mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
  },
  // all sizes in rem so html[data-fs=s|m|l] (15/17/19px) scales the whole UI
  fontSize: {
    cap: ['.75rem', { lineHeight: '1.35', letterSpacing: '.06em' }], small: ['.875rem', '1.45'], body: ['1rem', '1.55'], lead: ['1.125rem', '1.55'],
    h3: ['1.25rem', '1.3'], h2: ['1.5rem', '1.15'], h1: ['2rem', '1.1'], display: ['3.5rem', '1'],
    pinyin: ['1.5rem', '1.2'], 'hanzi-m': ['2rem', '1.2'], 'hanzi-l': ['3rem', '1.1'], 'hanzi-xl': ['6rem', '1'],
  },
  borderWidth: { DEFAULT: '2px', 2: '2px', 3: '3px' },
  borderRadius: { DEFAULT: '0px', sm: '2px' },            // pixel look: square corners everywhere
  boxShadow: {
    hard: '0 4px 0 0 #07050C', 'hard-lg': '0 6px 0 0 #07050C', 'hard-0': '0 0 0 0 #07050C',
    'inset-hi': 'inset 0 2px 0 0 rgba(255,255,255,.07)',
    focus: '0 0 0 3px var(--bg-0), 0 0 0 6px var(--sky)',   // + outline: 3px solid #fff; outline-offset: 3px
  },
  maxWidth: { content: '960px', wide: '1120px' },
  spacing: { 4.5: '1.125rem' },                            // rest = Tailwind's 4px grid
  transitionDuration: { 80: '80ms', 140: '140ms', 220: '220ms', 360: '360ms', 600: '600ms' },
  transitionTimingFunction: { pop: 'cubic-bezier(.2,.9,.25,1.2)', out: 'cubic-bezier(.2,.8,.2,1)', pixel: 'steps(2)' },
  keyframes: {
    shake: { '0%,100%': { transform: 'translateX(0)' }, '25%': { transform: 'translateX(-6px)' }, '50%': { transform: 'translateX(6px)' }, '75%': { transform: 'translateX(-4px)' } },
    pop: { '0%': { transform: 'scale(.6)' }, '60%': { transform: 'scale(1.15)' }, '100%': { transform: 'scale(1)' } },
    rise: { from: { transform: 'translateY(8px)', opacity: '0' }, to: { transform: 'none', opacity: '1' } },
    blink: { '50%': { opacity: '0' } },
    bob: { '50%': { transform: 'translateY(-4px)' } },
  },
  animation: { shake: 'shake 360ms steps(6)', pop: 'pop 220ms cubic-bezier(.2,.9,.25,1.2)', rise: 'rise 220ms cubic-bezier(.2,.8,.2,1)', blink: 'blink 1s steps(2) infinite', bob: 'bob 1.2s steps(2) infinite' },
};
// plugin: add variants  motion-reduce:*  is built in; ALSO add  addVariant('reduced', 'html[data-motion=reduced] &')  so the in-app toggle works like the OS setting.
