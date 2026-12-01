import { useId } from "react";
import { cn } from "@/lib/cn";
import { RUNNER_SILHOUETTE } from "./runner-silhouette";

type RunnerVariant = "hero" | "footer" | "accent";

type RunnerMotionProps = {
  variant?: RunnerVariant;
  /** Multiplies each runner’s base scale. */
  scale?: number;
  /** Extra rotation, in degrees, added to each runner. */
  rotate?: number;
  opacity?: number;
  /** Mirror the silhouette. Streaks stay behind the direction it faces. */
  flip?: boolean;
  className?: string;
};

type Placement = {
  x: number;
  y: number;
  rot: number;
  scale: number;
  opacity: number;
  grad: "a" | "b";
};

const layouts: Record<
  RunnerVariant,
  { align: string; runners: Placement[] }
> = {
  footer: {
    align: "xMaxYMid slice",
    runners: [
      { x: 980, y: 180, rot: -5, scale: 0.7, opacity: 0.5, grad: "b" },
      { x: 280, y: 520, rot: 4, scale: 0.85, opacity: 0.45, grad: "b" },
      { x: 700, y: 360, rot: 0, scale: 1.15, opacity: 1, grad: "a" },
    ],
  },
  hero: {
    align: "xMinYMid slice",
    runners: [
      { x: 860, y: 150, rot: -5, scale: 0.7, opacity: 0.5, grad: "b" },
      { x: 140, y: 540, rot: 4, scale: 0.85, opacity: 0.45, grad: "b" },
      { x: 280, y: 390, rot: 0, scale: 1.2, opacity: 1, grad: "a" },
    ],
  },
  accent: {
    align: "xMidYMid meet",
    runners: [
      { x: 880, y: 240, rot: -5, scale: 0.7, opacity: 0.5, grad: "b" },
      { x: 340, y: 560, rot: 4, scale: 0.85, opacity: 0.45, grad: "b" },
      { x: 620, y: 400, rot: 0, scale: 1.05, opacity: 1, grad: "a" },
    ],
  },
};

/**
 * Grainy watercolor runners. Filters live once in <defs> and are not animated.
 * Mobile and reduced-motion use the pre-rendered still.
 */
export function RunnerMotion({
  variant = "footer",
  scale = 1,
  rotate = 0,
  opacity = 1,
  flip = false,
  className,
}: RunnerMotionProps) {
  const id = useId().replace(/:/g, "");
  const layout = layouts[variant];
  const trail = flip ? 1 : -1;

  return (
    <div
      className={cn("runner-motion", `runner-motion-${variant}`, className)}
      style={{ opacity }}
      aria-hidden
    >
      <img
        className="runner-motion-fallback"
        src="/images/runner-motion.webp"
        srcSet="/images/runner-motion.webp 1x, /images/runner-motion@2x.webp 2x"
        alt=""
        draggable={false}
      />
      <svg
        className="runner-motion-live"
        viewBox="0 0 1200 800"
        preserveAspectRatio={layout.align}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`${id}-a`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--runner-pink)" />
            <stop offset="0.3" stopColor="var(--runner-red)" />
            <stop offset="0.5" stopColor="var(--runner-orange)" />
            <stop offset="0.68" stopColor="var(--runner-violet)" />
            <stop offset="1" stopColor="var(--runner-blue)" />
          </linearGradient>
          <linearGradient id={`${id}-b`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--runner-blue)" />
            <stop offset="0.4" stopColor="var(--runner-violet-deep)" />
            <stop offset="0.7" stopColor="var(--runner-pink)" />
            <stop offset="1" stopColor="var(--runner-red)" />
          </linearGradient>
          <filter id={`${id}-streak`} x="-80%" y="-40%" width="260%" height="180%">
            <feGaussianBlur stdDeviation="75 6" result="b" />
            <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="4" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 9 -3.8" result="g" />
            <feComposite in="b" in2="g" operator="in" />
          </filter>
          <filter id={`${id}-mid`} x="-50%" y="-40%" width="200%" height="180%">
            <feGaussianBlur stdDeviation="25 4" result="b" />
            <feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="9" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 8 -3.2" result="g" />
            <feComposite in="b" in2="g" operator="in" />
          </filter>
          <filter id={`${id}-core`} x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05 0.03" numOctaves="2" seed="2" result="w" />
            <feDisplacementMap in="SourceGraphic" in2="w" scale="6" result="d" />
            <feGaussianBlur in="d" stdDeviation="4 2" result="b" />
            <feTurbulence type="fractalNoise" baseFrequency="2" numOctaves="1" seed="7" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 9 -3.4" result="g" />
            <feComposite in="b" in2="g" operator="in" />
          </filter>
          <filter id={`${id}-paper`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="1" />
            <feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .55  0 0 0 .16 0" />
          </filter>
          <path id={`${id}-runner`} d={RUNNER_SILHOUETTE} />
        </defs>
        {layout.runners.map((runner) => {
          const placement = `translate(${runner.x} ${runner.y}) rotate(${runner.rot + rotate}) scale(${runner.scale * scale}) translate(-367 -367)${flip ? " scale(-1 1) translate(-736 0)" : ""}`;
          const fill = `url(#${id}-${runner.grad})`;
          return (
            <g key={`${runner.x}-${runner.y}`} opacity={runner.opacity}>
              <g transform={`translate(${trail * 300} 0)`} opacity="0.5">
                <use href={`#${id}-runner`} fill={fill} filter={`url(#${id}-streak)`} transform={placement} />
              </g>
              <g transform={`translate(${trail * 90} 0)`} opacity="0.55">
                <use href={`#${id}-runner`} fill={fill} filter={`url(#${id}-mid)`} transform={placement} />
              </g>
              <use
                href={`#${id}-runner`}
                fill={fill}
                filter={`url(#${id}-core)`}
                opacity="0.65"
                transform={placement}
              />
            </g>
          );
        })}
        <rect width="1200" height="800" filter={`url(#${id}-paper)`} />
      </svg>
    </div>
  );
}
