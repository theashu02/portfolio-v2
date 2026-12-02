import type { ColdCardTone } from "@/data/portfolio";

const TONE_SURFACE_CLASSES: Record<ColdCardTone, string> = {
  sky: "bg-card-sky border-border",
  teal: "bg-card-teal border-border",
  indigo: "bg-card-indigo border-border",
  blue: "bg-card-blue border-border",
};

/**
 * Returns the flat cold-palette background and border utility classes
 * for a given semantic card tone.
 */
export function getToneSurfaceClass(tone: ColdCardTone): string {
  return TONE_SURFACE_CLASSES[tone];
}
