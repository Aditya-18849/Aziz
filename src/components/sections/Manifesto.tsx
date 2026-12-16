"use client";

import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { useDirectionalX } from "@/components/ui/motion";

/** POWER × DISCIPLINE × PRECISION × ELEGANCE — two bands driven by scroll position. */
export function Manifesto() {
  const { t, dir } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rtl = dir === "rtl";
  const x1 = useDirectionalX(scrollYProgress, ["0%", "-28%"], rtl);
  const x2 = useDirectionalX(scrollYProgress, ["-28%", "0%"], rtl);

  const row = (outline: boolean) =>
    Array.from({ length: 3 }).flatMap((_, r) =>
      t.manifesto.words.map((w, i) => (
        <Fragment key={`${r}-${i}`}>
          <span className={outline ? "outline-text" : ""}>{w}</span>
          <span aria-hidden className="mx-[0.35em] text-mist/40">
            ×
          </span>
        </Fragment>
      ))
    );

  return (
    <div ref={ref} className="relative overflow-hidden border-y border-bone/10 bg-coal py-10 sm:py-14" aria-label={t.manifesto.words.join(" × ")} role="img">
      <motion.p aria-hidden className="display d-xl whitespace-nowrap" style={reduce ? undefined : { x: x1 }}>
        {row(false)}
      </motion.p>
      <motion.p aria-hidden className="display d-xl mt-2 whitespace-nowrap" style={reduce ? undefined : { x: x2 }}>
        {row(true)}
      </motion.p>
    </div>
  );
}
