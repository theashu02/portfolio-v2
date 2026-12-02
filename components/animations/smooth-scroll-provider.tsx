"use client";

import { MotionConfig } from "motion/react";

/**
 * Provides global Motion reduced-motion policy without scroll-jacking RAF loops.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">{children}</div>
    </MotionConfig>
  );
}
