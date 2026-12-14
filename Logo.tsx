import { useId } from "react";
import { cn } from "@/utils/cn";
import { WORDMARK_MAIN, WORDMARK_SUB } from "./logoWordmark";

type LogoProps = {
  /** Controls the rendered size, e.g. "h-14 w-14 sm:h-15 sm:w-15". */
  className?: string;
};

/*
 * SHIROMANI ENERGY logo — circular badge (1:1) with a navy outer ring, an orange
 * crescent ring, a rising sun over a roof with a solar panel, and the wordmark.
 * Drawn as a single scalable vector so it stays sharp at any size and never
 * stretches or crops. Geometry uses a 1000 x 1000 viewBox.
 */
const NAVY = "#0C2D6E";
const ORANGE = "#F6A81C";
const WHITE = "#FFFFFF";

const SUN = { cx: 500, cy: 380, rOuter: 115, rInner: 95 };
const RAY_ANGLES = [190, 210, 230, 250, 270, 290, 310, 330, 350];
const RAY_HALF_WIDTH = 5.2;
const RAY_BASE_RADIUS = 114;

const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (deg: number, r: number) =>
  `${(SUN.cx + r * Math.cos(rad(deg))).toFixed(1)},${(SUN.cy + r * Math.sin(rad(deg))).toFixed(1)}`;
const rayTipRadius = (deg: number) => 205 + 45 * Math.abs(Math.cos(rad(deg)));

const RAYS = RAY_ANGLES.map(
  (a) =>
    `M${pt(a - RAY_HALF_WIDTH, RAY_BASE_RADIUS)}L${pt(a, rayTipRadius(a))}L${pt(
      a + RAY_HALF_WIDTH,
      RAY_BASE_RADIUS
    )}Z`
).join("");

const SUN_BAND = `M${SUN.cx - SUN.rOuter},${SUN.cy}A${SUN.rOuter},${SUN.rOuter} 0 0 1 ${
  SUN.cx + SUN.rOuter
},${SUN.cy}L${SUN.cx + SUN.rInner},${SUN.cy}A${SUN.rInner},${SUN.rInner} 0 0 0 ${
  SUN.cx - SUN.rInner
},${SUN.cy}Z`;

const ROOF = "M206,472L419,355L556,472L786,472";
const HOUSE_MASK = "M206,472L419,355L556,472L786,472L786,520L206,520Z";

const PANEL = { tl: [428, 358], tr: [629, 375], br: [786, 472], bl: [556, 472] };
const mix = (a: number[], b: number[], f: number) =>
  `${(a[0] + (b[0] - a[0]) * f).toFixed(1)},${(a[1] + (b[1] - a[1]) * f).toFixed(1)}`;
const PANEL_SHAPE = `M${PANEL.tl}L${PANEL.tr}L${PANEL.br}L${PANEL.bl}Z`;
const PANEL_GRID = [1 / 3, 2 / 3]
  .flatMap((f) => [
    `M${mix(PANEL.tl, PANEL.tr, f)}L${mix(PANEL.bl, PANEL.br, f)}`,
    `M${mix(PANEL.tl, PANEL.bl, f)}L${mix(PANEL.tr, PANEL.br, f)}`,
  ])
  .join("");

const WINDOW_SQUARES: [number, number][] = [
  [383, 427],
  [422, 427],
  [383, 466],
  [422, 466],
];

export function Logo({ className }: LogoProps) {
  const gradId = `logo-panel-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <span className="group inline-flex shrink-0 items-center">
      <svg
        viewBox="0 0 1000 1000"
        className={cn(
          "h-14 w-14 transition-transform duration-300 group-hover:scale-105",
          className
        )}
        role="img"
        aria-label="SHIROMANI ENERGY"
      >
        <title>SHIROMANI ENERGY</title>
        <defs>
          <linearGradient
            id={gradId}
            gradientUnits="userSpaceOnUse"
            x1="428"
            y1="358"
            x2="786"
            y2="472"
          >
            <stop offset="0%" stopColor="#3BB8F2" />
            <stop offset="55%" stopColor="#1668C4" />
            <stop offset="100%" stopColor={NAVY} />
          </linearGradient>
        </defs>

        {/* Badge rings */}
        <circle cx="500" cy="500" r="490" fill={WHITE} />
        <circle cx="500" cy="500" r="481" fill="none" stroke={NAVY} strokeWidth="18" />
        <path
          fill={ORANGE}
          fillRule="evenodd"
          d="M500,42A458,458 0 1 1 500,958A458,458 0 1 1 500,42ZM511,59A441,441 0 1 0 511,941A441,441 0 1 0 511,59Z"
        />

        {/* Sun rising behind the roof */}
        <path fill={ORANGE} d={RAYS} />
        <path fill={ORANGE} d={SUN_BAND} />

        {/* House with solar panel */}
        <path fill={WHITE} d={HOUSE_MASK} />
        <path fill={`url(#${gradId})`} d={PANEL_SHAPE} />
        <path fill="none" stroke={WHITE} strokeWidth="5" d={PANEL_GRID} />
        <path
          fill="none"
          stroke={NAVY}
          strokeWidth="24"
          strokeLinejoin="miter"
          strokeMiterlimit="6"
          d={ROOF}
        />
        {WINDOW_SQUARES.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="30" height="30" fill={NAVY} />
        ))}

        {/* Wordmark */}
        <path fill={NAVY} d={WORDMARK_MAIN.d} />
        <path fill={NAVY} d={WORDMARK_SUB.d} />
        <path fill={ORANGE} d="M93,667L278,659L278,675ZM907,667L721,659L721,675Z" />
      </svg>
    </span>
  );
}
