"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Reveals its direct <RevealItem> children in sequence, once, as the block enters. */
export function Reveal({
  children,
  className,
  delay = 0,
  stagger = 0.075,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "div" | "section" | "ul" | "ol" | "header";
}) {
  const Comp = motion[as];
  const variants: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  return (
    <Comp
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  y = 18,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  as?: "div" | "li" | "p" | "h1" | "h2" | "h3" | "span" | "figure";
}) {
  const Comp = motion[as];
  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };
  return (
    <Comp className={`reveal ${className ?? ""}`} variants={variants}>
      {children}
    </Comp>
  );
}
