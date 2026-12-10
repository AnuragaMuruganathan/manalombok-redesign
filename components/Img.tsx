"use client";
/* eslint-disable @next/next/no-img-element */
import { useLayoutEffect, useRef } from "react";
import { imageData, type ImageKey } from "@/lib/images";

type Props = {
  k: ImageKey;
  alt: string;
  sizes?: string;
  eager?: boolean;
  className?: string;
  position?: string;
};

/**
 * Responsive image served from pre-built WebP variants in /public/img
 * (next.config sets images.unoptimized, so we build srcset ourselves).
 * After layout it measures its box and sets `sizes` to the width the image
 * really needs: for object-fit: cover a landscape photo in a tall box must be
 * wider than the box, otherwise the browser would pick a file that is too small.
 */
export default function Img({ k, alt, sizes = "100vw", eager = false, className = "cover", position }: Props) {
  const d = imageData(k);
  const ref = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const aspect = d.width / d.height;
    const contain = className.includes("object-contain");
    const update = () => {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const need = contain ? Math.min(r.width, r.height * aspect) : Math.max(r.width, r.height * aspect);
      el.sizes = `${Math.ceil(need)}px`;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [d.width, d.height, className]);

  return (
    <img
      ref={ref}
      src={d.src}
      srcSet={d.srcSet}
      sizes={sizes}
      width={d.width}
      height={d.height}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
