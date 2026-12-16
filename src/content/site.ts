/**
 * ============================================================================
 *  CENTRAL CONTENT CONFIGURATION — THE BLACK HORSE
 * ============================================================================
 *  Links, images, gallery, journey entries and social settings live here.
 *  All visible TEXT (English + Arabic) lives in src/i18n/locales/en.ts / ar.ts,
 *  keyed by the ids used below.
 *
 *  To replace a photograph:
 *    1. Put the file in /public/images/ (e.g. /public/images/hero.jpg)
 *    2. Change the matching `src` below (and width/height to the real size).
 *  Every image still pointing at /images/placeholder/... is a placeholder.
 * ============================================================================
 */

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  /** CSS object-position, e.g. "50% 20%" to keep a face in frame */
  position?: string;
};

const ph = (name: string, width: number, height: number, position?: string): SiteImage => ({
  src: `/images/placeholder/${name}.svg`,
  width,
  height,
  position,
});

/**
 * Client photos (public/images/client/). Cropped from phone screenshots of his
 * Instagram story highlights, so they are small (~500–620 px wide): fine for
 * mid-size frames, too small for the full-screen hero. Swap in originals when available.
 */
const client = {
  gymPhysique: { src: "/images/client/gym-physique.jpg", width: 619, height: 828, position: "50% 22%" },
  stageBackPose: { src: "/images/client/stage-back-pose.jpg", width: 497, height: 475, position: "55% 35%" },
  stagePodium: { src: "/images/client/stage-podium.jpg", width: 619, height: 348, position: "78% 40%" },
  stageSideChest1: { src: "/images/client/stage-side-chest-1.jpg", width: 722, height: 895, position: "50% 30%" },
  stageSideChest2: { src: "/images/client/stage-side-chest-2.jpg", width: 420, height: 890, position: "50% 28%" },
} satisfies Record<string, SiteImage>;

export const site = {
  name: "Aziz Mezdag",
  brand: "The Black Horse",

  /**
   * Production domain — leave empty until the client confirms it.
   * Set NEXT_PUBLIC_SITE_URL (e.g. https://example.com) to enable canonical
   * URLs, absolute Open Graph URLs and hreflang alternates.
   */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "",

  social: {
    instagram: { url: "https://www.instagram.com/coach_aziz_fit/", handle: "@coach_aziz_fit" },
    youtube: { url: "https://www.youtube.com/@AzizMezdag", handle: "@AzizMezdag" },
  },

  /**
   * Direct contact details — NOT provided yet. Leave empty and they stay hidden.
   * Add them only once the client supplies them.
   */
  contact: {
    email: "",
    whatsapp: "", // international format, digits only, e.g. "9715xxxxxxxx"
  },

  /**
   * Instagram figures are a historical snapshot (301K followers, 1,706 posts).
   * Hidden by default so the site never shows stale or unverified numbers.
   */
  stats: {
    show: false,
    instagramFollowers: "301K",
    instagramPosts: "1,706",
  },

  images: {
    /**
     * Hero 3D card stack — first card is in front on load. Portrait photos work best
     * (cards are 4:5). Add or reorder freely; 3–5 cards looks best.
     */
    heroStack: [client.stageSideChest1, client.stageSideChest2, client.gymPhysique, client.stageBackPose],
    aboutPortrait: client.gymPhysique,
    aboutDetail: ph("about-detail", 1200, 1500),
  },
} as const;

/* ---------------------------------------------------------------------------
 * COACHING SERVICES — text in locales under coaching.services[id]
 * ------------------------------------------------------------------------- */
export const services = [
  { id: "personalTraining", image: ph("service-personal-training", 1200, 1500) },
  { id: "onlineCoaching", image: ph("service-online-coaching", 1200, 1500) },
  { id: "bodybuilding", image: ph("service-bodybuilding", 1200, 1500) },
  { id: "physique", image: ph("service-physique", 1200, 1500) },
] as const;

export type ServiceId = (typeof services)[number]["id"];

/* ---------------------------------------------------------------------------
 * JOURNEY — text in locales under journey.entries[id]
 *  `published: false` entries are never rendered.
 *  `year` is optional — add only confirmed dates.
 * ------------------------------------------------------------------------- */
