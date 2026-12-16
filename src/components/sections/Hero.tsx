"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { Cta } from "@/components/ui/Cta";
import { EASE, LineReveal } from "@/components/ui/motion";
import { HeroRing3D } from "./HeroRing3D";

export function Hero({ play }: { play: boolean }) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // Copy lifts away and fades; a black veil deepens as the hero leaves.
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-38%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.8]);

  return (
    <section
      ref={ref}
      id="home"
      data-scroll-anchor
      aria-label={t.hero.eyebrow}
      className="relative h-[100svh] min-h-[40rem] overflow-hidden bg-ink"
    >
      {/* Full-hero 3D photo ring */}
      <HeroRing3D play={play} scroll={scrollYProgress} />

      {/* Light & shade (above the stage, below the copy) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[6] bg-[radial-gradient(130%_100%_at_70%_38%,transparent_45%,rgb(5_5_5/0.8)_100%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[55%] bg-linear-to-t from-ink via-ink/75 to-transparent" />
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-[7] bg-ink" style={{ opacity: shade }} />

      {/* Copy */}
      <motion.div
        className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[110rem] flex-col justify-end px-5 pb-8 pt-[calc(var(--nav-h)+2rem)] sm:px-8 sm:pb-12 lg:px-12 lg:pb-14"
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <motion.p
          className="eyebrow mb-5 hidden items-center gap-4 text-silver sm:mb-8 sm:flex"
          initial={{ opacity: 0, y: 12 }}
          animate={play ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        >
          <span aria-hidden className="h-px w-10 bg-silver/60" />
          {t.hero.eyebrow}
        </motion.p>

        <LineReveal
          as="h1"
          play={play}
          delay={0.35}
          lines={t.hero.title}
          className="display d-hero [text-shadow:0_4px_40px_rgb(5_5_5/0.6)]"
          lineClassName={(i) => (i === 1 ? "ps-[0.9em] text-silver md:ps-[1.6em]" : "")}
        />

        <div className="pointer-events-auto mt-6 grid gap-6 border-t border-bone/10 pt-5 sm:mt-10 sm:gap-8 sm:pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p
            className="max-w-md text-base leading-relaxed text-bone/75 sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: 0.95 }}
          >
            {t.hero.statement}
          </motion.p>
          <motion.div
            className="flex flex-col gap-3 xs:flex-row"
            initial={{ opacity: 0, y: 16 }}
            animate={play ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease: EASE, delay: 1.1 }}
          >
            <Cta href="#journey" variant="solid" magnetic>
              {t.hero.ctaPrimary}
            </Cta>
            <Cta href="#contact" variant="outline" magnetic>
              {t.hero.ctaSecondary}
            </Cta>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        className="absolute bottom-0 start-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 pb-4 text-mist transition-colors hover:text-bone rtl:translate-x-1/2 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: play ? 1 : 0 }}
        transition={{ duration: 1, delay: 1.6 }}
      >
        <span className="eyebrow text-[0.58rem]">{t.hero.scroll}</span>
        <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-bone/15">
          <span className="cue-line absolute inset-0 bg-bone" />
        </span>
      </motion.a>
    </section>
  );
}
