import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { site, footer } = portfolioData;

  return (
    <footer className="border-t border-border bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold tracking-tight text-foreground">
              {site.name}
            </p>
            <p className="type-small mt-3 max-w-[36ch] text-muted-foreground">
              {footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {footer.columns.map((column) => (
              <div key={column.heading} className="min-w-0">
                <h2 className="type-mono-label text-muted-foreground">
                  {column.heading}
                </h2>
                <ul className="mt-4 space-y-2">
                  {column.links.map((link) => {
                    const resolvedHref = link.href.startsWith("#")
                      ? `/${link.href}`
                      : link.href;
                    const isInternalRoute = resolvedHref.startsWith("/");
                    return (
                      <li key={link.label} className="min-w-0">
                        {isInternalRoute ? (
                          <Link
                            href={resolvedHref}
                            className="type-small inline-flex min-h-11 max-w-full items-center gap-1 [overflow-wrap:anywhere] text-foreground transition-colors hover:text-primary active:opacity-75"
                          >
                            <span>{link.label}</span>
                          </Link>
                        ) : (
                          <a
                            href={resolvedHref}
                            target={link.external ? "_blank" : undefined}
                            rel={link.external ? "noopener noreferrer" : undefined}
                            aria-label={
                              link.external
                                ? `${link.label} (opens in a new tab)`
                                : undefined
                            }
                            className="type-small inline-flex min-h-11 max-w-full items-center gap-1 [overflow-wrap:anywhere] text-foreground transition-colors hover:text-primary active:opacity-75"
                          >
                            <span>{link.label}</span>
                            {link.external ? (
                              <ArrowUpRight className="size-3.5" aria-hidden="true" />
                            ) : null}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="type-small text-muted-foreground">{footer.copyright}</p>

          <a
            href="#top"
            className="link-underline min-h-11 py-2 text-sm font-medium text-foreground hover:text-primary"
          >
            <span>Back to top</span>
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
