import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="pt-36 pb-28 md:pt-48 md:pb-40"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="type-mono-label text-primary">404 / Not Found</p>
          </div>

          <div className="lg:col-span-8">
            <h1 id="not-found-heading" className="type-h1 text-foreground">
              This page does not exist.
            </h1>
            <p className="type-body mt-4 text-muted-foreground">
              The route you requested could not be located. Return to the main
              portfolio or browse selected case studies below.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-8">
              <Link
                href="/"
                className="link-underline min-h-11 py-2 text-base font-medium text-primary"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>

              <Link
                href="/#projects"
                className="link-underline min-h-11 py-2 text-base font-medium text-foreground"
              >
                <span>Selected Work</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
