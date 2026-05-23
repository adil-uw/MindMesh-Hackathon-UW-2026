"use client";

import { motion } from "framer-motion";

const nodes: [number, number][] = [
  [120, 140], [180, 120], [240, 150], [280, 190], [100, 200],
  [160, 180], [200, 200], [240, 160], [220, 200], [130, 260],
  [200, 240], [270, 260], [150, 220], [250, 220], [180, 280],
  [220, 280], [200, 300], [160, 300], [240, 300],
];

const connections: [number, number, number, number][] = [
  [120, 140, 180, 120], [180, 120, 240, 150], [240, 150, 280, 190],
  [100, 200, 160, 180], [160, 180, 200, 200], [200, 200, 240, 160],
  [200, 200, 220, 200], [220, 200, 280, 190], [130, 260, 200, 240],
  [200, 240, 270, 260], [150, 220, 200, 200], [250, 220, 200, 200],
  [180, 280, 200, 250], [200, 250, 220, 280], [160, 160, 200, 200],
  [120, 140, 160, 180], [240, 150, 200, 200], [100, 200, 130, 260],
];

export function BrainVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600/30 via-blue-600/20 to-cyan-500/10 blur-3xl scale-90" />

      <svg
        viewBox="0 0 400 400"
        className="w-full h-full max-w-[420px] drop-shadow-2xl"
        aria-hidden
      >
        <defs>
          <radialGradient id="brainGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="nodeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="200" cy="200" rx="160" ry="150" fill="url(#brainGlow)" />

        <path
          d="M200 60 C120 60 70 120 70 190 C70 250 100 300 140 330 C160 345 180 350 200 350 C220 350 240 345 260 330 C300 300 330 250 330 190 C330 120 280 60 200 60 Z"
          fill="none"
          stroke="url(#nodeGrad)"
          strokeWidth="1.5"
          opacity="0.6"
        />

        {connections.map(([x1, y1, x2, y2], i) => (
          <line
            key={`line-${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#818cf8"
            strokeWidth="0.6"
            opacity="0.35"
          />
        ))}

        {nodes.map(([cx, cy], i) => (
          <circle
            key={`node-${i}`}
            cx={cx}
            cy={cy}
            r={i % 3 === 0 ? 5 : 3.5}
            fill="url(#nodeGrad)"
            filter="url(#glow)"
            opacity={0.7 + (i % 5) * 0.06}
          />
        ))}
      </svg>

      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-2xl shadow-purple-500/50 border border-white/20">
          <span className="text-3xl md:text-4xl font-bold text-white">M</span>
        </div>
      </motion.div>
    </div>
  );
}
