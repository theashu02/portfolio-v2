import { cn } from "cn";

interface SectionHeaderProps {
  indexLabel?: string;
  eyebrow: string;
  heading: string;
  headingId?: string;
  subheading?: string;
  className?: string;
}

export function SectionHeader({
  indexLabel,
  eyebrow,
  heading,
  headingId,
  subheading,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <span className="type-mono-label text-muted-foreground">
        {indexLabel ? `${indexLabel} / ${eyebrow}` : eyebrow}
      </span>
      <h2 id={headingId} className="type-h2 text-foreground">
        {heading}
      </h2>
      {subheading ? (
        <p className="type-small max-w-[38ch] text-muted-foreground">
          {subheading}
        </p>
      ) : null}
    </div>
  );
}
