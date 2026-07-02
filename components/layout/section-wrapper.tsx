import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Sections that pin during their GSAP scroll sequence need full viewport height. */
  fullHeight?: boolean;
}

export function SectionWrapper({ id, children, className, fullHeight = false }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full px-24 py-96 md:px-64 md:py-128",
        fullHeight && "min-h-screen",
        className
      )}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
