"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Check, Copy, Mail } from "lucide-react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";

const ContactForm = dynamic(
  () => import("./contact-form").then((mod) => mod.ContactForm),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-4 py-4" aria-busy="true">
        <div className="h-12 rounded-none bg-surface-dark" />
        <div className="h-12 rounded-none bg-surface-dark" />
        <div className="h-32 rounded-none bg-surface-dark" />
        <div className="h-12 w-44 rounded-none bg-surface-dark" />
      </div>
    ),
  }
);

export function ContactActions({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-8 flex flex-wrap items-center gap-3.5">
      <a
        href={`mailto:${email}`}
        className={cn(
          buttonVariants({ variant: "default", size: "xl" }),
          "pill-cta"
        )}
      >
        <Mail className="size-4" aria-hidden="true" />
        <span>{email}</span>
      </a>

      <Button
        type="button"
        variant="outline-dark"
        size="xl"
        onClick={copyEmail}
        aria-label="Copy email address to clipboard"
      >
        {copied ? (
          <>
            <Check className="size-4 text-secondary-accent" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="size-4" aria-hidden="true" />
            <span>Copy Email</span>
          </>
        )}
      </Button>
    </div>
  );
}

export function LazyContactForm() {
  return <ContactForm />;
}
