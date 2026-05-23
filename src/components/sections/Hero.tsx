"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { BrainVisual } from "@/components/visuals/BrainVisual";

const trustedBy = ["Cursor", "Vercel", "Cohere", "Replit", "Perplexity", "Glean"];

const floatingCards = [
  { label: "Memory", text: "Remembers what matters", position: "top-4 -left-4 md:top-8 md:-left-8" },
  { label: "Learning", text: "Learns from every interaction", position: "top-4 -right-4 md:top-12 md:-right-12" },
  { label: "Adaptation", text: "Adapts behavior over time", position: "bottom-16 -left-6 md:bottom-20 md:-left-10" },
  { label: "Improvement", text: "Continuously gets better", position: "bottom-8 -right-4 md:bottom-12 md:-right-8" },
];

export function Hero() {
  return (
    <section className="relative pt-28 pb-10 md:pt-32 md:pb-14 overflow-hidden">
      <div className="absolute inset-0 bg-mesh grid-pattern pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 mb-6">
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              <span className="text-sm md:text-base font-semibold tracking-wider text-purple-300 uppercase">
                AI Memory Infrastructure
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-white mb-6">
              Persistent Memory.
              <br />
              Production Learning.
              <br />
              <span className="gradient-text">Smarter Agents.</span>
            </h1>

            <p className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
              MindMesh gives AI agents long-term memory and learns from real-world
              interactions — so they remember, adapt, and improve between deployments.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <Link href="/dashboard">
                <Button showArrow>View Dashboard</Button>
              </Link>
              <Link href="/how-it-works">
                <Button variant="secondary">See How It Works</Button>
              </Link>
            </div>

            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-4">
                Trusted by AI teams building the future
              </p>
              <div className="flex flex-wrap gap-6 md:gap-10 items-center">
                {trustedBy.map((name) => (
                  <span
                    key={name}
                    className="text-sm font-semibold text-slate-600 hover:text-slate-400 transition-colors"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end min-h-[320px] md:min-h-[380px]"
          >
            <div className="relative w-full max-w-lg aspect-square">
              <BrainVisual />

              {floatingCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className={`absolute ${card.position} z-10 hidden sm:block`}
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
                    className="glass-card rounded-xl px-3 py-2.5 md:px-4 md:py-3 max-w-[180px] shadow-lg shadow-purple-500/10"
                  >
                    <p className="text-[10px] md:text-xs font-semibold text-purple-400 uppercase tracking-wide">
                      {card.label}
                    </p>
                    <p className="text-[11px] md:text-xs text-slate-300 mt-0.5 leading-snug">
                      {card.text}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="sm:hidden mt-8 grid grid-cols-2 gap-3">
          {floatingCards.map((card) => (
            <div key={card.label} className="glass-card rounded-xl p-3">
              <p className="text-xs font-semibold text-purple-400">{card.label}</p>
              <p className="text-xs text-slate-400 mt-1">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
