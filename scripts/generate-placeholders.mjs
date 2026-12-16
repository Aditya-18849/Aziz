// Generates art-directed, clearly labelled placeholder frames for every photo slot.
// They are NOT photographs — replace each with the client's real image (see README).
// Run: node scripts/generate-placeholders.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images", "placeholder");
mkdirSync(out, { recursive: true });

/** [file, width, height, label, light-x %, light-y %] */
const slots = [
  ["hero", 2400, 1600, "HERO PORTRAIT", 62, 30],
  ["hero-mobile", 1200, 2000, "HERO PORTRAIT — MOBILE", 55, 28],
  ["about-portrait", 1600, 2000, "ABOUT — PORTRAIT", 40, 22],
  ["about-detail", 1200, 1500, "ABOUT — DETAIL", 70, 35],
  ["service-personal-training", 1200, 1500, "SERVICE — PERSONAL TRAINING", 30, 25],
  ["service-online-coaching", 1200, 1500, "SERVICE — ONLINE COACHING", 70, 20],
  ["service-bodybuilding", 1200, 1500, "SERVICE — BODYBUILDING", 50, 15],
  ["service-physique", 1200, 1500, "SERVICE — PHYSIQUE DEVELOPMENT", 25, 40],
  ["journey-01", 1600, 1100, "JOURNEY — CHAPTER 01", 30, 30],
  ["journey-02", 1600, 2000, "JOURNEY — CHAPTER 02", 65, 25],
  ["journey-03", 1600, 1100, "JOURNEY — CHAPTER 03", 45, 20],
  ["journey-04", 1600, 2000, "JOURNEY — CHAPTER 04 / STAGE", 50, 12],
  ["journey-05", 1600, 1100, "JOURNEY — CHAPTER 05", 72, 35],
  ["journey-competition", 1600, 1100, "COMPETITION — UNPUBLISHED", 50, 15],
  ["gallery-01", 1200, 1600, "GALLERY — FITNESS", 35, 25],
  ["gallery-02", 1600, 1100, "GALLERY — LIFESTYLE", 65, 30],
  ["gallery-03", 1200, 1500, "GALLERY — MODELLING", 50, 20],
  ["gallery-04", 1200, 1200, "GALLERY — TRAINING", 30, 35],
  ["gallery-05", 1200, 1700, "GALLERY — BODYBUILDING", 60, 15],
  ["gallery-06", 1600, 1100, "GALLERY — MODELLING", 40, 30],
  ["gallery-07", 1200, 1500, "GALLERY — TRAINING", 70, 25],
  ["gallery-08", 1200, 1600, "GALLERY — LIFESTYLE", 45, 20],
  ["gallery-09", 1600, 1100, "GALLERY — BODYBUILDING", 55, 30],
  ["reel-01", 1080, 1920, "REEL 01", 40, 25],
  ["reel-02", 1080, 1920, "REEL 02", 65, 20],
  ["reel-03", 1080, 1920, "REEL 03", 30, 30],
  ["reel-04", 1080, 1920, "REEL 04", 55, 18],
];

const svg = ([file, w, h, label, lx, ly]) => {
  const m = Math.round(Math.min(w, h) * 0.045); // margin
  const fs = Math.round(Math.min(w, h) * 0.018); // label size
  const c = Math.round(Math.min(w, h) * 0.04); // crop mark length
  const mono = "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#121214"/><stop offset="1" stop-color="#060607"/>
    </linearGradient>
    <radialGradient id="key" cx="${lx}%" cy="${ly}%" r="65%">
      <stop offset="0" stop-color="#55555c" stop-opacity="0.55"/>
      <stop offset="0.35" stop-color="#2a2a2f" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/>
      <stop offset="0.5" stop-color="#fff" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.07 0"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect width="100%" height="100%" fill="url(#key)"/>
  <rect x="${w * (lx / 100) - w * 0.12}" y="-10%" width="${w * 0.08}" height="130%" fill="url(#rim)" transform="rotate(14 ${w / 2} ${h / 2})"/>
  <rect width="100%" height="100%" filter="url(#n)"/>
  <g stroke="#8a8a90" stroke-opacity="0.45" stroke-width="${Math.max(1, Math.round(fs / 10))}" fill="none">
    <path d="M${m} ${m + c}V${m}H${m + c}"/><path d="M${w - m - c} ${m}H${w - m}V${m + c}"/>
    <path d="M${m} ${h - m - c}V${h - m}H${m + c}"/><path d="M${w - m - c} ${h - m}H${w - m}V${h - m - c}"/>
    <path d="M${w / 2 - c / 2} ${h / 2}H${w / 2 + c / 2}M${w / 2} ${h / 2 - c / 2}V${h / 2 + c / 2}"/>
  </g>
  <g font-family="${mono}" fill="#9a9aa0" font-size="${fs}" letter-spacing="${fs * 0.18}">
    <text x="${m + c * 0.4}" y="${m + c + fs * 1.6}">CLIENT PHOTOGRAPH</text>
    <text x="${m + c * 0.4}" y="${h - m - c - fs * 2}" fill="#d8d8d4">${label}</text>
    <text x="${m + c * 0.4}" y="${h - m - c - fs * 0.4}" fill="#6c6c72">${w} × ${h} · replace in src/content/site.ts</text>
  </g>
</svg>
`;
};

for (const s of slots) writeFileSync(join(out, `${s[0]}.svg`), svg(s));
console.log(`Generated ${slots.length} placeholders in ${out}`);
