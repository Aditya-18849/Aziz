"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import type { SiteImage } from "@/content/site";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + rise when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduce ? 0.3 : 1, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

const lineVariants: Variants = {
  hidden: { y: "108%" },
  show: (i: number) => ({ y: "0%", transition: { duration: 1.1, ease: EASE, delay: i * 0.09 } }),
};

/**
 * Masked line-by-line headline reveal.
 * `play` forces the animation (e.g. hero after the intro); otherwise it plays in view.
 */
export function LineReveal({
  lines,
  className,
  lineClassName,
  play,
  delay = 0,
  as = "h2",
  id,
}: {
  id?: string;
  lines: string[];
  className?: string;
  lineClassName?: (i: number) => string;
  play?: boolean;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const controlled = play !== undefined;
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      {...(controlled
        ? { animate: play ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } })}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          <motion.span
            className={`block ${lineClassName?.(i) ?? ""}`}
            variants={
              reduce
                ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.4 } } }
                : {
                    hidden: lineVariants.hidden,
                    show: () => ({
                      y: "0%",
                      transition: { duration: 1.1, ease: EASE, delay: delay + i * 0.09 },
                    }),
                  }
            }
          >
            {line}
          </motion.span>
          {/* keeps words separated in the accessible name */}
          {i < lines.length - 1 && <span className="sr-only"> </span>}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Editorial image: clip-path reveal on enter + gentle scroll parallax.
 * The frame keeps the image's aspect ratio unless `fill` sizing is supplied by the parent.
 */
export function ParallaxImage({
  image,
  alt,
  sizes,
  className = "",
  imgClassName = "",
  strength = 8,
  priority,
  aspect,
  reveal = "up",
}: {
  image: SiteImage;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  strength?: number;
  priority?: boolean;
  /** override CSS aspect-ratio, e.g. "4 / 5"; defaults to image ratio */
  aspect?: string;
  reveal?: "up" | "side" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  const hidden =
    reveal === "side" ? "inset(0% 0% 0% 100%)" : reveal === "up" ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 0% 0%)";

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden bg-graphite ${className}`}
      style={{ aspectRatio: aspect ?? `${image.width} / ${image.height}` }}
      initial={reduce ? { opacity: 0 } : { clipPath: hidden }}
      whileInView={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      <motion.div className="absolute inset-[-10%]" style={reduce ? undefined : { y }}>
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`cine-img object-cover ${imgClassName}`}
          style={{ objectPosition: image.position ?? "50% 50%" }}
        />
      </motion.div>
    </motion.div>
  );
}

/** Horizontal movement linked to a scroll progress value; flips in RTL. */
export function useDirectionalX(progress: MotionValue<number>, range: [string, string], rtl: boolean) {
  return useTransform(progress, [0, 1], rtl ? [flip(range[0]), flip(range[1])] : range);
}
const flip = (v: string) => (v.startsWith("-") ? v.slice(1) : `-${v}`);
