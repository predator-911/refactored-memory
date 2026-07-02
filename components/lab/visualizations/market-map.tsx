"use client";

import { motion } from "framer-motion";

interface MarketMapProps {
  color: string;
  secondaryColor: string;
}

const BAR_HEIGHTS = [40, 70, 55, 90, 35, 65, 50];

export function MarketMap({ color, secondaryColor }: MarketMapProps) {
  return (
    <div className="flex h-[120px] items-end justify-center gap-8">
      {BAR_HEIGHTS.map((h, i) => (
        <motion.div
          key={i}
          className="w-16 rounded-t-button"
          style={{
            background: `linear-gradient(to top, ${color}, ${secondaryColor})`,
          }}
          initial={{ height: 0 }}
          whileInView={{ height: h }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, type: "spring", stiffness: 100, damping: 15 }}
        />
      ))}
    </div>
  );
}
