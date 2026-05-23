"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label: string;
  title?: string;
  description?: string;
  className?: string;
  centered?: boolean;
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  centered = true,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={cn(
        "mb-8 md:mb-10",
        centered && "text-center max-w-3xl mx-auto",
        className
      )}
    >
      <p className="text-sm md:text-base font-semibold tracking-[0.2em] text-purple-400 uppercase mb-4">
        {label}
      </p>
      {title ? (
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
          {title}
        </h2>
      ) : null}
      {description ? (
        <p className="text-base md:text-lg text-slate-400 leading-relaxed">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
