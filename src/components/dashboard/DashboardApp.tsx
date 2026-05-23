"use client";

import { useState } from "react";
import { Brain, Menu, X } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { DashboardTab, sidebarNav } from "@/lib/dashboard-mock-data";
import { Sidebar } from "./Sidebar";
import { OverviewPage } from "./OverviewPage";
import { PlaceholderTab } from "./PlaceholderTab";
import {
  LayoutDashboard,
  Layers,
  Network,
  Settings,
  Sparkles,
} from "lucide-react";

const tabContent: Record<
  DashboardTab,
  { title: string; subtitle: string }
> = {
  overview: {
    title: "Overview",
    subtitle: "Real-time intelligence layer for your AI agents",
  },
  memory: {
    title: "Memory",
    subtitle: "Persistent memory orchestration across all agents",
  },
  learning: {
    title: "Learning",
    subtitle: "Production learning events and adaptation metrics",
  },
  architecture: {
    title: "Architecture",
    subtitle: "Platform topology and integration health",
  },
  settings: {
    title: "Settings",
    subtitle: "Organization, API keys, and governance policies",
  },
};

const mobileIcons = {
  overview: LayoutDashboard,
  memory: Layers,
  learning: Sparkles,
  architecture: Network,
  settings: Settings,
};

export function DashboardApp() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 border-b border-white/5 bg-slate-950/90 backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-blue-600">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold text-white">MindMesh</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileNav(!mobileNav)}
            className="p-2 text-slate-300"
            aria-label="Menu"
          >
            {mobileNav ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {mobileNav && (
          <div className="lg:hidden border-b border-white/5 bg-slate-950 p-3 flex flex-wrap gap-2">
            {sidebarNav.map((item) => {
              const Icon = mobileIcons[item.id];
              if (item.id === "architecture") {
                return (
                  <Link
                    key={item.id}
                    href="/architecture"
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-400 bg-white/5 hover:text-white"
                    onClick={() => setMobileNav(false)}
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
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileNav(false);
                  }}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm",
                    activeTab === item.id
                      ? "bg-purple-600/30 text-white"
                      : "text-slate-400 bg-white/5"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none fixed" />
          <div className="relative max-w-[1600px] mx-auto">
            {activeTab === "overview" ? (
              <OverviewPage />
            ) : (
              <PlaceholderTab
                title={tabContent[activeTab].title}
                subtitle={tabContent[activeTab].subtitle}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
