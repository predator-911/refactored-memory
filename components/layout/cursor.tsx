"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useUIStore } from "@/lib/store";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const variantSize: Record<string, number> = {
  default: 10,
  link: 40,
  project: 56,
  text: 4,
};

export function Cursor() {
  const cursorVariant = useUIStore((s) => s.cursorVariant);
  const reducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    // Only activate on devices with a real pointer (desktop/trackpad).
    // Touch devices keep their native cursor entirely.
    const query = window.matchMedia("(pointer: fine)");
    setIsFinePointer(query.matches);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  useEffect(() => {
    const shouldHide = isFinePointer && !reducedMotion;
    document.body.style.cursor = shouldHide ? "none" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion) return null;

  const size = variantSize[cursorVariant] ?? variantSize.default;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[999] rounded-full mix-blend-difference bg-white"
      style={{
        x: springX,
        y: springY,
        width: size,
        height: size,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{ width: size, height: size }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    />
  );
}
