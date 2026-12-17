"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { useMotion } from "../Effects";

/** Animations follow the visitor's choice (Effects.tsx), not only the device's setting. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion={useMotion() === false ? "always" : "never"}>{children}</MotionConfig>;
}

/** True when motion is off. Always `false` during SSR and hydration, so markup matches. */
export function useReducedMotionSafe() {
  return useMotion() === false;
}
