"use client";

import { useEffect, useRef } from "react";

type Props = { slug: string; variant: "clip" | "tour"; label: string };

/** Vídeo mudo em repetição: só toca quando está visível e se a pessoa não pediu menos movimento. */
export function DemoVideo({ slug, variant, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.5 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const card = variant === "clip";
  return <video ref={ref} className={card ? "demo-video demo-video--card" : "demo-video"} src={`/demos/${slug}/${variant}.mp4`} poster={`/demos/${slug}/poster.webp`} muted loop playsInline preload="none" controls={!card} aria-label={label} aria-hidden={card || undefined} />;
}
