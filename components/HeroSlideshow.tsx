"use client";
import { useEffect, useState } from "react";
import Img from "./Img";
import type { ImageKey } from "@/lib/images";

/** Cross-fading hero photos with a slow zoom. No arrows, counters or play/pause controls. */
export default function HeroSlideshow({ slides, interval = 6500 }: { slides: { k: ImageKey; alt: string; pos?: string }[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [reached, setReached] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setI((v) => { const next = (v + 1) % slides.length; setReached((r) => Math.max(r, next)); return next; });
    }, interval);
    return () => window.clearInterval(id);
  }, [slides.length, interval]);
  return (
    <div className="absolute inset-0" aria-hidden="true">
      {slides.map((s, n) => n <= Math.max(reached, i) + 1 && (
        <div key={s.k} className="slide fill absolute inset-0" data-active={n === i}>
          <Img k={s.k} alt="" eager={n === 0} position={s.pos} sizes="(max-width: 1023px) 160svh, 100vw" />
        </div>
      ))}
    </div>
  );
}
