import type { Metadata } from "next";
import { RunnerMotion } from "@/components/art/RunnerMotion";
import { RunnerCard } from "@/components/case-study/RunnerCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Style guide",
  description: "Type, grainy highlights, and the runner card.",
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
        <h2 className="text-h2 text-plum">Typography</h2>
        <p className="mt-3 max-w-2xl text-body text-text-muted">
          Headings, body, buttons, and links keep Plus Jakarta Sans. The italic accent is only for a short subtitle above or under a title.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <figure className="rounded-[var(--radius-media)] border border-border p-5">
            <p className="text-sm text-text-muted">Plus Jakarta Sans</p>
            <p className="mt-3 text-h2 text-text">Titles, buttons, and links</p>
            <p className="mt-3 text-body text-text">
              Body paragraphs stay in this face, in ink, at the existing size.
            </p>
          </figure>
          <figure className="rounded-[var(--radius-media)] border border-border p-5">
            <p className="text-sm text-text-muted">Accent italic</p>
            <p className="font-accent mt-3">A 10-week UX design and research project</p>
            <p className="mt-3 text-sm text-text-muted">
              Instrument Serif, italic, weight 400. Fallback Georgia, serif. Size clamp(20px, 2vw, 27px), line-height 1.2, sentence case. Never for headings, buttons, nav, or body paragraphs.
            </p>
          </figure>
        </div>
        <p className="mt-6 max-w-2xl text-body text-text">
          No all-caps labels, and no letter-spaced uppercase UI text. Labels stay in sentence case.
        </p>
      </section>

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
        <h2 className="text-h2 text-plum">Highlights</h2>
        <p className="mt-3 max-w-2xl text-body text-text-muted">
          One grainy marker. Warm by default. Use the cool variant when a second highlight sits close by. Text stays ink, on top of the swash.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <figure className="rounded-[var(--radius-media)] border border-border p-5">
            <p className="text-h3 text-text">
              Donations <span className="hl">8%</span>
            </p>
            <figcaption className="mt-3 text-sm text-text-muted">.hl warm</figcaption>
          </figure>
          <figure className="rounded-[var(--radius-media)] border border-border p-5">
            <p className="text-h3 text-text">
              Applications <span className="hl hl--cool">5%</span>
            </p>
            <figcaption className="mt-3 text-sm text-text-muted">.hl--cool</figcaption>
          </figure>
          <figure className="rounded-[var(--radius-media)] border border-border p-5">
            <p className="max-w-[14rem] text-h3 text-text">
              <span className="hl">Clearer paths across two lines of a title</span>
            </p>
            <figcaption className="mt-3 text-sm text-text-muted">
              Inline wrapper, box-decoration-break: clone
            </figcaption>
          </figure>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-media)] border border-border p-4">
            <p className="text-eyebrow text-text">Do</p>
            <p className="mt-3 text-body text-text">
              Use it for key words and metrics.
            </p>
          </div>
          <div className="rounded-[var(--radius-media)] border border-border p-4">
            <p className="text-eyebrow text-text">Don’t</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-body text-text">
              <li>Don’t use flat color blocks.</li>
              <li>Don’t use green underlines.</li>
              <li>Don’t put more than two highlights in one block.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-h2 text-plum">Grain</h2>
        <p className="mt-3 max-w-2xl text-body text-text-muted">
          Every gradient surface gets grain. Broad washes tile grain.png at about 14% opacity with mix-blend-mode multiply. The runner card overlays fractal noise (baseFrequency .8, 2 octaves, alpha about .22) with the same blend.
        </p>
        <div className="grain mt-8 h-40 rounded-[var(--radius-media)]" style={{ backgroundImage: "var(--wash)" }} />
      </section>

      <section className="mt-16">
        <h2 className="text-h2 text-plum">Buttons</h2>
        <p className="mt-3 max-w-2xl text-body text-text-muted">
          Liquid glass. Buttons inherit Plus Jakarta Sans. Do not set a font on them. Labels stay exactly as written, in sentence or title case. Never all caps, and never letter-spaced uppercase.
        </p>
        <div className="btn-stage mt-8 grid gap-8 p-8 sm:grid-cols-2">
          <figure>
            <Button>Contact Me</Button>
            <figcaption className="mt-3 text-sm text-text-muted">Primary</figcaption>
          </figure>
          <figure>
            <Button variant="secondary">View Case Studies</Button>
            <figcaption className="mt-3 text-sm text-text-muted">Secondary</figcaption>
          </figure>
          <figure>
            <Button icon="arrow">Contact Me</Button>
            <figcaption className="mt-3 text-sm text-text-muted">Primary with arrow</figcaption>
          </figure>
          <figure>
            <Button className="is-hover" icon="arrow">
              Contact Me
            </Button>
            <figcaption className="mt-3 text-sm text-text-muted">Hover, scale 1.035</figcaption>
          </figure>
          <figure>
            <Button className="is-focus" icon="arrow">
              Contact Me
            </Button>
            <figcaption className="mt-3 text-sm text-text-muted">Focus</figcaption>
          </figure>
          <figure>
            <Button className="is-pressed" icon="arrow">
              Contact Me
            </Button>
            <figcaption className="mt-3 text-sm text-text-muted">Pressed, scale .97</figcaption>
          </figure>
          <figure>
            <Button disabled icon="arrow">
              Contact Me
            </Button>
            <figcaption className="mt-3 text-sm text-text-muted">Disabled</figcaption>
          </figure>
        </div>
        <div className="mt-8 max-w-2xl text-body text-text">
          <p>Layers, back to front:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Grainy radial gradients under the pill, in different sizes. Violet, pink, blue, and orange, through the same brush as the title highlights.</li>
            <li>Clear frost. Primary is a little more opaque than secondary. Backdrop blur 22px, saturate 1.8, mushes the color underneath. The blur is not animated.</li>
            <li>Specular highlight, a white sheen along the top that slides on hover.</li>
            <li>1px light rim. A soft neutral shadow sits under the pill.</li>
          </ul>
          <p className="mt-4">
            Hover moves transform only: the button lifts 1px and scales to 1.035 with cubic-bezier(.34, 1.56, .64, 1). The highlight slides 16%. The arrow nudges 5px. Press scales to .97. Focus is a 2px ink outline, 4px outside the pill. Height is 58px, and the tap target stays at least 44px.
          </p>
          <p className="mt-4">
            One primary per view, for the main action. Every other action is secondary. Pair two buttons with an 18px gap and let them wrap. A case-study card that is already one link uses a non-interactive secondary button, and the card’s hover drives it.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-media)] border border-border p-4">
            <p className="text-eyebrow text-text">Do</p>
            <p className="mt-3 text-body text-text">
              Let the grainy color sit under the glass so the blur has something to mush.
            </p>
          </div>
          <div className="rounded-[var(--radius-media)] border border-border p-4">
            <p className="text-eyebrow text-text">Don’t</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-body text-text">
              <li>Don’t put them on a flat solid color.</li>
              <li>Don’t stack more than two buttons in a row.</li>
              <li>Don’t fill the pill with the gradient. The color stays under the glass.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-h2 text-plum">Runner motion</h2>
        <p className="mt-3 max-w-2xl text-body text-text">
          One silhouette from /images/runner-silhouette.svg, filled with the diagonal from pink #ff4f9a through red #ef4a2f, orange #f29a4a, and violet #b06ae0 to blue #4658d6. Three filtered layers, defined once and not animated:
        </p>
        <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 text-body text-text">
          <li>Streak: blur 75 6, grain baseFrequency 1.4, 2 octaves, alpha 9×noise − 3.8, opacity .4.</li>
          <li>Mid: blur 25 4, grain 1.5, alpha 8×noise − 3.2, opacity .5.</li>
          <li>Core: displacement baseFrequency .05 .03 at scale 6, blur 4 2, grain 2, alpha 9×noise − 3.4, opacity .7.</li>
        </ul>
        <p className="mt-4 max-w-2xl text-body text-text-muted">
          One main runner per view, plus soft translucent variations of the same silhouette. Small screens and reduced motion use the still, except inside a runner card.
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

      <section className="mt-16 mb-8">
        <h2 className="text-h2 text-plum">Runner card</h2>
        <p className="mt-3 max-w-2xl text-body text-text-muted">
          RunnerCard takes subtitle, title, ctaLabel, and href. The whole card is one link.
        </p>
        <ol className="mt-6 grid gap-3 text-sm text-text sm:grid-cols-2 lg:grid-cols-4">
          <li className="rounded-[var(--radius-media)] border border-border p-4">
            <span className="text-eyebrow text-text-muted">1 · Subtitle</span>
            <p className="mt-2">Accent italic, directly above the title.</p>
          </li>
          <li className="rounded-[var(--radius-media)] border border-border p-4">
            <span className="text-eyebrow text-text-muted">2 · Title</span>
            <p className="mt-2">Current heading font. Metrics use .hl, then .hl--cool.</p>
          </li>
          <li className="rounded-[var(--radius-media)] border border-border p-4">
            <span className="text-eyebrow text-text-muted">3 · CTA</span>
            <p className="mt-2">A secondary glass button with the arrow. The card is the link, so the button is a span.</p>
          </li>
          <li className="rounded-[var(--radius-media)] border border-border p-4">
            <span className="text-eyebrow text-text-muted">4 · Art</span>
            <p className="mt-2">Three layers on the right. Hover slides them forward.</p>
          </li>
        </ol>
        <div className="mt-8">
          <RunnerCard
            subtitle="A 10-week UX design and research project"
            title="Kitchens for Good: Clearer paths that raised donations 8% and applications 5%"
            ctaLabel="View case study"
            href="/work/kitchens-for-good"
          />
        </div>
        <div className="mt-8 max-w-2xl text-body text-text">
          <p>Hover and focus, from docs/runner-card-hover.md:</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Layers move transform over .9s, cubic-bezier(.2, .7, .2, 1).</li>
            <li>Rest: streak translate(-250px, 10px), mid translate(-75px, 4px), core translate(0, 0).</li>
            <li>Hover: streak translateX(-60px), mid translateX(-26px), core translateX(10px).</li>
            <li>The secondary button lifts, its highlight slides, and the arrow nudges 5px.</li>
            <li>Reduced motion removes the transitions.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
