"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/** Word-by-word rise for headings; each word is clipped inside its own line box. */
export default function SplitHeading({ text, className = "", as: Tag = "h1", delay = 0.2 }: { text: string; className?: string; as?: "h1" | "h2"; delay?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(ref.current!.querySelectorAll("[data-w]"), { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.06, delay });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span data-w className="inline-block">{w}{i < text.split(" ").length - 1 ? " " : ""}</span>
        </span>
      ))}
    </Tag>
  );
}
