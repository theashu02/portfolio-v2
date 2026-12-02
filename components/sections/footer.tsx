import { ArrowUp, ArrowUpRight } from "lucide-react";
import { cn } from "cn";
import { portfolioData } from "@/data/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const { site, footer } = portfolioData;

  return (
    <footer className="border-t border-border-dark bg-surface-dark-alt pt-20 pb-12 text-foreground-on-dark">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-3 rounded-none py-1 pr-2"
            >
              <span className="flex size-10 items-center justify-center rounded-none bg-primary font-heading text-sm font-bold text-primary-foreground">
                {site.monogram}
              </span>
              <span className="font-heading text-lg font-bold tracking-tight">
                {site.name}
              </span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-on-dark">
              {footer.tagline}
            </p>

            <p className="mt-4 inline-flex items-center gap-2 rounded-none border border-border-dark bg-surface-dark px-3.5 py-1.5 text-xs font-medium text-muted-on-dark">
              <span className="size-2 rounded-none bg-secondary-accent" aria-hidden="true" />
              {site.availability}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footer.columns.map((column) => (
              <div key={column.heading}>
                <h2 className="font-heading text-sm font-bold tracking-tight text-foreground-on-dark">
                  {column.heading}
                </h2>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1 text-sm text-muted-on-dark transition-colors hover:text-secondary-accent"
                      >
                        <span>{link.label}</span>
                        {link.external ? (
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-12 bg-border-dark" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-on-dark sm:text-sm">
            {footer.copyright}
          </p>

          <a
            href="#top"
            className={cn(
              buttonVariants({ variant: "outline-dark", size: "sm" }),
              "pill-cta"
            )}
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
