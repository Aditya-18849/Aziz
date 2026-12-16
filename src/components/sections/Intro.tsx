"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { EASE } from "@/components/ui/motion";

const HOLD_MS = 2300;
const SEEN_KEY = "tbh-intro-seen";
/** Decided once per page load (safe under React StrictMode's double effects). */
let skipThisLoad: boolean | null = null;
function shouldSkip() {
  if (skipThisLoad === null) {
    try {
      skipThisLoad = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      skipThisLoad = false;
    }
  }
  return skipThisLoad;
}

/**
 * Opening sequence: near-black screen → brand reveal → curtain lifts into the hero.
 * ~2.3s, plays once per session, skippable by click / key, and skipped entirely
 * for reduced-motion users.
 */
export function Intro({ onDone }: { onDone: () => void }) {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    setVisible(false);
    onDone();
  };

  useEffect(() => {
    // Full sequence once per browser session; reduced-motion users never see it.
    if (reduce || shouldSkip()) {
      finish();
      return;
    }
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const timer = window.setTimeout(finish, HOLD_MS);
    const onKey = () => finish();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  useEffect(() => {
    if (!visible) document.documentElement.style.overflow = "";
  }, [visible]);

  // Letter-by-letter for Latin; whole words for Arabic (splitting would break joining).
  const units = locale === "ar" ? t.intro.brand.split(" ") : Array.from(t.intro.brand);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[150] flex cursor-pointer items-center justify-center bg-ink"
          onClick={finish}
          exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 1.05, ease: EASE } }}
          style={{ clipPath: "inset(0% 0% 0% 0%)" }}
        >
          <div className="flex flex-col items-center px-6 text-center">
            <p className={`display d-lg flex flex-wrap justify-center overflow-hidden px-[0.05em] ${locale === "ar" ? "gap-x-[0.25em]" : ""}`}>
              <span className="sr-only">{t.intro.brand}</span>
              {units.map((u, i) => (
                <motion.span
                  key={`${locale}-${i}`}
                  aria-hidden
                  className="inline-block whitespace-pre"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.35 + i * (locale === "ar" ? 0.12 : 0.04) }}
                >
                  {u}
                </motion.span>
              ))}
            </p>
            <motion.span
              aria-hidden
              className="mt-6 block h-px w-[min(22rem,60vw)] origin-center bg-bone/50"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.8 }}
            />
            <motion.p
              className="eyebrow mt-5 text-mist"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.15 }}
            >
              {t.intro.name}
            </motion.p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              finish();
            }}
            className="eyebrow absolute bottom-8 end-6 min-h-11 px-3 text-mist transition-colors hover:text-bone sm:end-10"
            aria-label={t.a11y.skipIntro}
          >
            {t.intro.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
