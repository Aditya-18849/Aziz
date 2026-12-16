"use client";

import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { sections, site } from "@/content/site";
import { LineReveal, Reveal } from "@/components/ui/motion";
import { LanguageSwitch } from "./LanguageSwitch";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/icons";

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-ink pt-24 sm:pt-32">
      <div className="mx-auto max-w-[110rem] px-5 sm:px-8 lg:px-12">
        <LineReveal
          as="p"
          lines={[t.footer.brand]}
          className="display text-[calc(clamp(3.6rem,13.4vw,17rem)*var(--ds))] leading-[0.82]"
        />
        <div className="mt-10 grid gap-14 border-t border-bone/15 pt-10 sm:mt-14 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="eyebrow text-mist">{t.footer.name}</p>
            <p className="display d-md mt-5">
              {t.footer.tagline.map((l, i) => (
                <span key={i} className={`block ${i === 1 ? "text-silver" : ""}`}>
                  {l}
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal className="md:col-span-2 md:col-start-7" delay={0.05}>
            <nav aria-label={t.a11y.footerNav}>
              <p className="eyebrow text-mist">{t.footer.navTitle}</p>
              <ul className="mt-5 space-y-1">
                {sections.map((id) => (
                  <li key={id}>
                    <a href={`#${id}`} className="link-underline inline-flex min-h-9 items-center text-sm text-bone/80 hover:text-bone">
                      {t.nav.links[id]}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.1}>
            <p className="eyebrow text-mist">{t.footer.followTitle}</p>
            <ul className="mt-5 space-y-1">
              <li>
                <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-3 text-sm text-bone/80 hover:text-bone">
                  <InstagramIcon className="size-4" /> <span className="link-underline">Instagram</span>
                  <span className="sr-only"> {t.a11y.newTab}</span>
                </a>
              </li>
              <li>
                <a href={site.social.youtube.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center gap-3 text-sm text-bone/80 hover:text-bone">
                  <YouTubeIcon className="size-4" /> <span className="link-underline">YouTube</span>
                  <span className="sr-only"> {t.a11y.newTab}</span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.15}>
            <p className="eyebrow text-mist">{t.footer.languageTitle}</p>
            <LanguageSwitch className="mt-5" />
          </Reveal>
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-[110rem] flex-col-reverse items-start justify-between gap-6 border-t border-bone/10 px-5 py-8 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p className="text-xs text-mist">
          © {year} {site.name}. {t.footer.rights}
        </p>
        <motion.button
          type="button"
          onClick={toTop}
          whileHover="hover"
          className="group inline-flex min-h-11 items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-bone/80 hover:text-bone"
        >
          {t.footer.backToTop}
          <span className="relative flex size-11 items-center justify-center overflow-hidden border border-bone/30 transition-colors duration-500 group-hover:border-bone">
            <motion.span variants={{ hover: { y: [0, -36, 36, 0] } }} transition={{ duration: 0.6, times: [0, 0.45, 0.46, 1] }}>
              <ArrowUp aria-hidden className="size-4" strokeWidth={1.5} />
            </motion.span>
          </span>
        </motion.button>
      </div>
    </footer>
  );
}
