"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  m,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const SPRING = {
  type: "spring" as const,
  stiffness: 260,
  damping: 24,
};

export function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return desktop;
}

interface TitleRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
}

export function TitleReveal({
  text,
  as = "h2",
  className = "",
  immediate = false,
}: TitleRevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });
  const Tag = as;
  const words = text.split(" ");
  const active = immediate || inView;

  if (reduced) {
    return (
      <Tag ref={ref} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
        >
          <m.span
            className="inline-block origin-bottom-left"
            initial={{ y: "110%", rotate: 4, opacity: 0 }}
            animate={
              active
                ? { y: "0%", rotate: 0, opacity: 1 }
                : { y: "110%", rotate: 4, opacity: 0 }
            }
            transition={{
              duration: 0.7,
              delay: active ? Math.min(idx * 0.05, 0.35) : 0,
              ease: EASE,
            }}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </m.span>
        </span>
      ))}
    </Tag>
  );
}

interface TextRevealProps {
  text: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function TextReveal({
  text,
  className = "",
  immediate = false,
  delay = 0,
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });
  const active = immediate || inView;

  return (
    <div ref={ref} className="overflow-hidden">
      <m.p
        className={className}
        initial={reduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
        animate={
          active
            ? { y: "0%", opacity: 1 }
            : reduced
              ? { opacity: 0 }
              : { y: "100%", opacity: 0 }
        }
        transition={{
          duration: 0.6,
          delay: active ? delay : 0,
          ease: EASE,
        }}
      >
        {text}
      </m.p>
    </div>
  );
}

interface EyebrowRevealProps {
  label: string;
  className?: string;
  immediate?: boolean;
}

export function EyebrowReveal({
  label,
  className = "",
  immediate = false,
}: EyebrowRevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });
  const active = immediate || inView;

  return (
    <div ref={ref} className={`inline-flex items-center gap-2.5 ${className}`}>
      <m.span
        aria-hidden="true"
        className="inline-block h-[2px] w-6 origin-left bg-terracotta"
        initial={{ scaleX: 0 }}
        animate={active ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
      />
      <span className="overflow-hidden">
        <m.span
          className="inline-block text-xs font-semibold tracking-[0.04em]"
          initial={reduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
          animate={
            active
              ? { y: "0%", opacity: 1 }
              : reduced
                ? { opacity: 0 }
                : { y: "100%", opacity: 0 }
          }
          transition={{ duration: 0.45, delay: active ? 0.12 : 0, ease: EASE }}
        >
          {label}
        </m.span>
      </span>
    </div>
  );
}

interface PracticeRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
  immediate?: boolean;
  locked?: boolean;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  amount = 0.15,
  immediate = false,
  locked = false,
}: PracticeRevealProps) {
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount });
  const active = immediate || inView || locked;
  const dist = desktop ? 16 : 10;

  return (
    <div ref={ref} className={className}>
      <m.div
        initial={reduced ? { opacity: 0 } : { y: dist, opacity: 0 }}
        animate={
          active
            ? { y: 0, opacity: 1 }
            : reduced
              ? { opacity: 0 }
              : { y: dist, opacity: 0 }
        }
        transition={{
          duration: 0.45,
          delay: active ? delay : 0,
          ease: EASE,
        }}
      >
        {children}
      </m.div>
    </div>
  );
}

interface Scroll3DCardProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export function Scroll3DCard({ children, id, className = "" }: Scroll3DCardProps) {
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 55%"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scaleDesktop = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const yDesktop = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const clipDesktop = useTransform(scrollYProgress, (v) =>
    v >= 0.99
      ? "none"
      : `inset(${(8 * (1 - v)).toFixed(2)}% ${(6 * (1 - v)).toFixed(2)}% ${(8 * (1 - v)).toFixed(2)}% ${(6 * (1 - v)).toFixed(2)}% round 24px)`
  );

  const scaleMobile = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const yMobile = useTransform(scrollYProgress, [0, 1], [48, 0]);

  if (reduced) {
    return (
      <div ref={ref} id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} id={id} style={desktop ? { perspective: "1200px" } : undefined}>
      <m.div
        className={className}
        style={
          desktop
            ? {
                rotateX,
                scale: scaleDesktop,
                y: yDesktop,
                clipPath: clipDesktop,
                transformStyle: "preserve-3d",
              }
            : {
                scale: scaleMobile,
                y: yMobile,
              }
        }
      >
        {children}
      </m.div>
    </div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight-card ${className}`}
    >
      <div className="spotlight-glow" aria-hidden="true" />
      <div className="spotlight-border" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

interface MotionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  magnetic?: boolean;
  children: React.ReactNode;
}

export function MotionButton({
  magnetic = false,
  disabled = false,
  className = "",
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: MotionButtonProps) {
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const btnRef = useRef<HTMLButtonElement>(null);

  function handleMove(e: React.PointerEvent<HTMLButtonElement>) {
    onPointerMove?.(e);
    if (!magnetic || disabled || reduced || !desktop || !btnRef.current || e.pointerType !== "mouse") {
      return;
    }
    const rect = btnRef.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    const clampedX = Math.max(-6, Math.min(6, dx));
    const clampedY = Math.max(-6, Math.min(6, dy));
    btnRef.current.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
  }

  function handleLeave(e: React.PointerEvent<HTMLButtonElement>) {
    onPointerLeave?.(e);
    if (btnRef.current) {
      btnRef.current.style.transform = "";
    }
  }

  if (disabled || reduced) {
    return (
      <button ref={btnRef} disabled={disabled} className={className} {...rest}>
        {children}
      </button>
    );
  }

  return (
    <m.button
      ref={btnRef}
      disabled={disabled}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={SPRING}
      className={`btn-shine ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </m.button>
  );
}

export function RollingNumber({
  value,
  className = "",
}: {
  value: string | number;
  className?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={`tabular-nums ${className}`}>{value}</span>;
  }

  return (
    <span className={`relative inline-flex overflow-hidden tabular-nums ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={String(value)}
          initial={{ y: "60%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-60%", opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE }}
          className="inline-block"
        >
          {value}
        </m.span>
      </AnimatePresence>
    </span>
  );
}
