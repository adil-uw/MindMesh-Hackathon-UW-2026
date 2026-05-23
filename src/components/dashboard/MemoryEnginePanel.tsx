"use client";

import { ArrowRight, Box, Brain, Link2, Zap } from "lucide-react";
import { memoryEngineLayers } from "@/lib/dashboard-mock-data";
import { DashboardCard } from "./DashboardCard";

const icons = { purple: Zap, blue: Brain, green: Link2, orange: Box };
const colorClasses = {
  purple: "bg-purple-500/20 border-purple-500/30 text-purple-400",
  blue: "bg-blue-500/20 border-blue-500/30 text-blue-400",
  green: "bg-emerald-500/20 border-emerald-500/30 text-emerald-400",
  orange: "bg-amber-500/20 border-amber-500/30 text-amber-400",
};

export function MemoryEnginePanel() {
  return (
    <DashboardCard title="Memory Engine" className="h-full">
      <div className="space-y-3">
        {memoryEngineLayers.map((layer) => {
          const Icon = icons[layer.color as keyof typeof icons];
          const colors = colorClasses[layer.color as keyof typeof colorClasses];
          return (
            <div
              key={layer.name}
              className="rounded-xl border border-white/5 bg-slate-900/40 p-3 hover:border-purple-500/20 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${colors}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">{layer.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{layer.description}</p>
                  <p className="text-xs mt-2">
                    <span className="text-slate-500">{layer.metric}: </span>
                    <span className="font-semibold text-white">{layer.value}</span>
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button
        type="button"
        className="mt-4 flex items-center gap-1 text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors"
      >
        View Memory
        <ArrowRight className="h-4 w-4" />
      </button>
    </DashboardCard>
  );
}
