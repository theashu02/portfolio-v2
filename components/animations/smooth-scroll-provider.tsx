"use client";

import { LazyMotion, MotionConfig } from "motion/react";

const loadMotionFeatures = () =>
  import("motion/react").then((mod) => mod.domAnimation);

/**
 * Provides global Motion reduced-motion policy and async domAnimation features
 * so the animation engine is split out of the critical initial JS bundle.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-screen flex-col">{children}</div>
      </MotionConfig>
    </LazyMotion>
  );
}
