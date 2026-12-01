"use client";

import { RunnerMotion } from "@/components/art/RunnerMotion";
import { StickyCaseStack } from "@/components/home/StickyCaseStack";
import { HeroTracksLazy } from "@/components/home/HeroTracksLazy";
import { SiteCopy } from "@/components/home/SiteCopy";
import type { CaseStudy } from "@/content/case-studies/_schema";

type HomePageContentProps = {
  featured: CaseStudy[];
};

export function HomePageContent({ featured }: HomePageContentProps) {
  return (
    <SiteCopy>
      {(site) => (
        <>
          <HeroTracksLazy intro={site.hero.intro} />

          <div id="work" className="relative scroll-mt-16">
            <div className="pointer-events-none absolute -top-6 right-[var(--page-gutter)] z-0 h-24 w-36" aria-hidden>
              <RunnerMotion variant="accent" opacity={0.75} />
            </div>
            <StickyCaseStack studies={featured} title="Case Studies" />
          </div>
        </>
      )}
    </SiteCopy>
  );
}
