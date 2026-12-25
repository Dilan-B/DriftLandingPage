// The app's sky: stars, a sun, clouds and rolling hills. It looks the same in
// both site themes, so text on it is always light. Decorative only. All of its
// motion is CSS (styles/scene.css), steered by a few custom properties:
//   --day      0 night .. 1 full day (ScrollStory sets it)
//   --px --py  -1 .. 1, where the cursor is (Parallax sets them)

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

const Cloud = ({ className }: { className: string }) => (
  <svg viewBox="0 0 200 70" className={`scene-cloud ${className}`}>
    <path
      d="M28 66a22 22 0 0 1-2-43.9A34 34 0 0 1 90 14a26 26 0 0 1 43 9 21 21 0 0 1 37 12 16 16 0 0 1 2 31Z"
      fill="#fff"
    />
  </svg>
);

interface SceneProps {
  tone?: "dawn" | "day" | "scroll";
  /** Centre of the sun, in percent of the box. The CSS has a default. */
  sun?: { x: string; y: string };
  /** Colour of the front hill. Match the section below to blend into it. */
  ground?: string;
  className?: string;
}

const Scene = ({
  tone = "dawn",
  sun,
  ground,
  className = "",
}: SceneProps) => (
  <div aria-hidden="true" className={`scene scene-${tone} ${className}`}>
    <div className="scene-sky-dawn" />
    <div className="scene-sky-day" />
    <svg className="scene-stars">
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
    <div className="scene-shooting-star" />
    <div className="scene-sun" style={sun && { left: sun.x, top: sun.y }} />
    <Cloud className="scene-cloud-a" />
    <Cloud className="scene-cloud-b" />
    <Cloud className="scene-cloud-c" />
    <svg className="scene-hill scene-hill-far" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path d="M0 130C220 30 420 40 660 120S1130 170 1440 50V320H0Z" />
    </svg>
    <svg className="scene-hill scene-hill-mid" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path d="M0 210C260 110 520 130 780 196S1230 214 1440 140V320H0Z" />
    </svg>
    <svg className="scene-hill scene-hill-near" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <path
        d="M0 274C330 300 620 214 940 254S1320 292 1440 262V321H0Z"
        style={ground ? { fill: ground } : undefined}
      />
    </svg>
  </div>
);

export default Scene;
