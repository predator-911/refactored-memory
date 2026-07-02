import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassPanelRadius = "button" | "card" | "panel" | "container";

interface GlassPanelProps extends HTMLAttributes<HTMLDivElement> {
  radius?: GlassPanelRadius;
  glow?: "none" | "blue" | "purple";
}

const radiusMap: Record<GlassPanelRadius, string> = {
  button: "rounded-button",
  card: "rounded-card",
  panel: "rounded-panel",
  container: "rounded-container",
};

const glowMap = {
  none: "",
  blue: "shadow-glow",
  purple: "shadow-glow-purple",
};

export const GlassPanel = forwardRef<HTMLDivElement, GlassPanelProps>(
  ({ radius = "card", glow = "none", className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn("glass", radiusMap[radius], glowMap[glow], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassPanel.displayName = "GlassPanel";
