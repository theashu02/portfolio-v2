"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ResumePrintButton() {
  return (
    <Button
      type="button"
      variant="default"
      onClick={() => window.print()}
    >
      <Printer className="size-4" aria-hidden="true" />
      <span>Save / Print PDF</span>
    </Button>
  );
}
