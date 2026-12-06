"use client";

import { MotionConfig } from "motion/react";

/** Honours prefers-reduced-motion for every motion component below. */
export function Motion({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
