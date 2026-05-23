"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Brain,
  Building2,
  Code2,
  Database,
  FlaskConical,
  Headphones,
  MessageSquare,
  ThumbsUp,
  TrendingUp,
  User,
} from "lucide-react";

/** Step 1 — data ingestion portal */
export function CaptureVisual() {
  const inputs = [
    { Icon: User, x: "15%", y: "20%", delay: 0 },
    { Icon: Code2, x: "75%", y: "15%", delay: 0.2 },
    { Icon: Database, x: "80%", y: "55%", delay: 0.4 },
    { Icon: Activity, x: "20%", y: "60%", delay: 0.6 },
  ];

  return (
    <div className="relative h-44 w-full">
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-cyan-500/30 blur-xl rounded-full" />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-2 border-cyan-400/60 bg-cyan-500/20 shadow-[0_0_30px_rgba(34,211,238,0.5)]" />

      {inputs.map(({ Icon, x, y, delay }, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: x, top: y }}
          animate={{ y: [0, 12, 0], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.5, repeat: Infinity, delay }}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-300">
            <Icon className="h-4 w-4" />
          </div>
          <svg className="absolute top-full left-1/2 w-px h-12 -translate-x-1/2 overflow-visible" aria-hidden>
            <motion.line
              x1="0"
              y1="0"
              x2="0"
              y2="48"
              stroke="#22d3ee"
              strokeWidth="1"
              strokeDasharray="4 4"
              animate={{ strokeDashoffset: [0, -16] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{
                filter: "drop-shadow(0 0 4px #22d3ee)",
                transform: `rotate(${20 - i * 12}deg)`,
                transformOrigin: "top",
              }}
            />
          </svg>
        </motion.div>
      ))}

      <div
        className="absolute inset-x-0 bottom-0 h-16 opacity-30"
        style={{
          background:
            "linear-gradient(transparent, rgba(34,211,238,0.15)), repeating-linear-gradient(90deg, rgba(34,211,238,0.1) 0px, rgba(34,211,238,0.1) 1px, transparent 1px, transparent 20px)",
          transform: "perspective(200px) rotateX(60deg)",
        }}
      />
    </div>
  );
}

/** Step 2 — memory stack (emphasized) */
const memoryBlocks = [
  { label: "KV Cache", color: "from-purple-400 to-purple-600" },
  { label: "PIC", color: "from-violet-400 to-violet-600" },
  { label: "LegoLink", color: "from-fuchsia-400 to-fuchsia-600" },
  { label: "Vector Memory", color: "from-indigo-400 to-indigo-600" },
];

export function MemoryStackVisual() {
  return (
    <div className="relative h-48 w-full flex flex-col items-center justify-end pb-2">
      <div className="absolute bottom-8 w-32 h-4 bg-purple-500/40 blur-xl rounded-full" />
      <div className="relative flex flex-col-reverse items-center gap-1.5 w-full max-w-[140px]">
        {memoryBlocks.map((block, i) => (
          <motion.div
            key={block.label}
            className={`w-full h-9 rounded-md bg-gradient-to-r ${block.color} border border-white/20 flex items-center justify-center shadow-lg`}
            style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.35)" }}
            animate={{
              opacity: [0.85, 1, 0.85],
              scale: [1, 1.02, 1],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
          >
            <span className="text-[10px] font-semibold text-white/95 tracking-wide">
              {block.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/** Step 3 — learning loop */
const loopSteps = [
  { label: "Interaction", icon: MessageSquare },
  { label: "Feedback", icon: ThumbsUp },
  { label: "Learning", icon: Brain },
  { label: "Improvement", icon: TrendingUp },
];

export function LearningLoopVisual() {
  return (
    <div className="relative h-44 w-full flex items-center justify-center">
      <motion.div
        className="absolute w-20 h-20 rounded-full bg-pink-500/20 border border-pink-400/40 flex items-center justify-center"
        animate={{ boxShadow: ["0 0 20px rgba(236,72,153,0.3)", "0 0 40px rgba(236,72,153,0.5)", "0 0 20px rgba(236,72,153,0.3)"] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <Brain className="h-8 w-8 text-pink-400" />
      </motion.div>

      {loopSteps.map((step, i) => {
        const angle = (i / 4) * Math.PI * 2 - Math.PI / 2;
        const cx = 50 + Math.cos(angle) * 38;
        const cy = 50 + Math.sin(angle) * 38;
        return (
          <motion.div
            key={step.label}
            className="absolute flex flex-col items-center gap-0.5"
            style={{ left: `${cx}%`, top: `${cy}%`, transform: "translate(-50%, -50%)" }}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-pink-500/20 border border-pink-400/30">
              <step.icon className="h-3.5 w-3.5 text-pink-300" />
            </div>
            <span className="text-[9px] text-pink-200/80 font-medium">{step.label}</span>
          </motion.div>
        );
      })}

      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
        <circle
          cx="50%"
          cy="50%"
          r="32%"
          fill="none"
          stroke="rgba(236,72,153,0.25)"
          strokeWidth="1"
          strokeDasharray="6 4"
        />
      </svg>
    </div>
  );
}

/** Step 4 — hub and spoke */
const systems = [
  { label: "AI IDE", icon: Code2, pos: "top-[8%] left-[12%]" },
  { label: "Support Agent", icon: Headphones, pos: "top-[8%] right-[8%]" },
  { label: "Enterprise Assistant", icon: Building2, pos: "bottom-[18%] left-[8%]" },
  { label: "Research Copilot", icon: FlaskConical, pos: "bottom-[18%] right-[6%]" },
];

export function OrchestrationVisual() {
  return (
    <div className="relative h-44 w-full">
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 border border-white/20 shadow-lg shadow-cyan-500/30"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <span className="text-xl font-bold text-white">M</span>
      </motion.div>

      {systems.map((sys, i) => (
        <motion.div
          key={sys.label}
          className={`absolute ${sys.pos} flex flex-col items-center gap-1`}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/15 border border-cyan-400/30">
            <sys.icon className="h-4 w-4 text-cyan-300" />
          </div>
          <span className="text-[9px] text-cyan-200/70 text-center max-w-[72px] leading-tight">
            {sys.label}
          </span>
        </motion.div>
      ))}

      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
        {systems.map((_, i) => (
          <motion.line
            key={i}
            x1="50%"
            y1="50%"
            x2={i === 0 ? "22%" : i === 1 ? "78%" : i === 2 ? "18%" : "82%"}
            y2={i < 2 ? "22%" : "72%"}
            stroke="rgba(34,211,238,0.25)"
            strokeWidth="1"
            strokeDasharray="4 4"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </svg>

      <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[9px] text-cyan-400/60 font-medium whitespace-nowrap">
        MindMesh Core
      </p>
    </div>
  );
}
