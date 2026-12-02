"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type RunnerVariant = "hero" | "footer" | "accent" | "card";

type RunnerMotionProps = {
  variant?: RunnerVariant;
  /** Multiplies each runner’s base scale. Ignored by the card variant. */
  scale?: number;
  /** Extra rotation, in degrees, added to each runner. Ignored by the card variant. */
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
  Exclude<RunnerVariant, "card">,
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
      { x: 900, y: 300, rot: -6, scale: 0.5, opacity: 0.42, grad: "b" },
      { x: 160, y: 420, rot: 5, scale: 0.55, opacity: 0.38, grad: "b" },
      { x: 500, y: 340, rot: 0, scale: 0.72, opacity: 1, grad: "a" },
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
 * True while the pointer is inside the runner image, from any side.
 * The artwork itself does not take hits, so text on top of it still works.
 */
function useRunnerImageHover() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reduce.matches || !fine.matches) return;

    const place = (x: number, y: number) => {
      const box = el.getBoundingClientRect();
      const on = x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
      el.classList.toggle("is-hover", on);
    };
    const onMove = (event: PointerEvent) => place(event.clientX, event.clientY);
    const onLeaveWindow = (event: PointerEvent) => {
      if (event.relatedTarget == null) el.classList.remove("is-hover");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerout", onLeaveWindow);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onLeaveWindow);
      el.classList.remove("is-hover");
    };
  }, []);

  return ref;
}

/**
 * Grainy watercolor runners. Filters live once in RunnerDefs and are not animated.
 * Rest position is CSS, so hover can move the layers.
 * Mobile and reduced-motion use the pre-rendered still, except the card.
 */
export function RunnerMotion({
  variant = "footer",
  scale = 1,
  rotate = 0,
  opacity = 1,
  flip = false,
  className,
}: RunnerMotionProps) {
  const hoverRef = useRunnerImageHover();

  if (variant === "card") {
    return (
      <div
        ref={hoverRef}
        className={cn("runner-motion runner-motion-card", className)}
        style={{ opacity }}
        aria-hidden
      >
        <svg
          className="runner-motion-live"
          viewBox="0 0 736 736"
          preserveAspectRatio="xMidYMid meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="runner-layer runner-layer-streak">
            <use
              href="#runner-silhouette"
              fill="url(#runner-grad-a)"
              filter="url(#runner-streak)"
            />
          </g>
          <g className="runner-layer runner-layer-mid">
            <use
              href="#runner-silhouette"
              fill="url(#runner-grad-a)"
              filter="url(#runner-mid)"
            />
          </g>
          <g className="runner-layer runner-layer-core">
            <use
              href="#runner-silhouette"
              fill="url(#runner-grad-a)"
              filter="url(#runner-core)"
            />
          </g>
        </svg>
      </div>
    );
  }

  const layout = layouts[variant];

  return (
    <div
      ref={hoverRef}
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
        {layout.runners.map((runner) => {
          const placement = `translate(${runner.x} ${runner.y}) rotate(${runner.rot + rotate}) scale(${runner.scale * scale}) translate(-367 -367)${flip ? " scale(-1 1) translate(-736 0)" : ""}`;
          const fill = `url(#runner-grad-${runner.grad})`;
          return (
            <g key={`${runner.x}-${runner.y}`} opacity={runner.opacity}>
              <g className="runner-layer runner-layer-streak">
                <use
                  href="#runner-silhouette"
                  fill={fill}
                  filter="url(#runner-streak)"
                  transform={placement}
                />
              </g>
              <g className="runner-layer runner-layer-mid">
                <use
                  href="#runner-silhouette"
                  fill={fill}
                  filter="url(#runner-mid)"
                  transform={placement}
                />
              </g>
              <g className="runner-layer runner-layer-core">
                <use
                  href="#runner-silhouette"
                  fill={fill}
                  filter="url(#runner-core)"
                  transform={placement}
                />
              </g>
            </g>
          );
        })}
        {variant !== "hero" && (
          <rect width="1200" height="800" filter="url(#runner-paper)" />
        )}
      </svg>
    </div>
  );
}
