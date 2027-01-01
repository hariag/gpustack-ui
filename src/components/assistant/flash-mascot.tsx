import { useId } from 'react';

type Expression = 'ready' | 'happy' | 'busy' | 'reply';

// Small and large renditions share the silhouette. Unique paint ids allow the
// launcher, conversation header and welcome illustration to coexist.
export default function FlashMascot({
  size = 68,
  face = 'ready'
}: {
  size?: number;
  face?: Expression;
}) {
  const prefix = useId().replace(/:/g, '');
  const id = (name: string) => prefix + name;
  const ink = (name: string) => 'url(#' + id(name) + ')';
  const happy = face === 'happy' || face === 'reply';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 112 112"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block', flexShrink: 0, overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={id('blue')} x1=".12" y1=".05" x2=".78" y2="1">
          <stop stopColor="#61EBFF" />
          <stop offset=".35" stopColor="#3986FF" />
          <stop offset=".72" stopColor="#3455FB" />
          <stop offset="1" stopColor="#153ABA" />
        </linearGradient>
        <linearGradient id={id('shell')} x1=".32" y1=".06" x2=".65" y2="1">
          <stop stopColor="#FFFFFF" />
          <stop offset=".57" stopColor="#F0F8FF" />
          <stop offset=".86" stopColor="#CBDEFF" />
          <stop offset="1" stopColor="#9EBCFF" />
        </linearGradient>
        <radialGradient id={id('visor')} cx=".4" cy="0" r="1">
          <stop stopColor="#344DA9" />
          <stop offset=".65" stopColor="#14265C" />
          <stop offset="1" stopColor="#101C49" />
        </radialGradient>
        <linearGradient id={id('light')} x2="0" y2="1">
          <stop stopColor="#F3FFFF" />
          <stop offset=".42" stopColor="#7DFAFF" />
          <stop offset="1" stopColor="#16CCFF" />
        </linearGradient>
        <linearGradient id={id('spark')} x2=".6" y2="1">
          <stop stopColor="#FFF38C" />
          <stop offset="1" stopColor="#FFAD1B" />
        </linearGradient>
      </defs>
      <ellipse
        cx="56"
        cy="104.5"
        rx="26"
        ry="3.6"
        fill="#142FA9"
        opacity=".13"
      />
      <g strokeWidth="2.4" stroke="#EDF8FF" strokeLinejoin="round">
        <path d="M34 72Q25 100 52 103Q81 105 80 73Z" fill={ink('blue')} />
        <path
          d="M37 76Q24 74 21 87C18 100 33 101 38 89L41 82Z"
          fill={ink('shell')}
        />
        <path
          d={
            happy
              ? 'M74 76C77 71 85 70 90 67C94 56 107 61 103 72Q99 87 79 89Z'
              : 'M75 75Q89 75 92 87C95 99 81 102 75 90L71 82Z'
          }
          fill={ink('shell')}
        />
      </g>
      <path d="M51 83H66L58 90H62L49 99L53 91H47Z" fill="white" />
      <g transform={happy ? 'rotate(-6 54 54)' : 'rotate(-3 56 54)'}>
        <g stroke="#F6FCFF" strokeWidth="2.6" strokeLinejoin="round">
          <path
            d="M14 48C10 39 9 16 15 12Q21 8 42 25L71 25Q93 8 98 14C102 19 101 39 97 49Z"
            fill={ink('blue')}
          />
          <path
            d="M17 40C1 38 -2 70 15 68L23 66V41ZM95 40C111 38 114 70 97 68L89 66V41Z"
            fill={ink('blue')}
          />
        </g>
        <path
          d="M18 32L18 20Q21 18 33 28ZM93 32L94 21Q91 19 80 28Z"
          fill="#8DF8FF"
        />
        <path
          d="M13 54C13 29 30 21 56 21Q99 21 99 54C99 78 82 83 56 83C30 83 13 78 13 54Z"
          fill={ink('shell')}
          stroke="#FFFFFF"
          strokeWidth="2.6"
        />
        <path
          d="M23 39Q34 24 57 25"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M21 55C21 38 36 34 56 34S91 38 91 55C91 72 77 75 56 75S21 72 21 55Z"
          fill={ink('visor')}
          stroke="#A8C6FF"
          strokeWidth="2"
        />
        <path
          d="M28 46C37 36 61 36 71 38"
          stroke="#D5F8FF"
          strokeOpacity=".27"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M55 6H72L62 16H70L48 33L53 20H44Z"
          fill={ink('spark')}
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {face === 'busy' ? (
          <g fill={ink('light')}>
            <circle cx="42" cy="55" r="3.6" />
            <circle cx="56" cy="55" r="3.6" />
            <circle cx="70" cy="55" r="3.6" />
          </g>
        ) : (
          <>
            {happy ? (
              <path
                d="M34 55Q40 43 46 55M66 55Q72 43 78 55"
                stroke="#82F7FF"
                strokeWidth="4.6"
                strokeLinecap="round"
              />
            ) : (
              <g fill={ink('light')}>
                <rect x="35" y="45" width="10" height="16" rx="5" />
                <rect x="67" y="45" width="10" height="16" rx="5" />
              </g>
            )}
            <path
              d="M51 60Q56 67 61 60"
              stroke="#A0FAFF"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
            <g fill="#FFA5B9">
              <ellipse cx="31.8" cy="61.8" rx="4.5" ry="2.4" />
              <ellipse cx="80.2" cy="61.8" rx="4.5" ry="2.4" />
            </g>
          </>
        )}
      </g>
      {happy && (
        <path
          d="M102 20Q102 29 110 30Q102 31 102 40Q101 31 94 30Q101 29 102 20Z"
          fill="#FFBD37"
          stroke="#FFF"
          strokeWidth="1.6"
        />
      )}
    </svg>
  );
}
