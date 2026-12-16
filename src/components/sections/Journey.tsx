"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { journey } from "@/content/site";
import { LineReveal, ParallaxImage, Reveal, EASE } from "@/components/ui/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

export function Journey() {
  const { t, fmt } = useI18n();
  const reduce = useReducedMotion();
  const track = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  // Unconfirmed records (published: false) are never rendered.
  const entries = journey.filter((e) => e.published);

  return (
    <section id="journey" data-scroll-anchor aria-labelledby="journey-title" className="relative bg-ink py-24 sm:py-32 lg:py-44">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12">
        <header className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel index="03" label={t.journey.label} />
            <LineReveal
              id="journey-title"
              lines={t.journey.title}
              className="display d-xl mt-8"
              lineClassName={(i) => (i === 1 ? "text-silver ps-[1em]" : "")}
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.2}>
            <p className="leading-relaxed text-bone/65">{t.journey.intro}</p>
          </Reveal>
        </header>

        <ol ref={track} className="relative mt-20 sm:mt-28">
          {/* Timeline spine + scroll progress */}
          <span aria-hidden className="absolute inset-y-0 start-3 w-px bg-bone/10 lg:start-1/2" />
          <motion.span
            aria-hidden
            className="absolute inset-y-0 start-3 w-px origin-top bg-bone lg:start-1/2"
            style={{ scaleY: reduce ? 1 : progress }}
          />

          {entries.map((e, i) => {
            const copy = t.journey.entries[e.id];
            const flip = i % 2 === 1;
            const num = String(i + 1).padStart(2, "0");
            return (
              <li key={e.id} className="relative grid gap-8 pb-20 ps-12 last:pb-0 sm:pb-28 lg:grid-cols-2 lg:gap-24 lg:ps-0">
                {/* Node */}
                <motion.span
                  aria-hidden
                  className="absolute start-3 top-2 size-2.5 -translate-x-1/2 rotate-45 border border-bone bg-ink rtl:translate-x-1/2 lg:start-1/2"
                  initial={{ backgroundColor: "#050505" }}
                  whileInView={{ backgroundColor: "#ecebe6" }}
                  viewport={{ margin: "0px 0px -45% 0px" }}
                  transition={{ duration: 0.5 }}
                />

                <div className={`${flip ? "lg:order-2" : ""}`}>
                  <ParallaxImage
                    image={e.image}
                    alt={fmt(t.alts.journey, { chapter: copy.title })}
                    sizes="(min-width: 1024px) 42vw, 85vw"
                    reveal={flip ? "side" : "up"}
                    className={e.image.height > e.image.width ? "lg:w-[78%] " + (flip ? "" : "lg:ms-auto") : ""}
                  />
                </div>

                <div className={`flex flex-col justify-center ${flip ? "lg:order-1 lg:items-end lg:text-end" : ""}`}>
                  <Reveal>
                    <p className="flex items-baseline gap-4">
                      <span className="eyebrow text-mist">
                        {t.journey.chapter} {num}
                      </span>
                      {e.year && <span className="eyebrow text-silver">{e.year}</span>}
                    </p>
                  </Reveal>
                  <Reveal delay={0.05}>
                    <p aria-hidden className="display d-giant outline-text -my-[0.08em] leading-none">
                      {num}
                    </p>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <h3 className="display d-md mt-2">{copy.title}</h3>
                  </Reveal>
                  <Reveal delay={0.18}>
                    <p className="mt-5 max-w-md leading-relaxed text-bone/65">{copy.text}</p>
                  </Reveal>
                  <motion.span
                    aria-hidden
                    className="mt-8 block h-px w-24 bg-bone/30"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: EASE, delay: 0.3 }}
                    style={{ originX: flip ? 1 : 0 }}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
