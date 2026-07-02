"use client";

import { motion } from "framer-motion";

interface FlowDiagramProps {
  steps: string[];
  color: string;
}

export function FlowDiagram({ steps, color }: FlowDiagramProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      {steps.map((step, i) => (
        <div key={step} className="flex items-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, type: "spring", stiffness: 150 }}
            className="rounded-button border px-16 py-8 text-caption"
            style={{ borderColor: `${color}55`, color }}
          >
            {step}
          </motion.div>
          {i < steps.length - 1 && (
            <motion.span
              initial={{ opacity: 0, x: -4 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 + 0.06 }}
              className="text-text-muted"
            >
              &rarr;
            </motion.span>
          )}
        </div>
      ))}
    </div>
  );
}
