"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { site, type SiteImage } from "@/content/site";

/** Panels on the ring; photos repeat around it. 10 gives a full, readable cylinder. */
const PANELS = 10;
const STEP = 360 / PANELS;
/** Ring radius as a multiple of panel width (≈ 0.5 / tan(π/N) + a gap). */
const RADIUS = 0.5 / Math.tan(Math.PI / PANELS) + 0.14;
const DRIFT = 7; // idle rotation, degrees per second
const INTRO_SPIN = 220; // starting spin speed, decays to DRIFT

/**
 * Full-hero 3D carousel: a cylinder of photo panels that drifts continuously,
 * spins in on load, can be dragged (with momentum), tilts with the pointer,
 * slows on hover and turns further on scroll. Static for reduced motion.
 */
export function HeroRing3D({ play, scroll }: { play: boolean; scroll: MotionValue<number> }) {
  const { t, dir } = useI18n();
  const reduce = useReducedMotion();
  const photos = site.images.heroStack;
  const sign = dir === "rtl" ? -1 : 1;

  const rot = useMotionValue(0);
  const vel = useRef(INTRO_SPIN);
  const hover = useRef(false);
  const drag = useRef<{ x: number; last: number; t: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  // Camera tilt from the pointer
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const tiltX = useSpring(useTransform(py, [-0.5, 0.5], [-3, -13]), { stiffness: 50, damping: 18 });
  const shiftX = useSpring(useTransform(px, [-0.5, 0.5], [30, -30]), { stiffness: 50, damping: 18 });

  // Scroll: extra turn + the ring sinks and recedes
  const scrollTurn = useTransform(scroll, [0, 1], [0, -70 * sign]);
  const angle = useTransform([rot, scrollTurn] as MotionValue<number>[], ([a, b]: number[]) => a + b);
  const sinkY = useTransform(scroll, [0, 1], ["0%", "18%"]);
  const recede = useTransform(scroll, [0, 1], [1, 0.82]);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: globalThis.PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, px, py]);

  useAnimationFrame((_, delta) => {
    if (!play || reduce || drag.current || document.visibilityState !== "visible") return;
    const dt = Math.min(delta, 64) / 1000;
    const target = (hover.current ? DRIFT * 0.25 : DRIFT) * sign;
    // ease current velocity toward the idle drift (gives the spin-in and drag momentum their decay)
    vel.current += (target - vel.current) * Math.min(1, dt * 1.4);
    rot.set(rot.get() - vel.current * dt);
  });

  useEffect(() => {
    if (play) vel.current = INTRO_SPIN * sign;
  }, [play, sign]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    drag.current = { x: e.clientX, last: e.clientX, t: performance.now() };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMoveDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.last;
    const now = performance.now();
    rot.set(rot.get() + dx * 0.18);
    // velocity in deg/s for momentum after release (negative = our drift direction)
    vel.current = -(dx * 0.18) / Math.max(0.008, (now - d.t) / 1000);
    d.last = e.clientX;
    d.t = now;
  };
  const onUp = () => {
    drag.current = null;
    setDragging(false);
    vel.current = Math.max(-600, Math.min(600, vel.current));
  };

  return (
    <div
      role="img"
      aria-label={t.alts.hero}
      className={`absolute inset-0 z-[5] touch-pan-y select-none [perspective:1800px] ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      onPointerDown={onDown}
      onPointerMove={onMoveDrag}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerEnter={() => (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
    >
      {/* floor glow */}
      <div aria-hidden className="absolute inset-x-[10%] bottom-[12%] h-[30%] bg-[radial-gradient(50%_50%_at_50%_50%,rgb(236_235_230/0.08),transparent_70%)]" />

      <motion.div
        className="absolute left-1/2 top-[33%] [--pw:min(42vw,11.5rem)] [transform-style:preserve-3d] sm:top-[40%] sm:[--pw:min(34vw,17rem)] md:top-[46%] lg:[--pw:min(24vw,23rem)]"
        style={reduce ? { rotateX: -8 } : { rotateX: tiltX, x: shiftX, y: sinkY, scale: recede }}
        initial={reduce ? false : { opacity: 0, y: "30%" }}
        animate={play || reduce ? { opacity: 1, y: "0%" } : undefined}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* push the whole ring back so the front panel sits just in front of the screen */}
        <motion.div
          className="[transform-style:preserve-3d]"
          style={{
            translateZ: `calc(var(--pw) * ${-RADIUS * 0.72})`,
            rotateY: reduce ? -STEP / 2 : angle,
          }}
        >
          {Array.from({ length: PANELS }).map((_, i) => (
            <Panel key={i} index={i} image={photos[i % photos.length]} angle={angle} reduce={!!reduce} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

function Panel({
  index,
  image,
  angle,
  reduce,
}: {
  index: number;
  image: SiteImage;
  angle: MotionValue<number>;
  reduce: boolean;
}) {
  const base = index * STEP;
  // How directly the panel faces the camera: 1 = facing, -1 = facing away.
  const facing = useTransform(angle, (a) => Math.cos(((base + a) * Math.PI) / 180));
  const filter = useTransform(facing, (f) => {
    const lit = f > 0 ? 0.22 + 0.78 * Math.pow(f, 1.6) : 0.12;
    return `brightness(${lit.toFixed(3)}) grayscale(${(f > 0.6 ? 0.15 : 0.7).toFixed(2)})`;
  });
  const opacity = useTransform(facing, (f) => (f > 0 ? 1 : 0.55));
  const staticFacing = Math.cos(((base - STEP / 2) * Math.PI) / 180);

  return (
    <motion.div
      className="absolute left-0 top-0 h-[calc(var(--pw)*1.38)] w-[var(--pw)] overflow-hidden bg-graphite shadow-[0_40px_90px_-20px_rgb(0_0_0/0.95)]"
      style={{
        transform: `translate(-50%, -50%) rotateY(${base}deg) translateZ(calc(var(--pw) * ${RADIUS}))`,
        filter: reduce ? `brightness(${staticFacing > 0 ? 0.3 + 0.7 * staticFacing : 0.12})` : filter,
        opacity: reduce ? (staticFacing > 0 ? 1 : 0.55) : opacity,
      }}
    >
      <Image
        src={image.src}
        alt=""
        fill
        draggable={false}
        priority={index < 3}
        sizes="(min-width: 1024px) 24vw, 46vw"
        className="pointer-events-none object-cover [filter:contrast(1.06)_saturate(0.9)]"
        style={{ objectPosition: image.position ?? "50% 30%" }}
      />
      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.14)_0%,transparent_30%,transparent_70%,rgb(0_0_0/0.5)_100%)]" />
      <span aria-hidden className="absolute inset-0 ring-1 ring-inset ring-bone/15" />
    </motion.div>
  );
}
