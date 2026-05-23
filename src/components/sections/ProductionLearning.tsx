"use client";

import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  MessageSquare,
  RefreshCw,
  Rocket,
  ThumbsUp,
  Brain,
  TrendingUp,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { motion } from "framer-motion";

const pipeline = [
  { label: "Interaction", icon: MessageSquare },
  { label: "Feedback", icon: ThumbsUp },
  { label: "Memory", icon: Brain },
  { label: "Improvement", icon: TrendingUp },
];

const traditionalCycle = [
  { label: "Deploy", desc: "Ship to prod", icon: Rocket },
  { label: "Eval", desc: "Looks good", icon: CheckCircle2 },
  { label: "OOD Use Case", desc: "Reality hits", icon: BookOpen },
  { label: "1–2 Weeks of Fails", desc: "Users suffer", icon: RefreshCw },
  { label: "Next Deploy", desc: "Finally fix it", icon: Rocket },
];

const whyCards = [
  {
    title: "Learns Between Deployments",
    desc: "Agents improve from real-world usage automatically.",
    icon: TrendingUp,
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20",
  },
  {
    title: "No Manual Retraining",
    desc: "Eliminates expensive and time-consuming retraining cycles.",
    icon: RefreshCw,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  {
    title: "Reality as Classroom",
    desc: "Real interactions become the training environment.",
    icon: BookOpen,
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/20",
  },
  {
    title: "Automatic Improvement",
    desc: "Performance gets better with every interaction.",
    icon: CheckCircle2,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
];

export function ProductionLearning() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeader
          label="Production Learning"
          title="Your Agents Learn Between Deployments"
          description="MindMesh learns from real production interactions. No manual labeling. No retraining. Just continuous improvement."
        />

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Learning pipeline */}
            <GlassCard hover={false}>
              <p className="text-sm md:text-base font-semibold text-purple-400 uppercase tracking-wider mb-6">
                The Learning Pipeline
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
                {pipeline.map((step, i) => (
                  <div key={step.label} className="flex items-center gap-3 md:gap-4">
                    <div className="flex flex-col items-center gap-2 min-w-[90px]">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600/40 to-blue-600/20 border border-purple-500/30 shadow-lg shadow-purple-500/10">
                        <step.icon className="h-6 w-6 text-purple-200" />
                      </div>
                      <span className="text-sm font-medium text-white text-center">
                        {step.label}
                      </span>
                    </div>
                    {i < pipeline.length - 1 && (
                      <ArrowRight className="h-5 w-5 text-purple-500/60 shrink-0 hidden sm:block" />
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Traditional cycle timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 md:p-8"
            >
              <p className="text-xs font-semibold text-orange-400/90 uppercase tracking-wider mb-8 text-center">
                The Traditional Cycle (The Problem)
              </p>
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 md:gap-2">
                {traditionalCycle.map((step, i) => (
                  <div key={step.label} className="flex md:flex-col items-center md:flex-1 gap-4 md:gap-0">
                    <div className="flex md:flex-col items-center text-center flex-1 md:w-full">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800/90 border border-slate-700/50 mb-0 md:mb-3 shrink-0">
                        <step.icon className="h-5 w-5 text-slate-400" />
                      </div>
                      <div className="text-left md:text-center">
                        <p className="text-sm font-medium text-slate-300">{step.label}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                    {i < traditionalCycle.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-slate-600 shrink-0 md:rotate-0 rotate-90 mx-auto" />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Why production learning */}
          <div className="space-y-4">
            <p className="text-sm md:text-base font-semibold text-purple-400 uppercase tracking-wider">
              Why Production Learning Matters
            </p>
            {whyCards.map((card, i) => (
              <GlassCard key={card.title} delay={i * 0.08} className="!p-4">
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border mb-3 ${card.bg}`}
                >
                  <card.icon className={`h-5 w-5 ${card.color}`} />
                </div>
                <h4 className="text-sm font-semibold text-white">{card.title}</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">{card.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
