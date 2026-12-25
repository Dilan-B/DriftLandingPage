// The app's sky: stars, a dawn gradient, a sun and rolling hills. It looks the
// same in both site themes, so text on it is always light. Decorative only.

// Fixed positions (not random) so the server and browser draw the same sky.
const spread = (n: number) => {
  const v = Math.sin(n * 12.9898) * 43758.5453;
  return Math.round((v - Math.floor(v)) * 1000) / 1000;
};
const STARS = Array.from({ length: 64 }, (_, i) => ({
  x: (spread(i + 1) * 100).toFixed(1),
  y: (spread(i + 101) * 62).toFixed(1),
  r: (0.7 + spread(i + 201) * 1.4).toFixed(2),
  o: (0.15 + spread(i + 301) * 0.45).toFixed(2),
}));

interface SceneProps {
  /** Centre of the sun and its glow, in percent of the box. */
  sun?: { x: string; y: string };
  /** Leave the sun out and keep only its glow. */
  glowOnly?: boolean;
  /** Colour of the front hill. Match the section below to blend into it. */
  ground?: string;
  className?: string;
}

const Scene = ({
  sun = { x: "76%", y: "52%" },
  glowOnly = false,
  ground = "#0B4A39",
  className = "",
}: SceneProps) => (
  <div
    aria-hidden="true"
    className={`scene pointer-events-none absolute inset-0 overflow-hidden ${className}`}
  >
    <svg className="absolute inset-0 h-full w-full">
      {STARS.map((s, i) => (
        <circle
          key={i}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.r}
          fill="#fff"
          opacity={s.o}
        />
      ))}
    </svg>
    <div className={`scene-sun ${glowOnly ? "scene-sun-glow" : ""}`} style={{ left: sun.x, top: sun.y }} />
    <svg
      className="absolute inset-x-0 bottom-0 h-[34%] max-h-[290px] w-full"
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
    >
      <path
        d="M0 130C220 30 420 40 660 120S1130 170 1440 50V320H0Z"
        fill="#1F7D68"
      />
      <path
        d="M0 210C260 110 520 130 780 196S1230 214 1440 140V320H0Z"
        fill="#125C4A"
      />
      <path d="M0 274C330 300 620 214 940 254S1320 292 1440 262V321H0Z" fill={ground} />
    </svg>
  </div>
);

export default Scene;
