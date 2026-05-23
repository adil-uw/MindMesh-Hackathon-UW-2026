"use client";

import { DashboardHeader } from "./DashboardHeader";
import { KPICards } from "./KPICards";
import { MemoryEnginePanel } from "./MemoryEnginePanel";
import { LiveMemoryGraph } from "./LiveMemoryGraph";
import { ActivityFeed } from "./ActivityFeed";
import { BottomWidgets } from "./BottomWidgets";
import { DashboardCard } from "./DashboardCard";

export function OverviewPage() {
  return (
    <>
      <DashboardHeader
        title="Overview"
        subtitle="Real-time intelligence layer for your AI agents"
      />
      <KPICards />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-3">
          <MemoryEnginePanel />
        </div>
        <div className="xl:col-span-6">
          <DashboardCard title="Live Memory Graph" className="h-full min-h-[480px]">
            <LiveMemoryGraph />
          </DashboardCard>
        </div>
        <div className="xl:col-span-3">
          <ActivityFeed />
        </div>
      </div>

      <BottomWidgets />
    </>
  );
}
