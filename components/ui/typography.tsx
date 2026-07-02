import { type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  as?: ElementType;
  size?: "hero" | "section";
  className?: string;
  children: ReactNode;
}

export function Heading({ as: Tag = "h2", size = "section", className, children }: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-display font-medium text-text-primary text-balance",
        size === "hero" ? "text-hero" : "text-section-heading",
        className
      )}
    >
      {children}
    </Tag>
  );
}

interface TextProps {
  as?: ElementType;
  variant?: "body" | "caption";
  tone?: "primary" | "secondary" | "muted";
  className?: string;
  children: ReactNode;
}

export function Text({ as: Tag = "p", variant = "body", tone = "secondary", className, children }: TextProps) {
  const toneClass = {
    primary: "text-text-primary",
    secondary: "text-text-secondary",
    muted: "text-text-muted",
  }[tone];

  return (
    <Tag className={cn(variant === "body" ? "text-body" : "text-caption", toneClass, className)}>
      {children}
    </Tag>
  );
}
