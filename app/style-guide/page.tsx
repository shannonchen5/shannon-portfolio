import type { Metadata } from "next";
import { RunnerMotion } from "@/components/art/RunnerMotion";

export const metadata: Metadata = {
  title: "Style guide",
  description: "Runner palette, grain, and the RunnerMotion component.",
};

const tokens = [
  ["--runner-pink", "#ff4f9a"],
  ["--runner-red", "#ef4a2f"],
  ["--runner-orange", "#f29a4a"],
  ["--runner-violet", "#b06ae0"],
  ["--runner-violet-deep", "#7b6be0"],
  ["--runner-blue", "#4658d6"],
  ["--wash-top", "#eef4fc"],
  ["--wash-bottom", "#fdf1f1"],
] as const;

export default function StyleGuidePage() {
  return (
    <div className="mx-auto w-full max-w-[var(--page-max)] px-[var(--page-gutter)] py-16">
      <p className="text-eyebrow text-text-muted">Style guide</p>
      <h1 className="mt-3 text-h1 text-plum">Colorful runner</h1>
      <p className="mt-4 max-w-2xl text-body text-text-muted">
        Body text stays the existing ink. The palette is for gradients, accents, and artwork.
      </p>

      <section className="mt-16">
        <h2 className="text-h2 text-plum">Color</h2>
        <p className="mt-3 max-w-2xl text-body text-text-muted">
          Use these tokens for washes, gradient accents, and runner artwork. Do not set body copy, muted copy, or headings to these colors.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tokens.map(([name, value]) => (
            <li key={name} className="overflow-hidden rounded-[var(--radius-media)] border border-border">
              <div className="h-16" style={{ background: value }} />
              <p className="px-3 py-2 text-sm text-text">
                {name}
                <span className="mt-1 block text-text-muted">{value}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <figure>
            <div className="grain h-28 rounded-[var(--radius-media)]" style={{ backgroundImage: "var(--runner-grad-a)" }} />
            <figcaption className="mt-2 text-sm text-text-muted">
              --runner-grad-a · pink, red, orange, violet, blue · top-left to bottom-right
            </figcaption>
          </figure>
          <figure>
            <div className="grain h-28 rounded-[var(--radius-media)]" style={{ backgroundImage: "var(--runner-grad-b)" }} />
            <figcaption className="mt-2 text-sm text-text-muted">
              --runner-grad-b · blue, violet-deep, pink, red · reverse diagonal
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-h2 text-plum">Grain</h2>
        <p className="mt-3 max-w-2xl text-body text-text-muted">
          .grain tiles a noise image at about 14% opacity with mix-blend-mode multiply. Every gradient surface gets it, including page washes and the footer band.
        </p>
        <div className="grain mt-8 h-40 rounded-[var(--radius-media)]" style={{ backgroundImage: "var(--wash)" }} />
      </section>

      <section className="mt-16">
        <h2 className="text-h2 text-plum">Runner motion</h2>
        <p className="mt-3 max-w-2xl text-body text-text-muted">
          One silhouette, three filtered layers: a long streak, a shorter mid trail, and a grainy core. One or two smaller copies sit behind it on gradient B. Filters are defined once and are not animated. Small screens and reduced motion use the still image.
        </p>
        <div className="mt-8 grid gap-8">
          <figure className="grain relative h-80 overflow-hidden rounded-[var(--radius-media)]" style={{ backgroundImage: "var(--wash)" }}>
            <RunnerMotion variant="hero" />
            <figcaption className="absolute bottom-3 left-4 text-sm text-text">hero</figcaption>
          </figure>
          <figure className="runner-footer-band grain rounded-[var(--radius-media)]">
            <RunnerMotion variant="footer" />
            <figcaption className="absolute left-4 top-3 z-10 text-sm text-text">footer</figcaption>
          </figure>
          <figure className="grain relative h-40 overflow-hidden rounded-[var(--radius-media)]" style={{ backgroundImage: "var(--wash)" }}>
            <div className="absolute right-6 top-4 h-32 w-40">
              <RunnerMotion variant="accent" />
            </div>
            <figcaption className="absolute bottom-3 left-4 text-sm text-text">accent</figcaption>
          </figure>
        </div>
      </section>

      <section className="mt-16 mb-8">
        <h2 className="text-h2 text-plum">Do and don’t</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-media)] border border-border p-4">
            <p className="text-eyebrow text-text">Do</p>
            <p className="mt-3 text-body text-text">
              Keep one main runner per view, plus soft translucent variations of the same silhouette. Leave the edges grainy and light.
            </p>
          </div>
          <div className="rounded-[var(--radius-media)] border border-border p-4">
            <p className="text-eyebrow text-text">Don’t</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-body text-text">
              <li>Don’t add outlines, fingers, or crisp detail.</li>
              <li>Don’t use a solid dark fill.</li>
              <li>Don’t put more than three runners in one view.</li>
              <li>Don’t leave a gradient surface ungrained.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
