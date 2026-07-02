import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  active?: boolean;
}

export function Badge({ active = false, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-button px-16 py-8 text-caption font-medium transition-colors duration-200",
        active
          ? "bg-accent-blue/15 text-accent-blue border border-accent-blue/40"
          : "bg-white/[0.04] text-text-muted border border-transparent hover:border-glass-border",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
