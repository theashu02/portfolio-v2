"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Unable to send message right now.");
      }

      setSubmittedName(values.name);
      form.reset();
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email directly."
      );
    }
  }

  if (submittedName) {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-none border border-border-dark bg-surface-dark p-6 sm:p-8"
      >
        <span className="flex size-12 items-center justify-center rounded-none bg-secondary-accent text-secondary-accent-foreground">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </span>
        <h3 className="font-heading text-2xl font-bold text-foreground-on-dark">
          Message received, {submittedName}.
        </h3>
        <p className="text-sm leading-relaxed text-muted-on-dark sm:text-base">
          Thanks for reaching out. Your note passed validation and has been logged
          — expect a reply within one business day.
        </p>
        <Button
          type="button"
          variant="cyan"
          onClick={() => setSubmittedName(null)}
          className="mt-2"
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        noValidate
        className="space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground-on-dark">Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Saurabh Verma"
                    autoComplete="name"
                    className="border-border-dark bg-surface-dark text-foreground-on-dark placeholder:text-muted-on-dark focus-visible:ring-secondary-accent"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-foreground-on-dark">Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="saurabh@company.com"
                    autoComplete="email"
                    className="border-border-dark bg-surface-dark text-foreground-on-dark placeholder:text-muted-on-dark focus-visible:ring-secondary-accent"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground-on-dark">Topic</FormLabel>
              <FormControl>
                <Input
                  placeholder="Staff Frontend / Systems Role or Architecture Review"
                  className="border-border-dark bg-surface-dark text-foreground-on-dark placeholder:text-muted-on-dark focus-visible:ring-secondary-accent"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-foreground-on-dark">Message</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Share your timeline, team context, or technical challenge..."
                  className="border-border-dark bg-surface-dark text-foreground-on-dark placeholder:text-muted-on-dark focus-visible:ring-secondary-accent"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {serverError ? (
          <p role="alert" className="text-sm font-medium text-secondary-accent">
            {serverError}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="cyan"
          size="xl"
          disabled={form.formState.isSubmitting}
          className="pill-cta w-full sm:w-auto"
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight className="pill-arrow size-4" aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
