"use client";

import dynamic from "next/dynamic";
import { MotionConfig, motion, useReducedMotion } from "motion/react";

const LenisScroller = dynamic(
  () => import("./lenis-scroller").then((mod) => mod.LenisScroller),
  { ssr: false }
);

/**
 * Provides global Motion reduced-motion policy, lazy-loaded Lenis smooth scrolling,
 * and a subtle initial page-load opacity transition.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <LenisScroller />
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: "easeOut" }}
        className="flex min-h-screen flex-col"
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
