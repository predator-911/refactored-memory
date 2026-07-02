"use client";

import { motion } from "framer-motion";

interface ContainerAssemblyProps {
  color: string;
}

export function ContainerAssembly({ color }: ContainerAssemblyProps) {
  const blocks = Array.from({ length: 6 });

  return (
    <div className="grid grid-cols-3 gap-8 justify-items-center">
      {blocks.map((_, i) => (
        <motion.div
          key={i}
          className="h-32 w-full max-w-[64px] rounded-button border"
          style={{ borderColor: `${color}55`, backgroundColor: `${color}15` }}
          initial={{ opacity: 0, y: 16, rotate: -4 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, type: "spring", stiffness: 180, damping: 14 }}
        />
      ))}
    </div>
  );
}
