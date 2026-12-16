"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { reels, site } from "@/content/site";
import { LineReveal, Reveal } from "@/components/ui/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/icons";

/**
 * Social presence. Reels are managed in src/content/site.ts (`reels`) and can
 * later be fed from the Instagram Graph API — no posts or numbers are faked here.
 */
export function Social() {
  const { t, fmt } = useI18n();

  const platforms = [
    { key: "instagram" as const, Icon: InstagramIcon, ...site.social.instagram, copy: t.social.instagram },
    { key: "youtube" as const, Icon: YouTubeIcon, ...site.social.youtube, copy: t.social.youtube },
  ];

  return (
    <section aria-labelledby="social-title" data-scroll-anchor className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12">
        <header className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel index="05" label={t.social.label} />
            <LineReveal
              id="social-title"
              lines={t.social.title}
              className="display d-xl mt-8"
              lineClassName={(i) => (i === 1 ? "text-silver" : "")}
            />
          </div>
          <Reveal className="lg:col-span-4" delay={0.2}>
            <p className="leading-relaxed text-bone/65">{t.social.intro}</p>
          </Reveal>
        </header>

        {/* Platforms */}
        <div className="mt-16 grid border-t border-bone/15 sm:mt-24 md:grid-cols-2">
          {platforms.map(({ key, Icon, url, handle, copy }, i) => (
            <Reveal key={key} delay={i * 0.1}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex h-full flex-col justify-between gap-12 overflow-hidden border-b border-bone/15 py-10 transition-colors duration-700 md:px-10 md:py-14 ${
                  i === 0 ? "md:border-e md:ps-0" : "md:pe-0"
                }`}
              >
                <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-bone/[0.035] transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-y-100" />
                <span className="relative flex items-start justify-between">
                  <Icon className="size-8 text-bone/80" />
                  <ArrowUpRight
                    aria-hidden
                    className="size-7 text-bone/50 transition-all duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-bone rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                    strokeWidth={1}
                  />
                </span>
                <span className="relative">
                  <span className="display d-lg block">{copy.platform}</span>
                  <span dir="ltr" className="mt-3 block font-mono text-sm text-silver">
                    {handle}
                  </span>
                  <span className="mt-4 block max-w-sm leading-relaxed text-bone/60">{copy.text}</span>
                  {key === "instagram" && site.stats.show && (
                    <span className="mt-6 flex gap-10">
                      <span>
                        <span className="display d-sm block">{site.stats.instagramFollowers}</span>
                        <span className="eyebrow text-mist">{t.social.followers}</span>
                      </span>
                      <span>
                        <span className="display d-sm block">{site.stats.instagramPosts}</span>
                        <span className="eyebrow text-mist">{t.social.posts}</span>
                      </span>
                    </span>
                  )}
                  <span className="sr-only"> {t.a11y.newTab}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Selected reels */}
        <div className="mt-20 sm:mt-28">
          <Reveal>
            <p className="eyebrow text-mist">{t.social.reelsTitle}</p>
          </Reveal>
          <ul className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:px-0">
            {reels.map((r, i) => (
              <Reveal as="li" key={r.id} delay={i * 0.08} className="w-[62vw] shrink-0 snap-start xs:w-[48vw] sm:w-auto">
                <a
                  href={r.href ?? site.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-[9/16] overflow-hidden bg-graphite"
                >
                  <Image
                    src={r.image.src}
                    alt={fmt(t.alts.reel, { n: i + 1 })}
                    fill
                    sizes="(min-width: 640px) 24vw, 62vw"
                    className="cine-img object-cover group-hover:scale-[1.04]"
                  />
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-ink/30" />
                  {/* Real Instagram covers already carry a play button */}
                  {r.image.src.includes("/placeholder/") && (
                  <span aria-hidden className="absolute start-4 top-4 flex size-10 items-center justify-center rounded-full border border-bone/50 transition-colors duration-500 group-hover:bg-bone group-hover:text-ink">
                    <Play className="size-4 translate-x-px rtl:-scale-x-100" strokeWidth={1.5} />
                  </span>
                  )}
                  <span className="absolute inset-x-4 bottom-4 flex items-center justify-between">
                    <span className="eyebrow text-[0.6rem] text-bone/85">
                      {t.social.reel} {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="eyebrow text-[0.6rem] text-silver">{t.social.watch}</span>
                  </span>
                  <span className="sr-only"> {t.a11y.newTab}</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
