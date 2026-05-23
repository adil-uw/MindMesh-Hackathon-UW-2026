"use client";

import {
  Code2,
  HeadphonesIcon,
  Building2,
  Landmark,
  HeartPulse,
  FlaskConical,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

const useCases = [
  {
    title: "AI IDEs & Dev Tools",
    description: "Smarter copilots with persistent context.",
    icon: Code2,
    gradient: "from-purple-500/20 to-blue-500/10",
  },
  {
    title: "Customer Support",
    description: "Resolve faster with memory across tickets.",
    icon: HeadphonesIcon,
    gradient: "from-blue-500/20 to-cyan-500/10",
  },
  {
    title: "Enterprise Assistants",
    description: "Internal knowledge at everyone's fingertips.",
    icon: Building2,
    gradient: "from-cyan-500/20 to-teal-500/10",
  },
  {
    title: "Finance",
    description: "Fraud detection and risk intelligence.",
    icon: Landmark,
    gradient: "from-amber-500/20 to-orange-500/10",
  },
  {
    title: "Healthcare",
    description: "Better decisions with longitudinal memory.",
    icon: HeartPulse,
    gradient: "from-rose-500/20 to-pink-500/10",
  },
  {
    title: "Research",
    description: "Accelerate discovery with knowledge reuse.",
    icon: FlaskConical,
    gradient: "from-emerald-500/20 to-green-500/10",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeader
          label="Built For Every Industry"
          title="Powering AI Agents Across Industries"
          description="MindMesh integrates into any AI product — from developer tools to enterprise assistants."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((item, i) => (
            <GlassCard key={item.title} delay={i * 0.08}>
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} border border-white/10 mb-4`}
              >
                <item.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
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
