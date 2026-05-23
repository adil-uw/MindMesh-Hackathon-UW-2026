"use client";

import {
  Brain,
  ChevronDown,
  LayoutDashboard,
  Layers,
  Network,
  Settings,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { DashboardTab, sidebarNav } from "@/lib/dashboard-mock-data";

const iconMap = {
  overview: LayoutDashboard,
  memory: Layers,
  learning: Sparkles,
  architecture: Network,
  settings: Settings,
};

interface SidebarProps {
  activeTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-white/5 bg-slate-950/80 backdrop-blur-xl h-screen sticky top-0">
      <div className="p-4 border-b border-white/5">
        <Link href="/" className="flex items-center gap-2 mb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg shadow-purple-500/30">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-white">MindMesh</span>
        </Link>

        <button
          type="button"
          className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-slate-900/60 px-3 py-2.5 text-sm text-slate-300 hover:border-purple-500/30 transition-colors"
        >
          <span className="font-medium text-white">Acme Corp</span>
          <ChevronDown className="h-4 w-4 text-slate-500" />
        </button>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {sidebarNav.map((item) => {
          const Icon = iconMap[item.id];
          const isActive = activeTab === item.id;

          if (item.id === "architecture") {
            return (
              <Link
                key={item.id}
                href="/architecture"
                className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-gradient-to-r from-purple-600/30 to-blue-600/20 text-white border border-purple-500/30 shadow-lg shadow-purple-500/10"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className={cn("h-4 w-4", isActive && "text-purple-300")} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 space-y-4 border-t border-white/5">
        <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-3">
          <p className="text-[10px] uppercase tracking-wider text-purple-400 font-semibold">
            Plan
          </p>
          <p className="text-sm font-semibold text-white mt-1">Enterprise</p>
          <p className="text-xs text-slate-500 mt-0.5">Renews Mar 15, 2026</p>
          <button
            type="button"
            className="mt-3 w-full rounded-lg border border-purple-500/30 py-1.5 text-xs font-medium text-purple-300 hover:bg-purple-500/10 transition-colors"
          >
            Manage Plan
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-xs font-bold text-white">
            AM
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-white truncate">Arjun Mehta</p>
            <p className="text-xs text-slate-500">Admin</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
