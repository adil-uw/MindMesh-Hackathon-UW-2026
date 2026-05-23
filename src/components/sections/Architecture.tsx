"use client";

import {
  ArrowRight,
  Bot,
  Code2,
  Headphones,
  LayoutGrid,
  Lock,
  Server,
  Sparkles,
  Brain,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

const applications = [
  { label: "AI IDEs", icon: Code2 },
  { label: "Copilots", icon: Headphones },
  { label: "Agents", icon: Bot },
  { label: "Apps", icon: LayoutGrid },
];

const platformLayers = [
  {
    title: "Ingestion Layer",
    desc: "Collects interaction data",
    icon: Server,
  },
  {
    title: "Memory Engine",
    desc: "Stores and retrieves context",
    icon: Brain,
  },
  {
    title: "Learning Engine",
    desc: "Learns from feedback",
    icon: Sparkles,
  },
  {
    title: "Optimization Layer",
    desc: "Improves context and efficiency",
    icon: LayoutGrid,
  },
];

const providers = ["OpenAI", "Anthropic", "Llama", "Mistral", "Your Model"];

const securityItems = [
  "Encryption",
  "Access Control",
  "Audit Logs",
  "Compliance",
];

export function Architecture() {
  return (
    <section id="architecture" className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/10 via-transparent to-purple-950/10 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeader
          label="Explore Architecture"
          title="Built for Performance. Designed for Intelligence."
          description="A modern, modular architecture that plugs into your AI stack and scales with you."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-[1fr_auto_2fr_auto_1fr] gap-4 lg:gap-6 items-stretch"
        >
          {/* Your Applications */}
          <GlassCard className="flex flex-col" hover={false}>
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <LayoutGrid className="h-4 w-4 text-cyan-400" />
              Your Applications
            </h3>
            <ul className="space-y-3 flex-1">
              {applications.map((app) => (
                <li
                  key={app.label}
                  className="flex items-center gap-3 rounded-lg bg-slate-900/50 px-3 py-2.5 border border-slate-700/30"
                >
                  <app.icon className="h-4 w-4 text-slate-400" />
                  <span className="text-sm text-slate-300">{app.label}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <div className="hidden lg:flex items-center justify-center">
            <ArrowRight className="h-6 w-6 text-purple-500/60" />
          </div>

          {/* MindMesh Platform */}
          <GlassCard className="neon-border relative" hover={false}>
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-purple-500/20 via-blue-500/10 to-cyan-500/10 blur-sm -z-10" />
            <h3 className="text-center text-base font-bold text-white mb-6">
              <span className="gradient-text">MindMesh</span> Platform
            </h3>

            <div className="grid sm:grid-cols-2 gap-3 mb-4">
              {platformLayers.map((layer) => (
                <div
                  key={layer.title}
                  className="rounded-xl border border-purple-500/20 bg-slate-900/60 p-4 hover:border-purple-500/40 transition-colors"
                >
                  <layer.icon className="h-5 w-5 text-purple-400 mb-2" />
                  <p className="text-sm font-semibold text-white">{layer.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{layer.desc}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-cyan-500/20 bg-slate-900/40 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="h-5 w-5 text-cyan-400" />
                <p className="text-sm font-semibold text-white">
                  Security & Governance
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {securityItems.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-3 py-1.5 text-xs text-slate-300 border border-slate-700/40"
                  >
                    <Lock className="h-3 w-3 text-slate-500" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>

          <div className="hidden lg:flex items-center justify-center">
            <ArrowRight className="h-6 w-6 text-purple-500/60" />
          </div>

          {/* Model Providers */}
          <GlassCard className="flex flex-col" hover={false}>
            <h3 className="text-sm font-semibold text-white mb-4">
              Model Providers
            </h3>
            <ul className="space-y-3 flex-1">
              {providers.map((name) => (
                <li
                  key={name}
                  className="flex items-center gap-3 rounded-lg bg-slate-900/50 px-3 py-2.5 border border-slate-700/30"
                >
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
                    {name.charAt(0)}
                  </div>
                  <span className="text-sm text-slate-300">{name}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>

        {/* Mobile arrows */}
        <div className="lg:hidden flex justify-center py-4">
          <ArrowRight className="h-5 w-5 text-purple-500/50 rotate-90" />
        </div>

        <div className="text-center mt-12">
          <Link href="/architecture">
            <Button showArrow>Explore Architecture</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
