"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Box,
  Brain,
  GraduationCap,
  Search,
  Settings2,
  Star,
  Workflow,
} from "lucide-react";
import { MemoryStackVisual } from "@/components/visuals/MemoryStackVisual";

const stackLayers = [
  {
    name: "KV Cache",
    icon: GraduationCap,
    iconBg: "bg-blue-500/20 border-blue-500/30",
    iconColor: "text-blue-400",
    description: "Ultra-fast retrieval (inference speed)",
  },
  {
    name: "PIC",
    icon: Brain,
    iconBg: "bg-purple-500/20 border-purple-500/30",
    iconColor: "text-purple-400",
    description: "Precise Importance Calculation",
  },
  {
    name: "LegoLink",
    icon: Star,
    iconBg: "bg-fuchsia-500/20 border-fuchsia-500/30",
    iconColor: "text-fuchsia-400",
    description: "Modular memory connections",
  },
  {
    name: "Vector Store",
    icon: Box,
    iconBg: "bg-emerald-500/20 border-emerald-500/30",
    iconColor: "text-emerald-400",
    description: "Semantic storage & search",
  },
];

const features = [
  {
    icon: Search,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-500/15",
    title: "Semantic Search",
    desc: "Find relevant context instantly",
  },
  {
    icon: Workflow,
    iconColor: "text-blue-400",
    iconBg: "bg-blue-500/15",
    title: "Context Linking",
    desc: "Connect related memories like building blocks",
  },
  {
    icon: Star,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-500/15",
    title: "Importance Scoring",
    desc: "Keep what's important, forget what's not",
  },
  {
    icon: Settings2,
    iconColor: "text-purple-400",
    iconBg: "bg-purple-500/15",
    title: "Auto Optimization",
    desc: "Continuously optimize memory usage",
  },
];

const barHeights = [35, 52, 68, 82, 100];

export function MemoryManagement() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-950/15 via-transparent to-cyan-950/10 pointer-events-none" />
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 xl:grid-cols-[minmax(260px,1fr)_minmax(300px,1.15fr)_minmax(240px,0.85fr)_minmax(200px,0.75fr)] gap-8 xl:gap-6 items-center">
          {/* Left — header, stack list, CTA */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <span className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-3 py-1.5 text-sm md:text-base font-semibold tracking-[0.18em] text-purple-300 uppercase">
                Memory Management
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                Persistent Memory Architecture
              </h2>
              <p className="mt-4 text-sm md:text-base text-slate-400 leading-relaxed max-w-md">
                MindMesh uses an advanced memory stack to store, organize, and retrieve
                knowledge efficiently across all agent executions.
              </p>
            </div>

            <ul className="space-y-5">
              {stackLayers.map((layer, i) => (
                <motion.li
                  key={layer.name}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="flex items-start gap-4"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${layer.iconBg}`}
                    style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.08)" }}
                  >
                    <layer.icon className={`h-5 w-5 ${layer.iconColor}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{layer.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      {layer.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-full border border-purple-500/50 bg-transparent px-5 py-2.5 text-sm font-medium text-purple-300 transition-colors hover:border-purple-400 hover:bg-purple-500/10 hover:text-purple-200"
            >
              Learn more about our memory
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </motion.div>

          {/* Center — 3D stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative order-first xl:order-none"
          >
            <MemoryStackVisual />
          </motion.div>

          {/* Middle — feature card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-5 md:p-6 border border-white/10"
          >
            <ul className="space-y-6">
              {features.map((f, i) => (
                <motion.li
                  key={f.title}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${f.iconBg}`}
                  >
                    <f.icon className={`h-4 w-4 ${f.iconColor}`} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{f.title}</p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{f.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Right — token efficiency */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-card rounded-2xl p-5 md:p-6 border border-purple-500/20 relative overflow-hidden h-full flex flex-col"
          >
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/20 rounded-full blur-2xl" />

            <p className="text-sm md:text-base font-semibold tracking-[0.2em] text-purple-400 uppercase">
              Token Efficiency
            </p>
            <p className="text-xs text-slate-400 mt-3 leading-relaxed">
              Smart memory indexing reduces token usage by
            </p>

            <p
              className="mt-2 text-6xl md:text-7xl font-bold leading-none bg-gradient-to-b from-purple-400 via-purple-500 to-blue-500 bg-clip-text text-transparent"
              style={{ filter: "drop-shadow(0 0 24px rgba(168, 85, 247, 0.35))" }}
            >
              80%
            </p>
            <p className="text-sm font-medium text-purple-400/90 mt-1">Reduction in costs</p>

            {/* Animated bar chart */}
            <div className="mt-auto pt-8 flex items-end justify-between gap-2 h-28">
              {barHeights.map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-purple-600 via-blue-500 to-cyan-400 max-w-10"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.6, ease: "easeOut" }}
                  style={{
                    boxShadow: "0 0 16px rgba(168, 85, 247, 0.35)",
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
