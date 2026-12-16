"use client";

import { useId, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { locales, type Locale } from "@/i18n/config";

const short: Record<Locale, string> = { en: "EN", ar: "AR" };

/**
 * EN | AR toggle as a 3D control: a recessed track with a raised key that
 * flips over as it slides to the chosen language. The switch tilts toward the
 * pointer, and the letters float above the key for parallax. Switching never
 * reloads the page. Flat (no tilt or flip) for reduced motion.
 */
export function LanguageSwitch({ className = "", size = "sm" }: { className?: string; size?: "sm" | "lg" }) {
  const { locale, setLocale, t } = useI18n();
  const id = useId();
  const reduce = useReducedMotion();
  const names: Record<Locale, string> = { en: t.a11y.english, ar: t.a11y.arabic };

  const rx = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 34);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 40);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  // full turn so the key always lands face-up with its light on top
  const flip = locale === "ar" ? 360 : 0;

  return (
    <div className={`inline-block [perspective:500px] ${className}`} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div
        role="group"
        aria-label={t.a11y.language}
        dir="ltr"
        className="relative inline-flex items-center rounded-[3px] border border-bone/15 bg-[linear-gradient(180deg,#0b0b0c,#151517)] p-1 shadow-[inset_0_2px_6px_rgb(0_0_0/0.9),inset_0_-1px_0_rgb(255_255_255/0.06),0_10px_24px_-10px_rgb(0_0_0/0.9)] [transform-style:preserve-3d]"
        style={reduce ? undefined : { rotateX: rx, rotateY: ry }}
      >
        {locales.map((l, i) => {
          const active = l === locale;
          return (
            <span key={l} className="relative flex items-center [transform-style:preserve-3d]">
              {i > 0 && <span aria-hidden className="mx-0.5 h-3 w-px bg-bone/20 [transform:translateZ(1px)]" />}
              <motion.button
                type="button"
                lang={l}
                aria-pressed={active}
                aria-label={`${t.a11y.switchTo} ${names[l]}`}
                onClick={() => setLocale(l)}
                whileTap={reduce ? undefined : { scale: 0.94 }}
                className={`relative font-mono tracking-[0.2em] transition-colors duration-500 [transform-style:preserve-3d] ${
                  size === "lg" ? "min-h-12 px-5 text-sm" : "min-h-9 px-3 text-[0.68rem]"
                } ${active ? "text-ink" : "text-bone/55 hover:text-bone"}`}
              >
                {active && (
                  <motion.span
                    layoutId={`lang-key-${id}`}
                    aria-hidden
                    className="absolute inset-0 rounded-[2px] bg-[linear-gradient(180deg,#f7f6f1_0%,#ecebe6_45%,#c9c8c2_100%)] shadow-[0_1px_0_#a9a8a2,0_2px_0_#8f8e89,0_3px_0_#76756f,0_4px_0_#5d5c57,0_8px_14px_-2px_rgb(0_0_0/0.85),inset_0_1px_0_rgb(255_255_255/0.9)] [backface-visibility:visible]"
                    initial={false}
                    animate={reduce ? undefined : { rotateX: flip, z: [0, 22, 6] }}
                    transition={{
                      layout: { type: "spring", stiffness: 320, damping: 30 },
                      rotateX: { type: "spring", stiffness: 140, damping: 16 },
                      z: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                    }}
                    style={reduce ? undefined : { z: 6 }}
                  />
                )}
                <span
                  className={`relative block [transform:translateZ(14px)] ${
                    active
                      ? "[text-shadow:0_1px_0_rgb(255_255_255/0.7)]"
                      : "[text-shadow:0_-1px_0_rgb(0_0_0/0.9),0_1px_0_rgb(255_255_255/0.05)]"
                  }`}
                >
                  {short[l]}
                </span>
              </motion.button>
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}
