import { useId } from "react";

/** The app icon: a D you look through, onto the sun, hills and path. The green
 *  tile keeps the cream D readable on light backgrounds. */
const DriftMark = ({ className }: { className?: string }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 1024 1024" className={className} aria-hidden="true">
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0B513C" />
        <stop offset="1" stopColor="#127F5D" />
      </linearGradient>
      <rect width="1024" height="1024" rx="230" fill={`url(#${id}-bg)`} />
      <clipPath id={id}>
        <path d="M286 176H520C704 176 806 318 806 512S704 848 520 848H286Z" />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x="286" y="176" width="520" height="672" fill="#FFEFD3" />
        <circle cx="560" cy="400" r="160" fill="#FFD968" opacity="0.35" />
        <circle cx="560" cy="400" r="106" fill="#FFC83D" />
        <path
          d="M286 600C379.6 516 452.4 526.5 546 589.5S712.4 621 806 537V848H286Z"
          fill="#A5D6BE"
        />
        <path
          d="M286 673.5C390 610.5 494 615.75 598 652.5S754 663 806 621V848H286Z"
          fill="#5DB887"
        />
        <path d="M286 726C416 699.75 572 684 806 723.9V848H286Z" fill="#2F9468" />
        <path
          transform="translate(560 712) scale(0.62)"
          d="M0 0C70 14 118 40 96 78 76 112 -78 122 -112 190 -140 250 -30 300 -40 400L160 330C128 276 20 262 34 216 48 172 176 150 184 88 190 34 90 4 0 0Z"
          fill="#FFEDBB"
        />
      </g>
    </svg>
  );
};

export default DriftMark;
