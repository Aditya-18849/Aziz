"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { services, type ServiceId } from "@/content/site";
import { LineReveal, Reveal, EASE } from "@/components/ui/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Cta } from "@/components/ui/Cta";

/** Tell the contact form which interest to preselect. */
export const selectInterest = (id: ServiceId) =>
  window.dispatchEvent(new CustomEvent<ServiceId>("tbh:interest", { detail: id }));

export function Coaching() {
  const { t, fmt } = useI18n();
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  // Floating preview that follows the cursor across the list (fine pointers only).
  const mx = useSpring(useMotionValue(0), { stiffness: 160, damping: 22, mass: 0.5 });
  const my = useSpring(useMotionValue(0), { stiffness: 160, damping: 22, mass: 0.5 });
  const onMove = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };

  return (
    <section id="coaching" data-scroll-anchor aria-labelledby="coaching-title" className="relative bg-coal py-24 sm:py-32 lg:py-44">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12">
        <header className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel index="02" label={t.coaching.label} />
            <LineReveal
              id="coaching-title"
              lines={t.coaching.title}
              className="display d-xl mt-8"
              lineClassName={(i) => (i === 2 ? "text-silver" : i === 1 ? "ps-[0.6em]" : "")}
            />
          </div>
          <Reveal className="lg:col-span-4" delay={0.2}>
            <p className="max-w-sm leading-relaxed text-bone/65 lg:ms-auto">{t.coaching.intro}</p>
          </Reveal>
        </header>

        <ul
          ref={listRef}
          onPointerMove={onMove}
          onPointerLeave={() => setHovered(null)}
          className="relative mt-20 border-b border-bone/15 sm:mt-28"
        >
          {/* Desktop hover preview */}
          <AnimatePresence>
            {hovered !== null && !reduce && (
              <motion.div
                key="preview"
                aria-hidden
                className="pointer-events-none absolute z-20 hidden w-[17rem] -translate-x-1/2 -translate-y-1/2 overflow-hidden lg:block"
                style={{ left: mx, top: my }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={hovered}
                    className="relative aspect-[4/5]"
                    initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                    animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <Image src={services[hovered].image.src} alt="" fill sizes="17rem" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          {services.map((s, i) => {
            const copy = t.coaching.services[s.id];
            return (
              <Reveal as="li" key={s.id} delay={i * 0.06}>
                <div
                  className="group relative grid gap-6 border-t border-bone/15 py-8 transition-colors duration-700 hover:bg-bone/[0.03] sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-8"
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
                >
                  {/* Inline image for touch / smaller screens */}
                  <div className="relative aspect-[4/3] overflow-hidden lg:hidden">
                    <Image
                      src={s.image.src}
                      alt={fmt(t.alts.service, { service: copy.title })}
                      fill
                      sizes="92vw"
                      className="cine-img object-cover"
                    />
                  </div>
                  <span className="eyebrow text-mist tabular-nums lg:col-span-1">0{i + 1}</span>
                  <h3 className="display d-md transition-transform duration-700 ease-[var(--ease-cine)] lg:col-span-5 lg:group-hover:translate-x-4 rtl:lg:group-hover:-translate-x-4">
                    {copy.title}
                  </h3>
                  <p className="max-w-md leading-relaxed text-bone/60 transition-colors duration-500 group-hover:text-bone/85 lg:col-span-4">
                    {copy.text}
                  </p>
                  <div className="lg:col-span-2 lg:justify-self-end">
                    <a
                      href="#contact"
                      onClick={() => selectInterest(s.id)}
                      className="link-underline inline-flex min-h-11 items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-bone"
                    >
                      {t.coaching.enquire}
                      <span className="sr-only"> — {copy.title}</span>
                      <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-20 flex flex-col items-start gap-6 sm:mt-28 sm:flex-row sm:items-center sm:justify-between">
          <p className="display d-sm max-w-md text-bone/80">{t.coaching.ctaNote}</p>
          <Cta href="#contact" magnetic>
            {t.coaching.cta}
          </Cta>
        </Reveal>
      </div>
    </section>
  );
}
