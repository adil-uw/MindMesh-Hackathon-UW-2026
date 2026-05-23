"use client";

import { Bell, ChevronDown, RefreshCw, Settings } from "lucide-react";
import { motion } from "framer-motion";

interface DashboardHeaderProps {
  title: string;
  subtitle: string;
}

export function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
          {title}
        </h1>
        <p className="text-sm text-slate-400 mt-1">{subtitle}</p>
      </motion.div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2 text-sm text-slate-300 hover:border-purple-500/30 transition-colors"
        >
          Last 24 hours
          <ChevronDown className="h-4 w-4 text-slate-500" />
        </button>
        <button
          type="button"
          className="p-2 rounded-xl border border-white/10 bg-slate-900/60 text-slate-400 hover:text-white hover:border-purple-500/30 transition-colors"
          aria-label="Refresh"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="p-2 rounded-xl border border-white/10 bg-slate-900/60 text-slate-400 hover:text-white transition-colors"
          aria-label="Settings"
        >
          <Settings className="h-4 w-4" />
        </button>
        <button
          type="button"
          className="relative p-2 rounded-xl border border-white/10 bg-slate-900/60 text-slate-400 hover:text-white transition-colors"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            3
          </span>
        </button>
      </div>
    </div>
  );
}
