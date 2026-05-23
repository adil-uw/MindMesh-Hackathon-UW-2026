"use client";

import { motion } from "framer-motion";
import { DashboardHeader } from "./DashboardHeader";

interface PlaceholderTabProps {
  title: string;
  subtitle: string;
}

export function PlaceholderTab({ title, subtitle }: PlaceholderTabProps) {
  return (
    <>
      <DashboardHeader title={title} subtitle={subtitle} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl border border-white/10 p-12 text-center"
      >
        <p className="text-slate-400 max-w-md mx-auto">
          {title} observability and controls — mock panel for hackathon demo.
          Connect your agents to see live {title.toLowerCase()} metrics here.
        </p>
      </motion.div>
    </>
  );
}
