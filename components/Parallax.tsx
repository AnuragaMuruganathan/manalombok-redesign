"use client";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Slow image drift inside its own clipped frame (never moves outside the section). */
export default function Parallax({ children, className = "", amount = 8 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        const inner = ref.current?.firstElementChild as HTMLElement | null;
        if (!inner) return;
        gsap.fromTo(
          inner,
          { yPercent: -amount / 2, scale: 1 + amount / 100 },
          { yPercent: amount / 2, scale: 1 + amount / 100, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <div ref={ref} className={`fill ${className}`}>
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}
