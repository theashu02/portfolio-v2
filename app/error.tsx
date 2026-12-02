"use client";

import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section
      aria-labelledby="error-heading"
      className="pt-36 pb-28 md:pt-48 md:pb-40"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="type-mono-label text-primary">Error / Recovery</p>
          </div>

          <div className="lg:col-span-8">
            <h1 id="error-heading" className="type-h1 text-foreground">
              Something went wrong loading this view.
            </h1>
            <p className="type-body mt-4 text-muted-foreground">
              An unexpected error occurred. You can retry rendering the view or
              return to the main page.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button type="button" variant="default" onClick={() => reset()}>
                <RotateCcw className="size-4" aria-hidden="true" />
                <span>Try again</span>
              </Button>

              <Link
                href="/"
                className="link-underline min-h-11 py-2 text-base font-medium text-foreground"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
