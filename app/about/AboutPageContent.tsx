"use client";

import Image from "next/image";
import { RunnerMotion } from "@/components/art/RunnerMotion";
import { STrackOval } from "@/components/home/STrackOval";
import { CORNER_SQUIGGLE, SQUIGGLE_LOOP } from "@/lib/track-geometry";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { HeroTitle } from "@/components/ui/HeroTitle";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

const stories = [
  {
    text: "Hello! I’m Shannon, a product designer and student at UC San Diego studying Cognitive Science with a specialization in Design and Interaction and a minor in Computer Science. I design digital and physical products that help people overcome barriers and help businesses grow, pairing every design decision with the impact it will have and the metric that proves it.",
    src: "/media/about/Headshot.jpg",
    alt: "Shannon Chen smiling in a striped shirt against a pale curtain",
    width: 3265,
    height: 4898,
    side: "right",
    angle: 2.5,
  },
  {
    text: "You’ve met little runners throughout my portfolio because running taught me to work harder than my competition, to put in extra time outside of practice, and to slowly chip away at a goal I set for myself months in advance. After completing two half-marathons and one full marathon, I know what it takes to commit to a goal for the long haul. In design, that looks like going the extra mile in research, iterating past “good enough,” and being a team player who relies on the people around me, supports them in return, and grows together with them.",
    src: "/media/about/Run.jpg",
    alt: "Shannon Chen taking a selfie while running on a path at dusk",
    width: 3024,
    height: 4032,
    side: "left",
    angle: -2.5,
  },
  {
    text: "Additionally, I’m a photographer, which has trained my eye to read different subjects in different environments and to make decisions on the spot to get the best result. That instinct carries into my design work: I observe closely, adapt quickly to the people and context in front of me, and stay decisive when a project is moving fast.",
    src: "/media/about/Photography.jpg",
    alt: "Shannon Chen smiling behind a camera",
    width: 4000,
    height: 6000,
    side: "right",
    angle: 2,
  },
] as const;

function StoryPhoto({
  story,
  className,
}: {
  story: (typeof stories)[number];
  className?: string;
}) {
  return (
    <div className={cn(className, "w-full min-w-0")}>
      <div
        className={cn(
          "mx-auto w-[min(13rem,70%)] pt-12 md:w-full",
          story.side === "right" ? "md:mr-0 md:ml-auto" : "md:ml-0 md:mr-auto",
        )}
      >
        <div
          className="relative rounded-[var(--radius-media)] shadow-[var(--shadow-warm)]"
          style={{ transform: `rotate(${story.angle}deg)` }}
        >
          <div className="media-round relative w-full">
            <Image
              src={story.src}
              alt={story.alt}
              width={story.width}
              height={story.height}
              className="h-auto w-full"
              sizes="(max-width: 768px) 70vw, 208px"
            />
          </div>
          {story.src.endsWith("Headshot.jpg") ? (
            <div
              className="absolute z-20 top-[-7.74rem] right-[-5.14rem]"
              style={{
                width: "10.5rem",
                height: "10.5rem",
                transform: "rotate(72deg)",
                transformOrigin: "32% 62%",
              }}
            >
              <STrackOval letters={false} />
            </div>
          ) : null}
          {story.src.endsWith("Run.jpg") ? (
            <div
              className="absolute z-20 top-[-7.74rem] left-[-5.14rem]"
              style={{
                width: "10.5rem",
                height: "10.5rem",
                transform: "rotate(-72deg)",
                transformOrigin: "68% 62%",
              }}
            >
              <STrackOval
                letters={false}
                track={SQUIGGLE_LOOP}
                rest={0.034}
                // Photo -2.5, wrapper -72, and the track's own -28. This stands her up.
                restPose={{ lean: 102.5 }}
              />
            </div>
          ) : null}
          {story.src.endsWith("Photography.jpg") ? (
            <div
              className="absolute z-20 top-[-5.25rem] right-[-5.25rem] h-[10.5rem] w-[10.5rem]"
              style={{ transform: "rotate(31deg)", transformOrigin: "center" }}
            >
              {/* Hole center is the box center, so the box is centered on the corner. */}
              <STrackOval
                letters={false}
                track={CORNER_SQUIGGLE}
                rest={0.659}
                // Photo +2, wrapper +31, and the track's own -28. This stands her up.
                restPose={{ lean: -5 }}
              />
            </div>
          ) : null}
        </div>
      </div>
      {story.src.endsWith("Photography.jpg") ? (
        <div className="relative mt-6 flex justify-center">
          <a
            href={site.photography.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex max-w-full items-center text-center text-sm font-semibold whitespace-nowrap text-text underline decoration-current underline-offset-4 transition-colors hover:text-plum"
          >
            <img
              src="/media/about/check%20out%20my.png?v=2"
              alt="check out my"
              width={250}
              height={134}
              className="pointer-events-none h-auto w-[min(10rem,calc(100vw-14.25rem))] max-w-none shrink translate-y-[4px] md:absolute md:top-[calc(50%-10rem*50/250-4px)] md:left-[calc(-10rem*229/250-0.85rem)] md:w-40 md:shrink-0"
            />
            {site.photography.label}
          </a>
        </div>
      ) : null}
    </div>
  );
}

export function AboutPageContent() {
  return (
    <>
      <HeroTitle>About Me</HeroTitle>

      <div className="relative pb-16 pt-14 sm:pb-24">
        <div className="pointer-events-none absolute right-[var(--page-gutter)] top-0 h-32 w-[clamp(7rem,16vw,12rem)]">
          <RunnerMotion variant="accent" />
        </div>
        <div className="mx-auto w-full max-w-[var(--page-max)] px-[var(--page-gutter)]">
          <FadeIn className="mx-auto w-full max-w-4xl text-left">
            <div className="flex flex-col gap-16 sm:gap-20">
              {stories.map((story) => (
                <article
                  key={story.src}
                  className={cn(
                    "grid min-w-0 items-center max-md:gap-16 sm:max-md:gap-20 md:gap-x-8",
                    story.side === "right"
                      ? "md:grid-cols-[minmax(0,1fr)_13rem]"
                      : "md:grid-cols-[13rem_minmax(0,1fr)]",
                  )}
                >
                  <StoryPhoto
                    story={story}
                    className={
                      story.side === "right" ? "order-1 md:order-2" : undefined
                    }
                  />
                  <p
                    className={cn(
                      "min-w-0 text-left text-body text-text-muted",
                      story.side === "right" && "order-2 md:order-1",
                    )}
                  >
                    {story.text}
                  </p>
                </article>
              ))}
            </div>

            <div className="btn-row mt-14">
              <Button href="/contact" icon="arrow">
                Contact Me
              </Button>
              <Button href="/work" variant="secondary">
                View Case Studies
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>
    </>
  );
}
