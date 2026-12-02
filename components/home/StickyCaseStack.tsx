"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { CaseStudy } from "@/content/case-studies/_schema";
import { PreviewMedia } from "@/components/case-study/PreviewMedia";
import { Button } from "@/components/ui/Button";
import { highlightMetrics } from "@/components/ui/highlight";
import { cn } from "@/lib/cn";

type StickyCaseStackProps = {
  studies: CaseStudy[];
  /** Sticky section label. Omit it when the page hero already names the section. */
  title?: string;
};

function CaseStudiesHeading({ title }: { title: string }) {
  return (
    <div className="mx-auto w-full max-w-[var(--page-max)] px-[var(--page-gutter)]">
      <h2 className="text-h2 text-plum underline decoration-1 underline-offset-[0.16em]">
        {title}
      </h2>
    </div>
  );
}

export function StickyCaseStack({ studies, title }: StickyCaseStackProps) {
  const reduced = useReducedMotion();
  const lastCardRef = useRef<HTMLElement>(null);
  const [lastCardHeight, setLastCardHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const card = lastCardRef.current;
    if (!card || reduced) return;

    const measure = () => setLastCardHeight(card.getBoundingClientRect().height);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(card);
    return () => observer.disconnect();
  }, [reduced, studies]);

  if (studies.length === 0) return null;

  return (
    <div className="relative">
      {title ? (
        reduced ? (
          <div className="flex h-16 items-center bg-bg">
            <CaseStudiesHeading title={title} />
          </div>
        ) : (
          <>
            {/* Ends with the last study, so the title holds while that study is seated, then leaves with it. */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-40"
              style={{ bottom: lastCardHeight ?? "100svh" }}
            >
              <div className="pointer-events-auto sticky top-16 flex h-16 items-center bg-bg">
                <CaseStudiesHeading title={title} />
              </div>
            </div>
            <div className="h-16" aria-hidden />
          </>
        )
      ) : null}
      <section aria-label="Featured case studies" className="relative">
      {studies.map((study, index) => {
        const isLast = index === studies.length - 1;
        return (
          <article
            key={study.slug}
            ref={isLast ? lastCardRef : undefined}
            data-brand={study.brand}
            className={cn(
              "flex items-start bg-bg",
              reduced
                ? "relative top-auto"
                : "relative md:sticky md:min-h-[100svh]",
              !reduced && (title ? "md:top-32" : "md:top-16"),
            )}
            style={
              reduced
                ? undefined
                : {
                    zIndex: index + 1,
                  }
            }
          >
            <div className="mx-auto grid w-full max-w-[var(--page-max)] items-center gap-10 px-[var(--page-gutter)] py-10 md:grid-cols-2 md:gap-14 md:py-14">
              {/* On a narrow screen: title, mockup, then the button. Wide screens keep the text column together. */}
              <div className="contents max-w-xl md:block md:min-w-0">
                <div className="order-1 min-w-0">
                  <h2 className="text-h1">
                    <Link
                      href={`/work/${study.slug}`}
                      className="text-plum focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--runner-blue)]"
                    >
                      {highlightMetrics(study.title)}
                    </Link>
                  </h2>
                  <p className="mt-5 text-body text-text-muted">{study.summary}</p>
                </div>
                <div className="order-3 md:mt-8">
                  <Button href={`/work/${study.slug}`} variant="secondary" icon="arrow">
                    Read case study
                  </Button>
                </div>
              </div>

              {/* Image on right, between the title and the button when stacked. */}
              <div className="relative order-2 min-w-0 max-w-full md:order-none">
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[min(70%,28rem)] w-[min(90%,28rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[color-mix(in_srgb,var(--accent)_24%,var(--bg))] opacity-85 blur-0"
                  style={{ filter: "blur(2px)" }}
                />
                <Link
                  href={`/work/${study.slug}`}
                  className="relative block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--runner-blue)]"
                  tabIndex={-1}
                  aria-hidden
                >
                  <PreviewMedia
                    study={study}
                    aspectRatio="4 / 3"
                    className="relative shadow-[var(--shadow-warm)]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
      {/* Keeps the last study seated under the header, then the whole stack can leave. */}
      {reduced ? null : <div aria-hidden className="hidden h-[36vh] md:block" />}
    </section>
    </div>
  );
}
