# THE BLACK HORSE — Aziz Mezdag

Premium bilingual (English / Arabic) personal-brand website for **Aziz Mezdag — The Black Horse**.
Personal Trainer · Online Coach · Bodybuilding · Model · Creator.

Built with **Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide**.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (includes type-checking)
npm start          # serve the production build
npm run typecheck  # TypeScript only
```

Requires Node 20+. Fonts load from Google Fonts at build time via `next/font` (no runtime requests).

---

## Sections (single page, anchor navigation)

| #  | Anchor      | Section |
|----|-------------|---------|
| —  | —           | **Intro**: black screen → brand reveal → curtain lifts into the hero (~2.3 s, once per browser session, skippable with a click or any key; skipped when the visitor has reduced motion turned on) |
| —  | `#home`     | **Hero**: full-bleed portrait, cinematic push-in, pointer-driven camera drift, scroll parallax, masked headline reveal, CTAs, scroll cue |
| —  | —           | **Manifesto**: POWER × DISCIPLINE × PRECISION × ELEGANCE, scroll-linked bands |
| 01 | `#about`    | **More than just physique**: asymmetric portrait stack, oversized backdrop type, identity panel |
| 02 | `#coaching` | **Your goals. Your discipline. Your next level.**: 4 services with a cursor-follow image preview (desktop) or inline images (touch); each "Enquire" link pre-selects that interest in the form |
| 03 | `#journey`  | **The journey is the legacy**: editorial timeline with a scroll-progress spine |
| 04 | `#media`    | **Beyond the gym**: filterable editorial grid + full-screen lightbox (keyboard, swipe, RTL-aware arrows) |
| 05 | —           | **The Black Horse in motion**: Instagram / YouTube panels + selected reels |
| 06 | `#contact`  | **Ready to take the next step?**: enquiry form with validation, honeypot, success and "not connected" states |
| —  | —           | **Footer**: large brand type, navigation, socials, language switch, back-to-top |

---

## Project structure

```
src/
  app/
    layout.tsx            # fonts, SEO metadata, JSON-LD, locale boot script
    page.tsx              # renders <Site />
    globals.css           # design tokens, type scale, RTL rules, grain
    opengraph-image.tsx   # generated 1200×630 social image
    icon.svg              # favicon
  content/
    site.ts               # ★ CENTRAL CONTENT: links, images, gallery, journey, reels
  i18n/
    config.ts             # locales, direction, storage key
    I18nProvider.tsx      # locale state, <html lang/dir>, persistence, switch transition
    locales/en.ts         # ★ English strings (source of truth for keys)
    locales/ar.ts         # ★ Arabic strings (type-checked against en.ts)
  lib/
    enquiry.ts            # ★ form submission integration point
  components/
    Site.tsx              # page composition
    layout/               # Navigation, LanguageSwitch, Footer
    sections/             # Intro, Hero, Manifesto, About, Coaching, Journey, Media, Lightbox, Social, Contact
    ui/                   # motion primitives (Reveal, LineReveal, ParallaxImage), Cta, SectionLabel, icons
public/images/placeholder/ # generated placeholder frames (replace these)
scripts/generate-placeholders.mjs
```

**Dependencies added:** `next`, `react`, `react-dom`, `framer-motion`, `lucide-react`; dev: `typescript`, `@types/*`, `tailwindcss`, `@tailwindcss/postcss`. Nothing else: no i18n library, smooth-scroll library or form library. Instagram and YouTube icons are drawn locally because Lucide no longer ships brand icons.

---

## Replacing photographs

Most images are still **clearly labelled placeholder frames** ("CLIENT PHOTOGRAPH — …"). No stock or AI imagery is used.

Real client images so far (in `public/images/client/`, all taken from his public pages without signing in):
- `yt-banner.jpg`: his YouTube channel banner (2560×1440), used for gallery slot `g02` (Lifestyle).
- `gym-physique.jpg` (619×828): About portrait + gallery `g01`.
- `stage-back-pose.jpg` (497×475): Journey chapter 02 + gallery `g05`.
- `stage-podium.jpg` (619×348): Journey chapter 04 "The Stage" + gallery `g09`.
  These three are cropped from phone screenshots of his story highlights, so they are small. Replace them with original files when available.
  A fourth screenshot (three stage poses watermarked "EASTLABSPHOTO") was **not** used: those are a photographer's unpaid proof images. The clean files can be bought from East Labs Photo.
- `ig-*.jpg`: four Instagram reel covers (360×640), used for the "Selected reels" tiles, each linked to its reel. Instagram prints a play button onto these images; replace them with clean exports when available.

1. Drop the real file into `public/images/` (JPG/WebP/AVIF; Next.js optimises it automatically).
2. In **`src/content/site.ts`**, change that slot's `src`, `width` and `height` to match the real file. Optionally set `position` (e.g. `"50% 20%"`) to keep the face in frame.

