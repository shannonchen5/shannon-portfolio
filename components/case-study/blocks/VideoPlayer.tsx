"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type VideoPlayerProps = {
  mp4: string;
  webm?: string;
  poster: string;
  alt: string;
  aspectRatio?: string;
  fit?: "cover" | "contain";
  objectPosition?: string;
  className?: string;
};

export function VideoPlayer({
  mp4,
  webm,
  poster,
  alt,
  aspectRatio = "16 / 9",
  fit = "cover",
  objectPosition,
  className,
}: VideoPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || !inView) {
      el.pause();
      return;
    }
    void el.play().catch(() => undefined);
  }, [inView]);

  const reveal = (el: HTMLVideoElement) => {
    if (typeof el.requestVideoFrameCallback === "function") {
      el.requestVideoFrameCallback(() => setShown(true));
      return;
    }
    setShown(true);
  };

  return (
    <div
      className={cn(
        "media-round relative w-full max-w-full border-0 bg-transparent shadow-none",
        className,
      )}
      style={{ aspectRatio }}
    >
      {poster ? (
        <img
          src={poster}
          alt=""
          className={cn(
            "pointer-events-none absolute inset-0 h-full w-full",
            fit === "cover" ? "object-cover object-top" : "object-contain",
            shown ? "opacity-0" : "opacity-100",
          )}
          style={objectPosition ? { objectPosition } : undefined}
        />
      ) : null}
      <video
        ref={ref}
        className={cn(
          "absolute inset-0 h-full w-full border-0 bg-transparent object-center outline-none",
          fit === "cover" ? "object-cover object-top" : "object-contain",
          shown ? "opacity-100" : "opacity-0",
        )}
        style={{
          ...(objectPosition ? { objectPosition } : {}),
          // Clip the playing frame to the poster’s alpha. The poster PNG is
          // transparent only outside the laptop, so the screen itself is unchanged.
          WebkitMaskImage: poster ? `url("${poster}")` : undefined,
          maskImage: poster ? `url("${poster}")` : undefined,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskSize: "cover",
          maskSize: "cover",
          WebkitMaskPosition: objectPosition ?? "center top",
          maskPosition: objectPosition ?? "center top",
          maskMode: "alpha",
        }}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        aria-label={alt}
        onPlaying={(event) => reveal(event.currentTarget)}
      >
        {webm ? <source src={webm} type="video/webm" /> : null}
        <source src={mp4} type="video/mp4" />
      </video>
    </div>
  );
}
