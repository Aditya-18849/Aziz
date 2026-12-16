"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { site } from "@/content/site";
import { LineReveal, ParallaxImage, Reveal, useDirectionalX, EASE } from "@/components/ui/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function About() {
  const { t, dir } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgX = useDirectionalX(scrollYProgress, ["12%", "-30%"], dir === "rtl");

  return (
    <section
      ref={ref}
      id="about"
      data-scroll-anchor
      aria-labelledby="about-title"
      className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-44"
    >
      {/* Oversized backdrop typography */}
      <motion.p
        aria-hidden
        className="display d-giant outline-text pointer-events-none absolute top-10 whitespace-nowrap select-none sm:top-16"
        style={reduce ? undefined : { x: bgX }}
      >
        {t.about.backdrop}
      </motion.p>

      <div className="relative mx-auto grid max-w-[110rem] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Images — asymmetric stack */}
        <div className="relative lg:col-span-6 lg:pt-24">
          <ParallaxImage
            image={site.images.aboutPortrait}
            alt={t.alts.aboutPortrait}
            sizes="(min-width: 1024px) 45vw, 92vw"
            aspect="4 / 5"
            className="w-[88%] sm:w-[78%] lg:w-[86%]"
          />
          <div className="absolute -bottom-10 end-0 w-[46%] sm:w-[40%] lg:-end-6 lg:-bottom-16">
            <ParallaxImage
              image={site.images.aboutDetail}
              alt={t.alts.aboutDetail}
              sizes="(min-width: 1024px) 20vw, 45vw"
              aspect="4 / 5"
              strength={14}
              reveal="side"
              className="border-[6px] border-ink sm:border-8"
            />
          </div>
          <Reveal delay={0.4} className="mt-5">
            <p className="eyebrow text-mist">— {t.about.caption}</p>
          </Reveal>
        </div>

        {/* Editorial text */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-8 xl:col-span-5 xl:col-start-8">
          <SectionLabel index="01" label={t.about.label} />
          <LineReveal
              id="about-title"
            lines={t.about.title}
            className="display d-xl mt-8"
            lineClassName={(i) => (i === 1 ? "text-silver" : "")}
          />

          <Reveal delay={0.1} className="mt-10">
            <p className="text-xl leading-relaxed text-bone sm:text-2xl sm:leading-snug">{t.about.lead}</p>
          </Reveal>
          <Reveal delay={0.2} className="mt-6">
            <p className="max-w-xl leading-relaxed text-bone/65">{t.about.body}</p>
          </Reveal>

          {/* Identity panel */}
          <Reveal delay={0.25} className="mt-14">
            <div className="border-t border-bone/15">
              <p className="eyebrow py-4 text-mist">{t.about.identityTitle}</p>
              <ul>
                {t.about.identity.map((line, i) => (
                  <motion.li
                    key={line}
                    className="flex items-baseline justify-between gap-6 border-t border-bone/10 py-3.5"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.07 }}
                  >
                    <span className="text-sm font-medium uppercase tracking-[0.18em] text-bone sm:text-[0.95rem]">{line}</span>
                    <span className="eyebrow text-[0.6rem] text-mist tabular-nums">0{i + 1}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
