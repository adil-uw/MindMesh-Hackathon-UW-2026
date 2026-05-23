"use client";

import { motion } from "framer-motion";
import { ArrowDown, Database, Gauge, Sparkles, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CaptureVisual,
  LearningLoopVisual,
  MemoryStackVisual,
  OrchestrationVisual,
} from "./how-it-works/StepVisuals";

const steps = [
  {
    num: 1,
    title: "Capture Interactions",
    description:
      "MindMesh captures user interactions, workflows, and agent activity across AI systems in real time.",
    tags: ["User Activity", "API Events", "Workflow Signals"],
    accent: "cyan",
    border: "border-cyan-500/30 hover:border-cyan-400/50",
    glow: "hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]",
    badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
    titleColor: "text-cyan-300",
    Visual: CaptureVisual,
    emphasized: false,
  },
  {
    num: 2,
    title: "Build Persistent Memory",
    description:
      "Interactions are transformed into reusable memory structures optimized for fast retrieval and long-term reuse.",
    tags: ["Fast Retrieval", "Reusable Context", "Semantic Memory"],
    accent: "purple",
    border: "border-purple-500/40 hover:border-purple-400/60",
    glow: "hover:shadow-[0_0_50px_rgba(168,85,247,0.2)]",
    badge: "bg-purple-500/25 text-purple-200 border-purple-500/50",
    titleColor: "text-purple-300",
    Visual: MemoryStackVisual,
    emphasized: true,
  },
  {
    num: 3,
    title: "Learn From Production",
    description:
      "MindMesh continuously improves from real-world interactions, corrections, and successful workflows.",
    tags: ["Reinforced Memory", "Learned Pattern", "Optimized Retrieval"],
    accent: "pink",
    border: "border-pink-500/30 hover:border-pink-400/50",
    glow: "hover:shadow-[0_0_40px_rgba(236,72,153,0.15)]",
    badge: "bg-pink-500/20 text-pink-300 border-pink-500/40",
    titleColor: "text-pink-300",
    Visual: LearningLoopVisual,
    emphasized: true,
  },
  {
    num: 4,
    title: "Power Smarter AI Agents",
    description:
      "AI systems respond faster, reuse context intelligently, and improve continuously across deployments.",
    tags: ["Faster Responses", "Lower Token Usage", "Persistent Intelligence"],
    accent: "emerald",
    border: "border-emerald-500/30 hover:border-emerald-400/50",
    glow: "hover:shadow-[0_0_40px_rgba(16,185,129,0.15)]",
    badge: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    titleColor: "text-emerald-300",
    Visual: OrchestrationVisual,
    emphasized: false,
  },
];

const metrics = [
  {
    value: "80%",
    label: "Lower Token Usage",
    sub: "Smarter memory, fewer tokens",
    icon: ArrowDown,
    color: "text-cyan-400",
    iconBg: "bg-cyan-500/15 border-cyan-500/30",
  },
  {
    value: "3x",
    label: "Faster Context Retrieval",
    sub: "Get the right context instantly",
    icon: Gauge,
    color: "text-purple-400",
    iconBg: "bg-purple-500/15 border-purple-500/30",
  },
  {
    value: "24/7",
    label: "Continuous Production Learning",
    sub: "Learning from real usage 24/7",
    icon: Zap,
    color: "text-pink-400",
    iconBg: "bg-pink-500/15 border-pink-500/30",
  },
  {
    value: "Persistent",
    label: "Cross-Session Memory",
    sub: "Never forget what matters",
    icon: Database,
    color: "text-emerald-400",
    iconBg: "bg-emerald-500/15 border-emerald-500/30",
  },
];

function Connector({ vertical = false }: { vertical?: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center shrink-0",
        vertical ? "py-2" : "px-1 md:px-2 hidden lg:flex"
      )}
    >
      <div className={cn("relative", vertical ? "h-10 w-px" : "w-8 md:w-12 h-px")}>
        <motion.div
          className={cn(
            "absolute inset-0 bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 rounded-full",
            vertical && "bg-gradient-to-b"
          )}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className={cn(
            "absolute rounded-full bg-white shadow-[0_0_8px_white]",
            vertical ? "left-1/2 -translate-x-1/2 w-1.5 h-1.5" : "top-1/2 -translate-y-1/2 w-1.5 h-1.5"
          )}
          animate={vertical ? { top: ["0%", "100%", "0%"] } : { left: ["0%", "100%", "0%"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 md:py-32 overflow-hidden scroll-mt-24"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-white/20"
            style={{
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
            }}
            animate={{ opacity: [0.1, 0.5, 0.1], y: [0, -20, 0] }}
            transition={{
              duration: 3 + (i % 5),
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-500/10 px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span className="text-sm md:text-base font-semibold tracking-[0.15em] text-purple-300 uppercase">
              How It Works
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            How{" "}
            <span className="gradient-text">MindMesh</span> Powers Smarter AI
            Agents
          </h2>

          <p className="mt-5 text-base md:text-lg text-slate-400 leading-relaxed">
            MindMesh continuously captures, organizes, and improves AI memory
            across{" "}
            <span className="text-cyan-400/90">real-world interactions</span>.
          </p>
        </motion.div>

        {/* Pipeline — desktop horizontal */}
        <div className="hidden lg:flex items-stretch gap-0">
          {steps.map((step, i) => (
            <div key={step.num} className="flex items-stretch flex-1 min-w-0">
              <PipelineCard step={step} index={i} />
              {i < steps.length - 1 && <Connector />}
            </div>
          ))}
        </div>

        {/* Pipeline — mobile vertical */}
        <div className="lg:hidden space-y-0">
          {steps.map((step, i) => (
            <div key={step.num}>
              <PipelineCard step={step} index={i} />
              {i < steps.length - 1 && <Connector vertical />}
            </div>
          ))}
        </div>

        {/* Bottom metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 md:mt-16 glass-card rounded-2xl border border-white/10 overflow-hidden"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="p-6 md:p-8 text-center hover:bg-white/[0.02] transition-colors group"
              >
                <div
                  className={cn(
                    "inline-flex h-11 w-11 items-center justify-center rounded-xl border mb-4 mx-auto transition-shadow group-hover:shadow-lg",
                    m.iconBg
                  )}
                >
                  <m.icon className={cn("h-5 w-5", m.color)} />
                </div>
                <p className={cn("text-3xl md:text-4xl font-bold", m.color)}>
                  {m.value}
                </p>
                <p className="text-sm font-semibold text-white mt-2">{m.label}</p>
                <p className="text-xs text-slate-500 mt-1">{m.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PipelineCard({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  const Visual = step.Visual;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className={cn(
        "flex-1 min-w-0 glass-card rounded-2xl p-5 border transition-all duration-300",
        step.border,
        step.glow,
        step.emphasized && "lg:scale-[1.02] lg:z-10 ring-1 ring-purple-500/20"
      )}
    >
      <div className="flex items-start gap-3 mb-3">
        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-bold",
            step.badge
          )}
        >
          {step.num}
        </span>
        <div className="min-w-0">
          <h3 className={cn("text-base font-bold leading-snug", step.titleColor)}>
            {step.title}
          </h3>
        </div>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed mb-4 line-clamp-3">
        {step.description}
      </p>

      <div className="rounded-xl bg-slate-950/50 border border-white/5 p-3 mb-4 min-h-[180px] flex items-center">
        <Visual />
      </div>

      <div className="flex flex-wrap gap-1.5">
        {step.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-slate-400"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
