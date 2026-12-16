"use client";

import { motion } from "framer-motion";
import { EASE } from "./motion";

/** "01 — ABOUT" editorial index label with a drawing rule. */
export function SectionLabel({ index, label, className = "" }: { index: string; label: string; className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-mist ${className}`}>
      <span className="eyebrow tabular-nums text-silver">{index}</span>
      <motion.span
        aria-hidden
        className="h-px w-12 bg-mist/60 ltr:origin-left rtl:origin-right"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <span className="eyebrow">{label}</span>
    </div>
  );
}