| Slot (in `site.ts`) | Recommended |
|---|---|
| `images.heroStack` | 3–6 portrait photos, ≥ 1000×1400, for the hero's rotating 3D ring (`HeroRing3D.tsx`). Photos repeat round 10 panels; order = order on the ring. Currently: two 2025 stage side-chest shots, the gym shot and the back pose. |
| `images.aboutPortrait`, `images.aboutDetail` | 4:5 portrait |
| `services[*].image` | 4:5 portrait per service |
| `journey[*].image` | mix of landscape / portrait |
| `gallery[*]` | any ratio; `layout: "tall" \| "wide" \| "square"` controls the grid span; `category` drives the filters |
| `reels[*]` | 9:16 cover; set `href` to the real Reel URL |

Images are shown with a restrained monochrome grade (`.cine-img` in `globals.css`) that lifts to near-colour on hover. Adjust or remove it there.
Once a real hero exists, you can swap `src/app/opengraph-image.tsx` for a static `opengraph-image.jpg` (1200×630).

---

## Editing text (English & Arabic)

* English: **`src/i18n/locales/en.ts`**
* Arabic: **`src/i18n/locales/ar.ts`**

Both files share the same keys. `ar.ts` is typed against `en.ts`, so a missing or misspelled Arabic key **fails the build**. Gallery captions, journey chapters and service copy are keyed by the ids in `site.ts`.

How the language switch works:
* EN | AR toggle in the nav, the mobile menu and the footer. No page reload.
* Updates `<html lang>` / `<html dir>`, the document title and the meta description.
* Stored in `localStorage` (`tbh-locale`). Defaults to English. A tiny inline script applies RTL before first paint, so returning Arabic visitors see no flash.
* A brief veil covers the swap, and the visitor's scroll position is re-anchored to the same section.
* Arabic uses IBM Plex Sans Arabic with letter-spacing and uppercase disabled (they break Arabic joining), and its own display scale (`--ds` in `globals.css`).
* Form errors are stored as keys, so they re-translate instantly if the language changes mid-form.

---

## Pending backend integrations

**Enquiry form:** `src/lib/enquiry.ts`. The form is **not connected**. On a valid submission it honestly tells the visitor the message was not sent and links to Instagram. To connect it:

```bash
# .env.local
NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://your-form-endpoint
```

Any endpoint that accepts a JSON `POST` and returns 2xx works: Formspree, Basin, or your own `src/app/api/enquiry/route.ts` that forwards to email or a CRM. The payload type `EnquiryPayload` is documented in that file.
Spam protection already on the client: a honeypot field and time-to-submit (`elapsedMs`). Recommended on the server: verify a Cloudflare Turnstile or hCaptcha token (`captchaToken`) and rate-limit.

**Instagram feed:** `reels` in `site.ts` is managed manually. It is shaped so that it can later be filled from the Instagram Graph API. No posts or engagement numbers are faked.

**Domain / SEO:** set `NEXT_PUBLIC_SITE_URL=https://…` to enable `metadataBase`, the canonical URL, hreflang alternates and absolute Open Graph URLs. Until then the build prints a harmless `metadataBase` warning.

---

## Client information still required

- [ ] **Photography**: every slot listed above (hero, about, 4 services, 5 journey chapters, 9 gallery images, 4 reel covers).
- [ ] **Contact details** (`site.contact.email`, `site.contact.whatsapp`): hidden until provided.
- [ ] **Form destination**: the service or inbox for enquiries.
- [ ] **Domain** for canonical / Open Graph URLs.
- [ ] **IFBB Gulf Classic 2019** (Men's Classic Physique Over 180 cm, 4th place): already in `site.ts` with `published: false`. **Enable only after the client confirms the official record is his.**
- [ ] **Journey years and real milestones**: chapters currently use reflective copy with no dates; add `year` only for confirmed dates.
- [ ] **Instagram stats** (301K / 1,706 posts were a historical snapshot): `site.stats.show` is `false`; enable only with current numbers.
- [ ] **Arabic name spelling**: "عزيز مزداغ" is used; please confirm.
- [ ] **Reel URLs** for the "Selected reels" tiles.
- [ ] Qualifications, coaching packages, pricing, testimonials: **not published** (none provided). Add only real information.

---

## Accessibility & motion notes

- Skip link, semantic landmarks, one `h1`, labelled sections, visible focus rings.
- Mobile menu and lightbox: Escape to close, focus management, scroll lock.
- Form: real `<label>`s, `aria-invalid` / `aria-describedby`, an error summary, and focus moves to the first invalid field.
- `prefers-reduced-motion`: no intro, no parallax or drift, simple fades only, and the grain stops moving.
- No scroll hijacking. Native scrolling with CSS smooth anchors.
