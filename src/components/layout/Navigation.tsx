"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { sections, site, type SectionId } from "@/content/site";
import { LanguageSwitch } from "./LanguageSwitch";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/icons";
import { EASE } from "@/components/ui/motion";

/** Tracks which section is in the middle band of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState<SectionId>("home");
  useEffect(() => {
    const els = sections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Navigation({ ready }: { ready: boolean }) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 480 && y > prev + 2 && !open);
    if (y < prev - 2) setHidden(false);
  });

  // Mobile menu: lock scroll, close on Escape, manage focus.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => firstLink.current?.focus(), 350);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
      menuButton.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 80rem)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const solid = scrolled || open;

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: ready ? 1 : 0, y: ready ? (hidden ? "-100%" : 0) : -16 }}
        transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
        className="fixed inset-x-0 top-0 z-[120]"
      >
        <div
          className={`transition-[background-color,border-color,backdrop-filter] duration-700 ease-[var(--ease-cine)] ${
            solid ? "border-b border-bone/10 bg-ink/80 backdrop-blur-md" : "border-b border-transparent bg-transparent"
          }`}
        >
          <nav
            aria-label={t.a11y.primaryNav}
            className="mx-auto flex h-[var(--nav-h)] max-w-[110rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12"
          >
            <a href="#home" className="group flex flex-col leading-none" onClick={() => setOpen(false)}>
              <span className="display text-[1.05rem] tracking-[0.06em] sm:text-[1.2rem]">{t.nav.brand}</span>
              <span className="eyebrow mt-1 text-[0.58rem] text-mist">{t.nav.name}</span>
            </a>

            <ul className="hidden items-center gap-8 xl:flex">
              {sections.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={`relative block py-2 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                      active === id ? "text-bone" : "text-bone/55 hover:text-bone"
                    }`}
                  >
                    {t.nav.links[id]}
                    {active === id && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-bone"
                        transition={{ type: "spring", stiffness: 380, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3 sm:gap-4">
              <LanguageSwitch />
              <a
                href="#contact"
                className="hidden min-h-9 items-center border border-bone/35 px-4 text-[0.66rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500 hover:bg-bone hover:text-ink md:inline-flex"
              >
                {t.nav.cta}
              </a>
              <button
                ref={menuButton}
                type="button"
                className="relative flex min-h-11 min-w-11 items-center justify-center gap-3 xl:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
                onClick={() => setOpen((o) => !o)}
              >
                <span className="eyebrow hidden text-[0.62rem] sm:inline">{open ? t.nav.close : t.nav.menu}</span>
                <span aria-hidden className="relative block h-3 w-7">
                  <motion.span
                    className="absolute inset-x-0 top-0 h-px bg-bone"
                    animate={open ? { top: "50%", rotate: 45 } : { top: "0%", rotate: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  />
                  <motion.span
                    className="absolute inset-x-0 bottom-0 h-px bg-bone"
                    animate={open ? { bottom: "50%", rotate: -45 } : { bottom: "0%", rotate: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            className="fixed inset-0 z-[110] flex flex-col bg-ink pt-[var(--nav-h)] xl:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <nav aria-label={t.a11y.primaryNav} className="flex flex-1 flex-col justify-center overflow-y-auto px-6 sm:px-10">
              <ul className="space-y-1 sm:space-y-2">
                {sections.map((id, i) => (
                  <li key={id} className="overflow-hidden">
                    <motion.a
                      ref={i === 0 ? firstLink : undefined}
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? "location" : undefined}
                      className="group flex items-baseline gap-4 py-1"
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{ duration: 0.8, ease: EASE, delay: reduce ? 0 : 0.15 + i * 0.05 }}
                    >
                      <span className="eyebrow w-8 text-mist tabular-nums">0{i + 1}</span>
                      <span
                        className={`display text-[calc(clamp(2.6rem,11vw,5.5rem)*var(--ds))] transition-colors duration-300 ${
                          active === id ? "text-bone" : "text-bone/45 group-hover:text-bone"
                        }`}
                      >
                        {t.nav.links[id]}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="flex flex-wrap items-center justify-between gap-5 border-t border-bone/10 px-6 py-6 sm:px-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.6 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              <LanguageSwitch size="lg" />
              <div className="flex items-center gap-5">
                <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 min-w-11 items-center justify-center text-bone/70 hover:text-bone">
                  <InstagramIcon className="size-5" />
                  <span className="sr-only">Instagram {t.a11y.newTab}</span>
                </a>
                <a href={site.social.youtube.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 min-w-11 items-center justify-center text-bone/70 hover:text-bone">
                  <YouTubeIcon className="size-5" />
                  <span className="sr-only">YouTube {t.a11y.newTab}</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-12 items-center bg-bone px-6 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-ink"
                >
                  {t.nav.cta}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
