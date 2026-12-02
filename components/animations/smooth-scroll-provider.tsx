"use client";

import dynamic from "next/dynamic";
import { MotionConfig } from "motion/react";

const LenisScroller = dynamic(
  () => import("./lenis-scroller").then((mod) => mod.LenisScroller),
  { ssr: false }
);

/**
 * Provides global Motion reduced-motion policy and lazy-loaded Lenis smooth scrolling.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <LenisScroller />
      <div className="flex min-h-screen flex-col">{children}</div>
    </MotionConfig>
  );
}
