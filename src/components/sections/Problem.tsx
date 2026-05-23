"use client";

import { AlertTriangle, RefreshCw, ShieldAlert } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const problems = [
  {
    icon: AlertTriangle,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/10 border-red-500/20",
    title: "Eval suites can't predict real users.",
    description:
      "Carefully crafted test cases miss the edge cases that real users hit every day.",
  },
  {
    icon: RefreshCw,
    iconColor: "text-orange-400",
    iconBg: "bg-orange-500/10 border-orange-500/20",
    title: "Deploys happen every 1–2 weeks.",
    description:
      "Traditional ML cycles are too slow for the fast-moving pace of production issues.",
  },
  {
    icon: ShieldAlert,
    iconColor: "text-red-400",
    iconBg: "bg-red-500/10 border-red-500/20",
    title: "Agents fail silently in production.",
    description:
      "Users experience poor performance while teams wait weeks to identify and fix issues.",
  },
];

export function Problem() {
  return (
    <section id="product" className="relative pt-8 pb-16 md:pt-10 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeader
          label="The Problem With Current AI Agents"
          className="!mb-6"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((item, i) => (
            <GlassCard key={item.title} delay={i * 0.1}>
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border mb-5 ${item.iconBg}`}
              >
                <item.icon className={`h-6 w-6 ${item.iconColor}`} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
