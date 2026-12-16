"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { en, type Dictionary } from "./locales/en";
import { ar } from "./locales/ar";
import { defaultLocale, isLocale, localeDir, LOCALE_STORAGE_KEY, type Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

type I18nContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Dictionary;
  setLocale: (next: Locale) => void;
  /** Replace {placeholders} in a translated string */
  fmt: (template: string, vars: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type ScrollAnchor = { el: Element; top: number } | null;

/** Find the section currently at the top of the viewport so we can keep it there after reflow. */
function captureAnchor(): ScrollAnchor {
  if (typeof window === "undefined" || window.scrollY < 4) return null;
  const nav = parseFloat(getComputedStyle(document.documentElement).fontSize) * 4.5;
  const candidates = document.querySelectorAll("[data-scroll-anchor]");
  for (const el of Array.from(candidates)) {
    const r = el.getBoundingClientRect();
    if (r.bottom > nav) return { el, top: r.top };
  }
  return null;
}

function applyDocument(locale: Locale) {
  const html = document.documentElement;
  html.lang = locale;
  html.dir = localeDir[locale];
  const d = dictionaries[locale];
  document.title = d.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", d.meta.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", d.meta.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", d.meta.description);
  document.querySelector('meta[property="og:locale"]')?.setAttribute("content", locale === "ar" ? "ar_AR" : "en_US");
}

export function I18nProvider({ children }: { children: ReactNode }) {
  // Server and first client render are always English (no hydration mismatch);
  // a stored preference is applied in a layout effect before the first paint.
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const [veil, setVeil] = useState(false);
  const anchor = useRef<ScrollAnchor>(null);
  const switching = useRef(false);

  useIsoLayoutEffect(() => {
    try {
      const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (isLocale(stored) && stored !== defaultLocale) setLocaleState(stored);
    } catch {
      /* storage unavailable (private mode) — stay on default */
    }
  }, []);

  useIsoLayoutEffect(() => {
    applyDocument(locale);
    // Restore the visitor's place after the new language reflows the page.
    const a = anchor.current;
    if (a) {
      const delta = a.el.getBoundingClientRect().top - a.top;
      if (Math.abs(delta) > 1) window.scrollTo({ top: window.scrollY + delta, behavior: "instant" });
      anchor.current = null;
    }
    if (switching.current) {
      switching.current = false;
      requestAnimationFrame(() => setVeil(false));
    }
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale || switching.current) return;
      try {
        localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      switching.current = true;
      if (reduce) {
        anchor.current = captureAnchor();
        setLocaleState(next);
        return;
      }
      setVeil(true);
      window.setTimeout(() => {
        anchor.current = captureAnchor();
        setLocaleState(next);
      }, 260);
    },
    [locale]
  );

  const fmt = useCallback(
    (template: string, vars: Record<string, string | number>) =>
      template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`)),
    []
  );

  const value = useMemo<I18nContextValue>(
    () => ({ locale, dir: localeDir[locale], t: dictionaries[locale], setLocale, fmt }),
    [locale, setLocale, fmt]
  );

  return (
    <I18nContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {veil && (
          <motion.div
            key="lang-veil"
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[200] bg-ink/85 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          />
        )}
      </AnimatePresence>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
