"use client";

import { motion } from "framer-motion";
import { Activity, ArrowDown } from "lucide-react";
import { agentPerformance, systemHealth } from "@/lib/dashboard-mock-data";
import { DashboardCard } from "./DashboardCard";

export function BottomWidgets() {
  return (
    <div className="grid md:grid-cols-3 gap-4 mt-4">
      {/* System Health */}
      <DashboardCard title="System Health">
        <div className="space-y-3">
          {systemHealth.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between rounded-lg bg-slate-900/40 px-3 py-2 border border-white/5"
            >
              <div>
                <p className="text-sm font-medium text-white">{item.name}</p>
                <p className="text-xs text-emerald-400">{item.status}</p>
              </div>
              <p className="text-sm font-semibold text-slate-300">{item.uptime}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 h-16 relative overflow-hidden rounded-lg bg-slate-900/50 border border-white/5">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 200 60">
            <motion.path
              d="M0,40 Q25,20 50,35 T100,25 T150,40 T200,15"
              fill="none"
              stroke="url(#waveGrad)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2 }}
            />
            <defs>
              <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <Activity className="absolute bottom-2 right-2 h-4 w-4 text-purple-400/50" />
        </div>
      </DashboardCard>

      {/* Token Efficiency */}
      <DashboardCard title="Token Efficiency">
        <div className="flex items-end justify-center gap-6 h-44 pt-2">
          <div className="flex flex-col items-center flex-1 h-36 justify-end">
            <motion.div
              className="w-full max-w-[72px] rounded-t-lg bg-gradient-to-t from-slate-700 to-slate-600 border border-white/10"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
            <p className="text-[10px] text-slate-500 mt-2 text-center">Without MindMesh</p>
            <p className="text-xs font-semibold text-slate-400 mt-0.5">132.4M</p>
          </div>

          <div className="flex flex-col items-center justify-center pb-12 shrink-0">
            <div className="flex items-center gap-1 text-emerald-400 font-bold text-lg">
              <ArrowDown className="h-5 w-5" />
              80%
            </div>
            <p className="text-[10px] text-slate-500">Reduction</p>
          </div>

          <div className="flex flex-col items-center flex-1 h-36 justify-end">
            <motion.div
              className="w-full max-w-[72px] rounded-t-lg bg-gradient-to-t from-purple-600 via-blue-500 to-cyan-400 shadow-lg shadow-purple-500/30"
              initial={{ height: 0 }}
              whileInView={{ height: "36%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            />
            <p className="text-[10px] text-slate-500 mt-2 text-center">With MindMesh</p>
            <p className="text-xs font-semibold text-cyan-400 mt-0.5">26.8M</p>
          </div>
        </div>
      </DashboardCard>

      {/* Agent Performance */}
      <DashboardCard title="Top Agent Performance">
        <div className="space-y-4">
          {agentPerformance.map((agent, i) => (
            <div key={agent.name}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-slate-300">{agent.name}</span>
                <span className="font-semibold text-white">{agent.score}%</span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-purple-600 to-cyan-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${agent.score}%` }}
                  transition={{ duration: 0.8, delay: 0.1 * i }}
                />
              </div>
            </div>
          ))}
        </div>
      </DashboardCard>
    </div>
  );
}
