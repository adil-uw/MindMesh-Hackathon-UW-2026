"use client";

import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { kpiMetrics } from "@/lib/dashboard-mock-data";
import { MiniSparkline } from "./MiniSparkline";

const colors = ["#a855f7", "#3b82f6", "#22d3ee", "#10b981", "#8b5cf6", "#6366f1"];

export function KPICards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-6">
      {kpiMetrics.map((kpi, i) => (
        <motion.div
          key={kpi.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="glass-card rounded-xl p-3 border border-white/[0.08] hover:border-purple-500/20 transition-colors"
        >
          <p className="text-[10px] text-slate-500 uppercase tracking-wide truncate">
            {kpi.label}
          </p>
          <p className="text-lg md:text-xl font-bold text-white mt-1">{kpi.value}</p>
          <div className="flex items-center justify-between mt-2 gap-1">
            <span className="inline-flex items-center gap-0.5 text-[10px] font-medium text-emerald-400">
              <TrendingUp className="h-3 w-3" />
              {kpi.change}
            </span>
            <MiniSparkline data={kpi.trend} color={colors[i % colors.length]} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
