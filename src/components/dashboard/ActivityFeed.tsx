"use client";

import {
  ArrowRight,
  Brain,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { activityFeed } from "@/lib/dashboard-mock-data";
import { DashboardCard } from "./DashboardCard";

const typeStyles = {
  learning: { icon: Sparkles, color: "text-purple-400 bg-purple-500/15" },
  memory: { icon: Brain, color: "text-blue-400 bg-blue-500/15" },
  optimization: { icon: Zap, color: "text-cyan-400 bg-cyan-500/15" },
  agent: { icon: Brain, color: "text-emerald-400 bg-emerald-500/15" },
  security: { icon: Shield, color: "text-amber-400 bg-amber-500/15" },
};

export function ActivityFeed() {
  return (
    <DashboardCard
      title="Live Activity Feed"
      action={
        <button
          type="button"
          className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-0.5"
        >
          View all <ArrowRight className="h-3 w-3" />
        </button>
      }
      className="h-full"
    >
      <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
        {activityFeed.map((event, i) => {
          const style = typeStyles[event.type as keyof typeof typeStyles];
          const Icon = style.icon;
          return (
            <div
              key={i}
              className="flex gap-3 rounded-xl border border-white/5 bg-slate-900/30 p-3 hover:border-white/10 transition-colors"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${style.color}`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-white">{event.title}</p>
                  <span className="text-[10px] text-slate-500 shrink-0">
                    {event.time}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {event.message}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardCard>
  );
}
