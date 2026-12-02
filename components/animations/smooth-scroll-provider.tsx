"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";

/**
 * Provides global Motion reduced-motion policy and lightweight domAnimation features.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col">{children}</div>
      </MotionConfig>
    </LazyMotion>
  );
}
