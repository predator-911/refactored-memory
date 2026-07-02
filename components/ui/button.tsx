"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "glass" | "ghost";
type ButtonSize = "md" | "lg";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

// Three distinct interaction styles, matching the hero spec's request that
// "Enter the System", "Explore AI Lab", and "Download Resume" each feel
// different: primary = solid gradient + lift, glass = translucent panel,
// ghost = text-only, minimal.
const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-accent-blue to-accent-purple text-white shadow-glow hover:shadow-[0_0_60px_rgba(79,140,255,0.35)]",
  glass: "glass text-text-primary hover:border-accent-blue/40",
  ghost: "bg-transparent text-text-secondary hover:text-text-primary",
};

const sizeStyles: Record<ButtonSize, string> = {
  md: "px-24 py-16 text-caption",
  lg: "px-32 py-16 text-body",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center gap-8 rounded-button font-medium",
          "transition-colors duration-300 will-change-transform",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.97, y: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
