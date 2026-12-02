import { cn } from "cn";

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  headingId?: string;
  subheading?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  headingId,
  subheading,
  align = "left",
  tone = "light",
  className,
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        isCenter ? "mx-auto max-w-3xl items-center text-center" : "max-w-3xl",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex w-fit items-center rounded-full border px-3.5 py-1 text-xs font-semibold tracking-tight",
          isDark
            ? "border-border-dark bg-surface-dark-alt text-secondary-accent"
            : "border-border bg-surface-alt text-primary dark:bg-card-blue"
        )}
      >
        {eyebrow}
      </span>
      <h2
        id={headingId}
        className={cn(
          "font-heading text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.05] font-bold tracking-[-0.03em]",
          isDark ? "text-foreground-on-dark" : "text-foreground"
        )}
      >
        {heading}
      </h2>
      {subheading ? (
        <p
          className={cn(
            "text-base leading-relaxed md:text-lg",
            isDark ? "text-muted-on-dark" : "text-muted-text"
          )}
        >
          {subheading}
        </p>
      ) : null}
    </div>
  );
}
