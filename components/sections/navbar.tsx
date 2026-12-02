"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "cn";
import { portfolioData } from "@/data/portfolio";
import { Button, buttonVariants } from "@/components/ui/button";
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
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);

      if (shouldReduceMotion) {
        setIsHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      if (currentY > 140 && currentY > lastScrollY.current + 6) {
        setIsHidden(true);
      } else if (currentY < lastScrollY.current - 6 || currentY <= 40) {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [shouldReduceMotion]);

  const { site, navigation } = portfolioData;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-transform transition-colors duration-300",
        isScrolled
          ? "border-border bg-background dark:border-border-dark dark:bg-surface-dark"
          : "border-transparent bg-transparent",
        isHidden && !sheetOpen ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex items-center gap-3 rounded-none py-1 pr-2 text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${site.name} — Back to top`}
        >
          <span className="flex size-9 items-center justify-center rounded-none bg-primary font-heading text-sm font-bold text-primary-foreground">
            {site.monogram}
          </span>
          <span className="font-heading text-base font-bold tracking-tight sm:text-lg">
            {site.name}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigation.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-none px-4 py-2 text-sm font-medium text-muted-text transition-colors hover:bg-surface-alt hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href={navigation.cta.href}
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "pill-cta hidden sm:inline-flex"
            )}
          >
            {navigation.cta.label}
            <ArrowRight className="pill-arrow size-4" aria-hidden="true" />
          </a>

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="rounded-none lg:hidden"
                />
              }
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-xs sm:max-w-sm">
              <SheetHeader className="text-left">
                <SheetTitle className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-none bg-primary text-xs font-bold text-primary-foreground">
                    {site.monogram}
                  </span>
                  {site.name}
                </SheetTitle>
                <SheetDescription>{site.role}</SheetDescription>
              </SheetHeader>

              <Separator />

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1 p-6"
              >
                {navigation.links.map((item) => (
                  <SheetClose
                    key={item.href}
                    render={
                      <a
                        href={item.href}
                        className="flex items-center justify-between rounded-none px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-surface-alt"
                      />
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className="size-4 text-muted-text"
                      aria-hidden="true"
                    />
                  </SheetClose>
                ))}
              </nav>

              <SheetFooter>
                <SheetClose
                  render={
                    <a
                      href={navigation.cta.href}
                      className={cn(
                        buttonVariants({ variant: "default", size: "lg" }),
                        "pill-cta w-full"
                      )}
                    />
                  }
                >
                  {navigation.cta.label}
                  <ArrowRight className="pill-arrow size-4" aria-hidden="true" />
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
