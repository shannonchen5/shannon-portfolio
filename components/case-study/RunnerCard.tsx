import Link from "next/link";
import { RunnerMotion } from "@/components/art/RunnerMotion";
import { highlightMetrics } from "@/components/ui/highlight";

type RunnerCardProps = {
  subtitle: string;
  title: string;
  ctaLabel: string;
  href: string;
};

export function RunnerCard({ subtitle, title, ctaLabel, href }: RunnerCardProps) {
  return (
    <Link href={href} className="runner-card">
      <svg className="runner-card-grain" aria-hidden="true">
        <rect width="100%" height="100%" filter="url(#paper-grain)" />
      </svg>
      <div className="runner-card-art">
        <RunnerMotion variant="card" />
      </div>
      <div className="runner-card-copy">
        <div className="runner-card-heading">
          <p className="font-accent">{subtitle}</p>
          <h2 className="runner-card-title">{highlightMetrics(title)}</h2>
        </div>
        <span className="runner-card-cta">
          {ctaLabel}
          <span className="runner-card-line" aria-hidden="true">
            <span className="runner-card-arrow" />
          </span>
        </span>
      </div>
    </Link>
  );
}
