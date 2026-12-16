"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { Navigation } from "./layout/Navigation";
import { Footer } from "./layout/Footer";
import { Intro } from "./sections/Intro";
import { Hero } from "./sections/Hero";
import { Manifesto } from "./sections/Manifesto";
import { About } from "./sections/About";
import { Coaching } from "./sections/Coaching";
import { Journey } from "./sections/Journey";
import { Media } from "./sections/Media";
import { Social } from "./sections/Social";
import { Contact } from "./sections/Contact";

export function Site() {
  const { t } = useI18n();
  const [ready, setReady] = useState(false);

  return (
    // reducedMotion="user": Framer honours the OS "reduce motion" setting everywhere.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only-focusable fixed start-4 top-4 z-[300] bg-bone px-4 py-3 text-sm font-medium text-ink"
      >
        {t.a11y.skipToContent}
      </a>
      <Intro onDone={() => setReady(true)} />
      <Navigation ready={ready} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero play={ready} />
        <Manifesto />
        <About />
        <Coaching />
        <Journey />
        <Media />
        <Social />
        <Contact />
      </main>
      <Footer />
      <div aria-hidden className="grain" />
    </MotionConfig>
  );
}
