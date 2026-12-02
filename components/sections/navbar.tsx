"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Download, Menu } from "lucide-react";
import { cn } from "cn";
import { portfolioData } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { site, navigation } = portfolioData;
  const isPdfFile = site.resumeUrl.toLowerCase().endsWith(".pdf");

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 border-b border-border bg-surface transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isScrolled ? "opacity-100" : "opacity-0"
        )}
      />
      <div className="relative mx-auto flex h-18 max-w-[1280px] items-center justify-between gap-4 px-6 md:px-10 lg:px-12">
        <Link
          href="/#top"
          className="inline-flex min-h-11 items-center text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          {site.name}
        </Link>

        <div className="flex items-center gap-2 lg:gap-6">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 lg:flex"
          >
            {navigation.links.map((item) => (
              <Link
                key={item.href}
                href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                className="link-underline inline-flex min-h-11 items-center py-2 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}

            {isPdfFile ? (
              <a
                href={site.resumeUrl}
                download
                className="link-underline inline-flex min-h-11 items-center py-2 text-sm font-medium whitespace-nowrap text-foreground hover:text-primary"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            ) : (
              <Link
                href={site.resumeUrl}
                className="link-underline inline-flex min-h-11 items-center py-2 text-sm font-medium whitespace-nowrap text-foreground hover:text-primary"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </Link>
            )}

            <Link
              href={
                navigation.cta.href.startsWith("#")
                  ? `/${navigation.cta.href}`
                  : navigation.cta.href
              }
              className="link-underline inline-flex min-h-11 items-center py-2 text-sm font-medium text-primary"
            >
              <span>{navigation.cta.label}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </nav>

          <ThemeToggle />

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="lg:hidden"
                />
              }
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs sm:max-w-sm">
              <SheetHeader className="text-left">
                <SheetTitle>{site.name}</SheetTitle>
                <SheetDescription className="type-mono-label pt-1">
                  {site.location}
                </SheetDescription>
              </SheetHeader>

              <Separator />

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col divide-y divide-border px-6"
              >
                {navigation.links.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={
                      <Link
                        href={
                          item.href.startsWith("#") ? `/${item.href}` : item.href
                        }
                        className="flex min-h-12 items-center justify-between py-3 text-base font-medium text-foreground transition-colors hover:text-primary"
                      />
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className="size-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </SheetClose>
                ))}
              </nav>

              <SheetFooter>
                <SheetClose
                  render={
                    isPdfFile ? (
                      <a
                        href={site.resumeUrl}
                        download
                        className="inline-flex min-h-11 w-full items-center justify-between border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
                      />
                    ) : (
                      <Link
                        href={site.resumeUrl}
                        className="inline-flex min-h-11 w-full items-center justify-between border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
                      />
                    )
                  }
                >
                  <span>Download Resume</span>
                  <Download className="size-4" aria-hidden="true" />
                </SheetClose>

                <SheetClose
                  render={
                    <Link
                      href={
                        navigation.cta.href.startsWith("#")
                          ? `/${navigation.cta.href}`
                          : navigation.cta.href
                      }
                      className="inline-flex min-h-11 w-full items-center justify-between border border-border bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
                    />
                  }
                >
                  <span>{navigation.cta.label}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