export type JourneyEntry = {
  id: "foundation" | "development" | "lifestyle" | "stage" | "brand" | "ifbbGulfClassic2019";
  image: SiteImage;
  year?: string;
  published: boolean;
};

export const journey: JourneyEntry[] = [
  { id: "foundation", image: ph("journey-01", 1600, 1100), published: true },
  { id: "development", image: client.stageBackPose, published: true },
  { id: "lifestyle", image: ph("journey-03", 1600, 1100), published: true },
  { id: "stage", image: client.stagePodium, published: true },
  { id: "brand", image: ph("journey-05", 1600, 1100), published: true },
  {
    /**
     * IFBB Gulf Classic 2019 — Men's Classic Physique Over 180 cm — 4th place.
     * DO NOT set `published: true` until the client confirms that this official
     * athlete record belongs to him.
     */
    id: "ifbbGulfClassic2019",
    image: ph("journey-competition", 1600, 1100),
    year: "2019",
    published: false,
  },
];

/* ---------------------------------------------------------------------------
 * MEDIA GALLERY — captions in locales under media.items[id]
 *  layout controls the editorial grid span: "tall" | "wide" | "square"
 * ------------------------------------------------------------------------- */
export type GalleryCategory = "fitness" | "bodybuilding" | "lifestyle" | "modelling" | "training";

export type GalleryItem = {
  id: "g01" | "g02" | "g03" | "g04" | "g05" | "g06" | "g07" | "g08" | "g09";
  image: SiteImage;
  category: GalleryCategory;
  layout: "tall" | "wide" | "square";
};

export const gallery: GalleryItem[] = [
  { id: "g01", image: client.gymPhysique, category: "fitness", layout: "tall" },
  // YouTube channel banner (2560×1440) — client photo
  {
    id: "g02",
    image: { src: "/images/client/yt-banner.jpg", width: 2560, height: 1440, position: "68% 62%" },
    category: "lifestyle",
    layout: "wide",
  },
  { id: "g03", image: ph("gallery-03", 1200, 1500), category: "modelling", layout: "tall" },
  { id: "g04", image: ph("gallery-04", 1200, 1200), category: "training", layout: "square" },
  { id: "g05", image: client.stageBackPose, category: "bodybuilding", layout: "tall" },
  { id: "g06", image: ph("gallery-06", 1600, 1100), category: "modelling", layout: "wide" },
  { id: "g07", image: ph("gallery-07", 1200, 1500), category: "training", layout: "square" },
  { id: "g08", image: ph("gallery-08", 1200, 1600), category: "lifestyle", layout: "tall" },
  { id: "g09", image: client.stagePodium, category: "bodybuilding", layout: "wide" },
];

/* ---------------------------------------------------------------------------
 * SELECTED REELS — managed manually (ready to be fed by the Instagram API later)
 *  Set `href` to the real Reel URL. Without it, the tile opens the profile.
 * ------------------------------------------------------------------------- */
export type Reel = { id: "r01" | "r02" | "r03" | "r04"; image: SiteImage; href?: string };

/** Real reel covers (360×640, from the public Instagram page; Instagram bakes in the
 *  centre play button). Replace with clean exports from the client when available. */
const ig = (id: string): SiteImage => ({ src: `/images/client/ig-${id}.jpg`, width: 360, height: 640 });
const reelUrl = (id: string) => `https://www.instagram.com/coach_aziz_fit/reel/${id}/`;

export const reels: Reel[] = [
  { id: "r01", image: ig("DYQDN9juMO2"), href: reelUrl("DYQDN9juMO2") },
  { id: "r02", image: ig("DH9Fc5OtUh-"), href: reelUrl("DH9Fc5OtUh-") },
  { id: "r03", image: ig("DBrSxpytB-3"), href: reelUrl("DBrSxpytB-3") },
  { id: "r04", image: ig("DXuaTimCJP9"), href: reelUrl("DXuaTimCJP9") },
];

/* Section anchors used by the navigation (order = nav order) */
export const sections = ["home", "about", "coaching", "journey", "media", "contact"] as const;
export type SectionId = (typeof sections)[number];
