"use client";

import { useRef, type ReactNode, type MouseEvent, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "ghost";
  external?: boolean;
  magnetic?: boolean;
  icon?: ReactNode;
  className?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
};

/**
 * Primary call-to-action link. Optional magnetic pull on fine pointers;
 * fill sweep on hover; arrow mirrors in RTL.
 */
export function Cta({ href, children, variant = "solid", external, magnetic, icon, className = "", onClick }: Props) {
  const { t } = useI18n();
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (!magnetic || reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    "group/cta relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-7 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500 ease-[var(--ease-cine)]";
  const styles = {
    solid: "bg-bone text-ink",
    outline: "border border-bone/35 text-bone hover:border-bone hover:text-ink",
    ghost: "text-bone px-0",
  }[variant];
  const sweep = {
    solid: "bg-silver",
    outline: "bg-bone",
    ghost: "",
  }[variant];

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x, y }}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {variant !== "ghost" && (
        <span
          aria-hidden
          className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[var(--ease-cine)] group-hover/cta:scale-y-100 ${sweep}`}
        />
      )}
      <span className="relative">{children}</span>
      <span className="relative inline-flex">
        {icon ?? (
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-500 ease-[var(--ease-cine)] group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/cta:-translate-x-0.5"
            strokeWidth={1.5}
          />
        )}
      </span>
      {external && <span className="sr-only"> {t.a11y.newTab}</span>}
    </motion.a>
  );
}
