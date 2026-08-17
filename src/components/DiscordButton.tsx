import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DISCORD_INVITE_URL } from "@/lib/constants";

type DiscordButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "outline";
};

export function DiscordButton({ children, className, variant = "primary" }: DiscordButtonProps) {
  return (
    <a
      href={DISCORD_INVITE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300",
        variant === "primary"
          ? "bg-gold text-background gold-glow hover:bg-gold/90"
          : "border border-gold/30 text-gold hover:bg-gold/10 hover:border-gold/50",
        className,
      )}
    >
      {children}
    </a>
  );
}
