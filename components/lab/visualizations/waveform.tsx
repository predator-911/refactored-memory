"use client";

import { motion } from "framer-motion";

interface WaveformProps {
  color: string;
  barCount?: number;
}

export function Waveform({ color, barCount = 32 }: WaveformProps) {
  const bars = Array.from({ length: barCount });

  return (
    <div className="flex h-24 items-center justify-center gap-4">
      {bars.map((_, i) => (
        <motion.div
          key={i}
          className="w-4 rounded-full"
          style={{ backgroundColor: color }}
          initial={{ height: 8 }}
          animate={{ height: [8, 20 + Math.sin(i) * 30, 8] }}
          transition={{
            duration: 1.4 + (i % 5) * 0.15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.04,
          }}
        />
      ))}
    </div>
  );
}
