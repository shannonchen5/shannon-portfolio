import { RUNNER_SILHOUETTE } from "./runner-silhouette";

/**
 * Shared SVG filters and the runner silhouette.
 * Defined once for the page. Do not animate these filters.
 */
export function RunnerDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
    >
      <defs>
        <filter id="brush" x="-10%" y="-30%" width="120%" height="160%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".04 .12"
            numOctaves="2"
            seed="3"
            result="w"
          />
          <feDisplacementMap in="SourceGraphic" in2="w" scale="9" result="d" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.6"
            seed="5"
            result="n"
          />
          <feColorMatrix
            in="n"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 9 -3.2"
            result="g"
          />
          <feComposite in="d" in2="g" operator="in" />
        </filter>

        <filter id="paper-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".8"
            numOctaves="2"
            seed="1"
            result="n"
          />
          <feColorMatrix
            in="n"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .22 0"
          />
        </filter>

        <linearGradient id="runner-grad-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--runner-pink)" />
          <stop offset="0.3" stopColor="var(--runner-red)" />
          <stop offset="0.5" stopColor="var(--runner-orange)" />
          <stop offset="0.68" stopColor="var(--runner-violet)" />
          <stop offset="1" stopColor="var(--runner-blue)" />
        </linearGradient>
        <linearGradient id="plum-dense" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c2186e" />
          <stop offset="0.3" stopColor="#c43218" />
          <stop offset="0.5" stopColor="#c46a16" />
          <stop offset="0.68" stopColor="#7a32b0" />
          <stop offset="1" stopColor="#2a38a8" />
        </linearGradient>
        <linearGradient id="runner-grad-b" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--runner-blue)" />
          <stop offset="0.4" stopColor="var(--runner-violet-deep)" />
          <stop offset="0.7" stopColor="var(--runner-pink)" />
          <stop offset="1" stopColor="var(--runner-red)" />
        </linearGradient>

        <filter id="runner-streak" x="-80%" y="-40%" width="260%" height="180%">
          <feGaussianBlur stdDeviation="75 6" result="b" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.4"
            numOctaves="2"
            seed="4"
            result="n"
          />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 9 -3.8"
            result="g"
          />
          <feComposite in="b" in2="g" operator="in" />
        </filter>
        <filter id="runner-mid" x="-50%" y="-40%" width="200%" height="180%">
          <feGaussianBlur stdDeviation="25 4" result="b" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.5"
            numOctaves="2"
            seed="9"
            result="n"
          />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 8 -3.2"
            result="g"
          />
          <feComposite in="b" in2="g" operator="in" />
        </filter>
        <filter id="runner-core" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency=".05 .03"
            numOctaves="2"
            seed="2"
            result="w"
          />
          <feDisplacementMap in="SourceGraphic" in2="w" scale="6" result="d" />
          <feGaussianBlur in="d" stdDeviation="4 2" result="b" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="2"
            numOctaves="1"
            seed="7"
            result="n"
          />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 9 -3.4"
            result="g"
          />
          <feComposite in="b" in2="g" operator="in" />
        </filter>
        <filter id="runner-paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            seed="1"
          />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .55  0 0 0 .16 0"
          />
        </filter>

        <path id="runner-silhouette" d={RUNNER_SILHOUETTE} />
      </defs>
    </svg>
  );
}
