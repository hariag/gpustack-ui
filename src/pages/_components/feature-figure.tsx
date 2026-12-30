import type { ReactNode } from 'react';
import css from './feature-figure.module.less';

/** A single pictogram, shared by empty inventories and read-only feature notices. */
export default function FeatureFigure({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className={css.figure}>
      <svg width="210" height="132" viewBox="0 0 210 132" fill="none">
        <ellipse
          cx="105"
          cy="95"
          rx="94"
          ry="25"
          className={css.orbit}
          strokeDasharray="3 5"
        />
        <path
          d="M28 76h16l18 10h22M126 86h22l18-10h16M166 36h-10l-12 8M44 36h10l12 8"
          className={css.line}
          strokeLinecap="round"
        />
        <path
          d="M100 64q5-2 10 0l53 23q7 4 0 8l-53 24q-5 2-10 0L47 95q-7-4 0-8z"
          className={css.foot}
        />
        <path
          d="M100 53q5-2 10 0l53 23q7 4 0 8l-53 24q-5 2-10 0L47 84q-7-4 0-8z"
          className={css.plate}
        />
        <circle cx="28" cy="76" r="3" className={css.teal} />
        <circle cx="182" cy="76" r="3" className={css.blue} />
        <circle cx="42" cy="36" r="2" className={css.blue} />
        <circle cx="168" cy="36" r="2" className={css.teal} />
        <path
          d="M76 12h8m-4-4v8M178 56h8m-4-4v8M23 105h6m-3-3v6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
      <span className={css.badge}>{children}</span>
    </div>
  );
}
