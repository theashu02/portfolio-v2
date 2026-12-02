"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactForm = dynamic(
  () => import("./contact-form").then((mod) => mod.ContactForm),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-5 py-2" aria-busy="true">
        <div className="h-11 rounded-[4px] border border-border bg-background" />
        <div className="h-11 rounded-[4px] border border-border bg-background" />
        <div className="h-32 rounded-[4px] border border-border bg-background" />
        <div className="h-11 w-40 rounded-[4px] border border-border bg-background" />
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
    <div className="mt-8 flex flex-col items-start gap-4">
      <a
        href={`mailto:${email}`}
        className="link-underline min-h-11 py-2 text-lg font-medium text-primary sm:text-xl"
      >
        <span>{email}</span>
        <ArrowUpRight className="arrow-shift size-4" aria-hidden="true" />
      </a>

      <Button
        type="button"
        variant="outline"
        size="default"
        onClick={copyEmail}
        aria-label="Copy email address to clipboard"
      >
        {copied ? (
          <>
            <Check className="size-4 text-primary" aria-hidden="true" />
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
