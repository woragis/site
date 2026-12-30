"use client";

import { useEffect, useRef } from "react";

type Props = { title: string; video?: string; banner?: string; logo?: string };

const monogram = (title: string) => title.split(/\s+/).filter((word) => /^[\p{L}\p{N}]/u.test(word)).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
const hue = (title: string) => [...title].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 360, 7);

/** Banner com logo. A prévia toca com o mouse em cima; em telas de toque, quando o cartão está na tela. */
export function ProjectCover({ title, video, banner, logo }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = media.current;
    const card = box.current?.closest("a");
    if (!player || !card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const play = () => void player.play().catch(() => {});
    const stop = () => { player.pause(); player.load(); };

    if (window.matchMedia("(hover: hover)").matches) {
      card.addEventListener("mouseenter", play);
      card.addEventListener("mouseleave", stop);
      card.addEventListener("focus", play);
      card.addEventListener("blur", stop);
      return () => {
        card.removeEventListener("mouseenter", play);
        card.removeEventListener("mouseleave", stop);
        card.removeEventListener("focus", play);
        card.removeEventListener("blur", stop);
      };
    }
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : player.pause()), { threshold: 0.8 });
    observer.observe(player);
    return () => observer.disconnect();
  }, []);

  return <div ref={box} className="project-cover" style={{ "--cover-hue": hue(title) } as React.CSSProperties}>
    {video ? <video ref={media} className="project-cover__media" src={video} poster={banner} muted loop playsInline preload="none" />
      // eslint-disable-next-line @next/next/no-img-element
      : banner ? <img className="project-cover__media" src={banner} alt="" loading="lazy" />
        : <span className="project-cover__title">{title}</span>}
    <span className="project-cover__logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {logo ? <img src={logo} alt="" loading="lazy" /> : monogram(title)}
    </span>
    {video && <span className="project-cover__badge">▶ em uso</span>}
  </div>;
}
