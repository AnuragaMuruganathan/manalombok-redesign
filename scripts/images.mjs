// Builds optimised WebP variants from the downloaded originals (kept outside the repo).
// Usage: node scripts/images.mjs <raw-dir>
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const RAW = process.argv[2];
const OUT = 'public/img';
const WIDTHS = [480, 960, 1600, 2400];
const Q = 72;

const pick = {
  // large / heroes
  'shala-class': '2024_09_Mana-Lombok-Home3.webp',
  'shala-wide': '2024_10_IMG_9989-scaled.jpg',
  'aerial-pool': '2024_10_homepage-banner.png',
  'garden-path': '2024_10_mana-banner-accom.png',
  'class-flow': '2026_07_LottaAndTheWaves-27.jpg',
  'class-teacher': '2026_07_LottaAndTheWaves-47.jpg',
  'ytt-circle': '2024_10_SND05467-scaled.jpg',
  'renewal-steph': '2026_07_181-PatNashMedia_ManaEcoRetreat_StephYoga-scaled.jpg',
  'renewal-garden': '2026_07_167-PatNashMedia_ManaEcoRetreat_StephYoga.jpg',
  'renewal-reach': '2026_07_93-PatNashMedia_ManaEcoRetreat_StephYoga.jpg',
  'journalling': '2026_07_JOURNALLING.jpg',
  'breath-hands': '2026_07_IMG_9522.jpg',
  'yin-hero': '2024_12_EXPAND-2.jpg',
  'about-aerial': '2024_10_manayoga_about_top.webp',
  'spa-banner': '2024_10_mana_retreat_background_spa.webp',
  'spa-hands': '2024_09_Mana-Lombok-Spa-1.webp',
  'resto-bowl': '2024_10_resto-banner-e1730167907542.png',
  'cinema-aerial': '2024_10_mana_retreat.webp',
  'cinema-1': '2024_10_Mana-Lombok-Cinema-1.webp',
  'cinema-2': '2024_10_Mana-Lombok-Cinema-2.webp',
  'cinema-3': '2024_10_Mana-Lombok-Cinema-3.webp',
  'mini-circle': '2025_02_11.png',
  'ytt-group': '2025_02_10-e1740017910969.png',
  'inhale-exhale': '2025_02_2-e1740017941323.png',
  'yin-class': '2025_04_WhatsApp-Image-2025-04-18-at-10.48.11-1-e1761983864455.jpeg',
  'yin-savasana': '2025_04_WhatsApp-Image-2025-04-18-at-10.48.07-e1746082133528.jpeg',
  'yin-group': '2025_04_WhatsApp-Image-2025-04-18-at-10.48.11-e1746081822962.jpeg',
  'yin-bolster': '2025_10_DSC02709-scaled-e1761984326391.jpg',
  'breath-lying': '2025_10_DSC08086-scaled-e1761984384457.jpg',
  'ytt-pair': '2025_02_14-e1765857788463.png',
  'mandala': '2025_02_12-e1749517321975.png',
  'pilates': '2025_03_SND07348-scaled-e1746081144611.jpg',
  'beach-bw': '2025_03_IMG_6569-scaled-e1765881842522.jpg',
  'aerial-path': '2025_03_Mana_Yoga-16-e1746081057192.png',
  'sound-bowls': '2026_01_Untitled-design-7.png',
  'mat-stretch': '2026_01_Untitled-design-8.png',
  'yoga-17': '2024_09_Mana-Lombok-Yoga-and-Retreats-17.webp',
  'yoga-16': '2024_09_Mana-Lombok-Yoga-and-Retreats-16.webp',
  'yoga-18': '2024_09_Mana-Lombok-Yoga-and-Retreats-18.webp',
  'yoga-20': '2024_09_Mana-Lombok-Yoga-and-Retreats-20.webp',
  'yoga-21': '2024_09_Mana-Lombok-Yoga-and-Retreats-21.webp',
  'yoga-22': '2024_09_Mana-Lombok-Yoga-and-Retreats-22.webp',
  'yoga-23': '2024_09_Mana-Lombok-Yoga-and-Retreats-23.webp',
  'yoga-24': '2024_09_Mana-Lombok-Yoga-and-Retreats-24.webp',
  'yoga-25': '2024_09_Mana-Lombok-Yoga-and-Retreats-25.webp',
  'yoga-5': '2024_09_Mana-Lombok-Yoga-and-Retreats-5.webp',
  'yoga-8': '2024_09_Mana-Lombok-Yoga-and-Retreats-8.webp',
  'yoga-1': '2024_09_Mana-Lombok-Yoga-and-Retreats-1.webp',
  'yoga-2': '2024_09_Mana-Lombok-Yoga-and-Retreats-2.webp',
  'breakfast': '2024_10_1-1.png',
  'mat-detail': '2024_10_2.png',
  'circle-12': '2024_10_12.png',
  'food': '2024_09_Mana-Lombok-Food-2.webp',
  // rooms
  'cabana-ext': '2024_09_Mana-Lombok-Cabanas29.webp',
  'cabana-bed': '2024_09_Mana-Lombok-Cabanas10.webp',
  'cabana-bath': '2024_09_Mana-Lombok-Cabanas33.webp',
  'cabana-relax': '2024_09_Mana-Lombok-Cabanas24.webp',
  'cabana-wake': '2024_09_Mana-Lombok-Cabanas25.webp',
  'cabana-terrace': '2024_09_Mana-Lombok-Cabanas14.webp',
  'pool-loungers': '2024_09_Mana-Lombok-Cabanas26.webp',
  'pool-deck': '2024_09_Mana-Lombok-Cabanas27.webp',
  'pool-umbrellas': '2024_09_Mana-Lombok-Cabanas30.webp',
  'garden-huts': '2024_09_Mana-Lombok-Cabanas28.webp',
  'pool-palms': '2024_10_pool-e1761984352437.png',
  'bungalow-ext': '2024_09_Mana-Lombok-Bungalows-4.webp',
  'bungalow-path': '2024_09_Mana-Lombok-Bungalows-3.webp',
  'bungalow-room': '2024_09_Mana-Lombok-Bungalows-5.webp',
  'bungalow-bath': '2024_09_Mana-Lombok-Bungalows-7.webp',
  'garden-room-ext': '2024_09_Mana-Lombok-Garden-Rooms-7.webp',
  'garden-room-front': '2024_09_Mana-Lombok-Garden-Rooms-3.webp',
  'garden-room-pool': '2024_09_Mana-Lombok-Garden-Rooms-2.webp',
  'garden-room-bed': '2024_09_Mana-Lombok-Cabanas9.webp',
  'garden-room-sofa': '2024_09_Mana-Lombok-Garden-Rooms-1.webp',
  'dorm-1': '2024_09_Mana-Lombok-Luxurious-Community-Room-2.webp',
  'dorm-2': '2024_09_Mana-Lombok-Luxurious-Community-Room-3.webp',
  'dorm-garden': '2024_10_Mana-Lombok-Luxurious-Community-Room-6.webp',
  'dorm-bath': '2024_10_Mana-Lombok-Luxurious-Community-Room-7.webp',
  'villa-ext': '2024_09_Mana-Lombok-Villa-10.webp',
  'villa-living': '2024_09_Mana-Lombok-Villa-12.webp',
  'villa-loft': '2024_09_Mana-Lombok-Villa-11.webp',
  'villa-bed': '2024_09_Mana-Lombok-Villa-3.webp',
  'villa-kitchen': '2024_09_Mana-Lombok-Villa-7.webp',
  'villa-bath': '2024_09_Mana-Lombok-Villa-4.webp',
  // teachers
  't-anton': '2024_10_Mana-Lombok-Yoga-and-Retreats-26.webp',
  't-dea': '2024_10_Dea1-copy.webp',
  't-dea-sit': '2024_10_Dea-scaled-e1733309483963.jpg',
  't-charlotte': '2024_12_SND08967-scaled.jpg',
  't-steph': '2024_10_SND07239-scaled.jpg',
  't-steph-m': '2025_03_IMG_6262.jpg',
  't-chacha': '2026_03_WhatsApp-Image-2026-03-25-at-10.24.23-AM.jpeg',
  't-chacha-beach': '2025_04_WhatsApp-Image-2025-04-17-at-22.25.23-e1744942970913.jpeg',
  't-veronica': '2024_10_Mana-Lombok-Yoga-and-Retreats-32.webp',
  't-bryan': '2024_10_WhatsApp-Image-2024-09-23-at-11.56.53-2.jpeg',
  't-tiph': '2026_08_WLIE4980-scaled.jpg',
  't-justin': '2026_02_WhatsApp-Image-2026-01-31-at-16.46.52.jpeg',
  // documents shown as images
  'layout-map': '2024_10_Mana-layout-1-copy.webp',
  'event-flyer': '2026_10_new-special-event.jpeg',
  'movie-flyer': '2026_12_Movie-Nights-Dec-Flyer-scaled.jpg',
};

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const manifest = {};
let total = 0;
for (const [key, file] of Object.entries(pick)) {
  const src = path.join(RAW, file);
  const img = sharp(src, { failOn: 'none' }).rotate();
  const meta = await img.metadata();
  const w0 = meta.autoOrient?.width ?? meta.width;
  const h0 = meta.autoOrient?.height ?? meta.height;
  const widths = WIDTHS.filter((w) => w < w0);
  if (!widths.length || w0 - widths[widths.length - 1] > 200) widths.push(Math.min(w0, 2400));
  const uniq = [...new Set(widths.map((w) => Math.min(w, 2400)))];
  for (const w of uniq) {
    const out = `${OUT}/${key}-${w}.webp`;
    await sharp(src, { failOn: 'none' }).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: w >= 1500 ? Q - 10 : Q, effort: 5 }) /* large widths are only served to big or dense screens, where lower quality is not visible */.toFile(out);
    total += fs.statSync(out).size;
  }
  manifest[key] = { w: w0, h: h0, widths: uniq };
}
fs.mkdirSync('lib', { recursive: true });
fs.writeFileSync('lib/image-manifest.json', JSON.stringify(manifest, null, 0));
console.log(Object.keys(manifest).length, 'images,', (total / 1048576).toFixed(1), 'MB');
