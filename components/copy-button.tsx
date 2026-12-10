"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function CopyButton({
  text,
  label,
  copiedMessage,
  variant = "default",
}: {
  /** 비우면 지금 보고 있는 페이지 주소를 복사한다. */
  text?: string;
  label: string;
  copiedMessage: string;
  variant?: "default" | "outline";
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text ?? window.location.href);
      setCopied(true);
      toast.success(copiedMessage);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("복사하지 못했어요. 주소를 직접 선택해서 복사해 주세요.");
    }
  }

  return (
    <Button type="button" size="lg" variant={variant} onClick={copy}>
      {copied ? (
        <CheckIcon data-icon="inline-start" />
      ) : (
        <CopyIcon data-icon="inline-start" />
      )}
      {label}
    </Button>
  );
}
