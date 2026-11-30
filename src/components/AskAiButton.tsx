"use client";

import { Sparkles } from "lucide-react";
import { Button } from "./ui";
import { useChatPanel } from "./ChatProvider";

/** Opens the shared floating chat from anywhere on the page. */
export function AskAiButton({
  variant = "secondary",
  className = "",
  children = "Ask the AI",
}: {
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  children?: React.ReactNode;
}) {
  const { openPanel } = useChatPanel();
  return (
    <Button
      variant={variant}
      className={className}
      onClick={openPanel}
      aria-haspopup="dialog"
    >
      <Sparkles className="size-4" aria-hidden /> {children}
    </Button>
  );
}
