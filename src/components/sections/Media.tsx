"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { gallery, site, type GalleryCategory, type GalleryItem } from "@/content/site";
import { LineReveal, Reveal, EASE } from "@/components/ui/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Cta } from "@/components/ui/Cta";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/icons";
import { Lightbox } from "./Lightbox";

type Filter = "all" | GalleryCategory;

const span: Record<GalleryItem["layout"], string> = {
  tall: "col-span-1 row-span-2 md:col-span-2 lg:col-span-4",
  wide: "col-span-2 row-span-1 md:col-span-4 md:row-span-2 lg:col-span-8",
  square: "col-span-1 row-span-1 md:col-span-2 lg:col-span-4",
};

export function Media() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(gallery.map((g) => g.category)))] as Filter[],
    []
  );
  const items = useMemo(() => (filter === "all" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);

  return (
    <section id="media" data-scroll-anchor aria-labelledby="media-title" className="relative bg-coal py-24 sm:py-32 lg:py-44">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12">
        <header className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="04" label={t.media.label} />
            <LineReveal
              id="media-title"
              lines={t.media.title}
              className="display d-xl mt-8"
              lineClassName={(i) => (i === 1 ? "text-silver ps-[1.2em]" : "")}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <p className="leading-relaxed text-bone/65">{t.media.intro}</p>
          </Reveal>
        </header>

        {/* Filters */}
        <Reveal className="mt-14 sm:mt-20">
          <div role="group" aria-label={t.a11y.filterGallery} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
            <LayoutGroup id="media-filters">
              {categories.map((c) => {
                const active = c === filter;
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(c)}
                    className={`relative min-h-10 shrink-0 border px-4 text-[0.68rem] font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${
                      active ? "border-bone text-ink" : "border-bone/20 text-bone/70 hover:border-bone/60 hover:text-bone"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="media-filter-pill"
                        aria-hidden
                        className="absolute inset-0 -z-0 bg-bone"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className="relative">{t.media.filters[c]}</span>
                  </button>
                );
              })}
            </LayoutGroup>
          </div>
        </Reveal>

        {/* Editorial grid */}
        <motion.ul
          layout={!reduce}
          className="mt-8 grid grid-flow-dense auto-rows-[44vw] grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[15vw] md:grid-cols-6 lg:auto-rows-[min(15vw,17rem)] lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((item, i) => (
              <motion.li
                key={item.id}
                layout={!reduce}
                className={span[item.layout]}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.8, ease: EASE, delay: (i % 4) * 0.05 }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block size-full overflow-hidden bg-graphite text-start"
                  aria-label={`${t.a11y.openImage}: ${t.media.items[item.id]}`}
                >
                  <Image
                    src={item.image.src}
                    alt=""
                    fill
                    loading="lazy"
                    sizes={
                      item.layout === "wide"
                        ? "(min-width: 1024px) 60vw, (min-width: 768px) 66vw, 100vw"
                        : "(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 50vw"
                    }
                    className="cine-img object-cover group-hover:scale-[1.05]"
                    style={{ objectPosition: item.image.position ?? "50% 50%" }}
                  />
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-5">
                    <span className="translate-y-1 transition-transform duration-700 ease-[var(--ease-cine)] group-hover:translate-y-0">
                      <span className="eyebrow block text-[0.58rem] text-silver">{t.media.filters[item.category]}</span>
                      <span className="mt-1 block text-sm text-bone sm:text-base">{t.media.items[item.id]}</span>
                    </span>
                    <span aria-hidden className="hidden size-9 items-center justify-center border border-bone/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100 sm:flex">
                      <Plus className="size-4" strokeWidth={1.25} />
                    </span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-14 flex flex-col gap-3 sm:mt-20 sm:flex-row">
          <Cta href={site.social.instagram.url} external magnetic icon={<InstagramIcon className="size-4" />}>
            {t.media.instagramCta}
          </Cta>
          <Cta href={site.social.youtube.url} external variant="outline" magnetic icon={<YouTubeIcon className="size-4" />}>
            {t.media.youtubeCta}
          </Cta>
        </Reveal>
      </div>

      <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </section>
  );
}
