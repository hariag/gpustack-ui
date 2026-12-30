import { useId } from 'react';
import css from './theme-preview.module.less';

export type PreviewMode = 'light' | 'realDark' | 'auto';

const themes = {
  light: {
    stage: '#e5efff',
    paper: '#fff',
    ink: '#193a68',
    muted: '#c5d6ee',
    tab: '#edf3fc',
    blue: '#395ef4',
    line: '#17b4c2',
    foreground: '#fff'
  },
  dark: {
    stage: '#0c1629',
    paper: '#162940',
    ink: '#e0edff',
    muted: '#3a577a',
    tab: '#213955',
    blue: '#6184ff',
    line: '#2bced0',
    foreground: '#fff'
  }
};

function Shell({ dark }: { dark: boolean }) {
  const p = dark ? themes.dark : themes.light;
  return (
    <g>
      <rect width="280" height="164" fill={p.stage} />
      <rect x="6" y="6" width="53" height="152" rx="6" fill={p.paper} />
      <path d="M12 20l7-8h4l-7 8zm7 0 5-6h4l-5 6z" fill={p.blue} />
      <rect x="30" y="14" width="19" height="4" rx="2" fill={p.ink} />
      <rect x="11" y="27" width="43" height="8" rx="3" fill={p.tab} />
      <rect x="11" y="41" width="43" height="11" rx="3" fill={p.blue} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} fill={i ? p.muted : p.foreground}>
          <rect x="15" y={45 + 14 * i} width="4" height="4" rx="1" />
          <rect
            x="23"
            y={45 + 14 * i}
            width={i % 3 === 1 ? 17 : 22}
            height="3.5"
            rx="1.5"
          />
        </g>
      ))}
      <circle cx="18" cy="147" r="5" fill={p.blue} />
      <rect x="27" y="145" width="17" height="4" rx="2" fill={p.muted} />
      <rect x="66" y="11" width="45" height="6" rx="3" fill={p.ink} />
      <rect x="115" y="11.5" width="31" height="5" rx="2.5" fill={p.muted} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={244 + 13 * i} cy="14" r="4" fill={p.paper} />
      ))}
      <rect x="66" y="26" width="94" height="38" rx="5" fill={p.blue} />
      <rect
        x="74"
        y="34"
        width="26"
        height="3.5"
        rx="1.7"
        fill={p.foreground}
        opacity=".7"
      />
      <rect x="74" y="43" width="38" height="9" rx="2.5" fill={p.foreground} />
      <path
        d="M124 49l13-6 13 6-13 6zm0-6 13-6 13 6-13 6zm0-6 13-6 13 6-13 6z"
        stroke={p.foreground}
        fill="none"
        opacity=".8"
      />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${166 + 57 * i},26)`}>
          <rect width="51" height="38" rx="5" fill={p.paper} />
          <rect x="6" y="7" width="25" height="3" rx="1.5" fill={p.muted} />
          <rect x="6" y="15" width="16" height="7" rx="2" fill={p.ink} />
          <path
            d="M27 23l4-4 4 2 5-8 5 4"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            stroke={i ? p.line : p.blue}
          />
        </g>
      ))}
      <rect x="66" y="70" width="125" height="88" rx="5" fill={p.paper} />
      <rect x="198" y="70" width="76" height="88" rx="5" fill={p.paper} />
      <rect x="75" y="80" width="34" height="4" rx="2" fill={p.ink} />
      <rect x="207" y="80" width="29" height="4" rx="2" fill={p.ink} />
      {[18, 32, 27, 45, 35, 49, 41, 25, 32].map((h, i) => (
        <g key={i}>
          <rect
            x={75 + i * 12}
            y={147 - h}
            rx="1.6"
            width="7.5"
            height={h}
            fill={p.blue}
          />
          <rect
            x={75 + i * 12}
            y={147 - h}
            rx="1.2"
            width="7.5"
            height={h / 3}
            fill={p.line}
          />
        </g>
      ))}
      <circle
        cx="236"
        cy="120"
        r="21"
        stroke={p.line}
        strokeWidth="7"
        fill="none"
      />
      <circle
        cx="236"
        cy="120"
        r="21"
        stroke={p.blue}
        strokeWidth="7"
        strokeDasharray="84 52"
        transform="rotate(-90 236 120)"
        fill="none"
      />
    </g>
  );
}

export default function ThemePreview({ mode }: { mode: PreviewMode }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 280 164"
      aria-hidden="true"
      focusable="false"
      className={css.preview}
    >
      <Shell dark={mode === 'realDark'} />
      {mode === 'auto' && (
        <>
          <defs>
            <clipPath id={id}>
              <rect x="140" width="140" height="164" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${id})`}>
            <Shell dark />
          </g>
          <path d="M140 0v164" stroke="#95add7" strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}
