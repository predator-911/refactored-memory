"use client";

import { motion } from "framer-motion";

interface NetworkGraphProps {
  color: string;
  nodeCount?: number;
}

export function NetworkGraph({ color, nodeCount = 7 }: NetworkGraphProps) {
  const nodes = Array.from({ length: nodeCount }, (_, i) => {
    const angle = (i / nodeCount) * Math.PI * 2;
    return { x: 50 + Math.cos(angle) * 38, y: 50 + Math.sin(angle) * 38 };
  });

  return (
    <svg viewBox="0 0 100 100" className="mx-auto h-[200px] w-[200px]">
      {nodes.map((node, i) =>
        nodes.slice(i + 1).map((other, j) => (
          <motion.line
            key={`${i}-${j}`}
            x1={node.x}
            y1={node.y}
            x2={other.x}
            y2={other.y}
            stroke={color}
            strokeWidth={0.3}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.25 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1 }}
          />
        ))
      )}
      <motion.circle
        cx={50}
        cy={50}
        r={4}
        fill={color}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200 }}
      />
      {nodes.map((node, i) => (
        <motion.circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={2.5}
          fill={color}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, type: "spring", stiffness: 200 }}
        />
      ))}
    </svg>
  );
}
