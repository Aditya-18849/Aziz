"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { GalleryItem } from "@/content/site";
import { EASE } from "@/components/ui/motion";

type Props = {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

/** Full-screen viewer: keyboard (Esc / arrows, direction-aware), swipe, focus trap, scroll lock. */
export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const { t, fmt, dir } = useI18n();
  const reduce = useReducedMotion();
  const dialog = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const rtl = dir === "rtl";

  const go = (delta: number) => {
    if (index === null) return;
    onIndex((index + delta + items.length) % items.length);
  };

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.documentElement.style.overflow = prev;
      opener?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(rtl ? -1 : 1);
      else if (e.key === "ArrowLeft") go(rtl ? 1 : -1);
      else if (e.key === "Tab" && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x;
    if (Math.abs(swipe) < 60) return;
    // Swiping left reveals the next image in LTR, the previous in RTL.
    go(swipe < 0 ? (rtl ? -1 : 1) : rtl ? 1 : -1);
  };

  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          ref={dialog}
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t.media.items[item.id]}
          className="fixed inset-0 z-[160] flex flex-col bg-ink/97"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="eyebrow text-mist tabular-nums" aria-live="polite">
              {fmt(t.a11y.imageOf, { current: index + 1, total: items.length })}
            </p>
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              aria-label={t.a11y.closeLightbox}
              className="flex min-h-11 min-w-11 items-center justify-center text-bone/80 transition-colors hover:text-bone"
            >
              <X className="size-6" strokeWidth={1.25} aria-hidden />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={item.id}
                className="relative flex h-full w-full max-w-6xl touch-pan-y flex-col items-center justify-center"
                drag={reduce ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={onDragEnd}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className="relative h-[72svh] w-full">
                  <Image
                    src={item.image.src}
                    alt={t.media.items[item.id]}
                    fill
                    sizes="(min-width: 1280px) 72rem, 100vw"
                    className="pointer-events-none object-contain select-none"
                    draggable={false}
                  />
                </div>
                <figcaption className="mt-5 flex items-center gap-4">
                  <span className="eyebrow text-mist">{t.media.filters[item.category]}</span>
                  <span aria-hidden className="h-px w-6 bg-mist/50" />
                  <span className="text-sm text-bone/85">{t.media.items[item.id]}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.a11y.previous}
                  className="absolute start-2 top-1/2 flex min-h-12 min-w-12 -translate-y-1/2 items-center justify-center text-bone/70 transition-colors hover:text-bone sm:start-6"
                >
                  <ChevronLeft className="size-7 rtl:-scale-x-100" strokeWidth={1} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.a11y.next}
                  className="absolute end-2 top-1/2 flex min-h-12 min-w-12 -translate-y-1/2 items-center justify-center text-bone/70 transition-colors hover:text-bone sm:end-6"
                >
                  <ChevronRight className="size-7 rtl:-scale-x-100" strokeWidth={1} aria-hidden />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
