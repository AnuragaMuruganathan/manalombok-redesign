import manifest from "./image-manifest.json";

export type ImageKey = keyof typeof manifest;
type Entry = { w: number; h: number; widths: number[] };

export function imageData(key: ImageKey) {
  const e = (manifest as Record<string, Entry>)[key];
  const widths = e.widths;
  const largest = widths[widths.length - 1];
  return {
    src: `/img/${key}-${widths.length > 1 ? widths[1] : largest}.webp`,
    srcSet: widths.map((w) => `/img/${key}-${w}.webp ${w}w`).join(", "),
    width: e.w,
    height: e.h,
  };
}
