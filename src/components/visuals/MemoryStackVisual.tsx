"use client";

import { motion } from "framer-motion";

/** Isometric slab: top face + left + right edges */
function IsoSlab({
  x,
  y,
  w,
  h,
  topColor,
  leftColor,
  rightColor,
  label,
  delay,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  topColor: string;
  leftColor: string;
  rightColor: string;
  label: string;
  delay: number;
}) {
  const depth = 14;
  const skew = 0.5;
  const top = `${x},${y} ${x + w},${y} ${x + w + depth * skew},${y - depth} ${x + depth * skew},${y - depth}`;
  const left = `${x},${y} ${x + depth * skew},${y - depth} ${x + depth * skew},${y - depth + h} ${x},${y + h}`;
  const right = `${x + w},${y} ${x + w + depth * skew},${y - depth} ${x + w + depth * skew},${y - depth + h} ${x + w},${y + h}`;

  return (
    <motion.g
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <polygon points={left} fill={leftColor} opacity="0.9" />
      <polygon points={right} fill={rightColor} opacity="0.85" />
      <polygon points={top} fill={topColor} stroke="rgba(255,255,255,0.25)" strokeWidth="0.5" />
      {/* Surface detail lines */}
      <line x1={x + 12} y1={y - depth + 8} x2={x + w - 8} y2={y - depth + 8} stroke="rgba(255,255,255,0.15)" strokeWidth="0.5" />
      <line x1={x + 12} y1={y - depth + 14} x2={x + w - 24} y2={y - depth + 14} stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
      <text
        x={x + w - 6}
        y={y - depth + h - 4}
        textAnchor="end"
        fill="rgba(255,255,255,0.85)"
        fontSize="15"
        fontWeight="600"
        fontFamily="var(--font-geist-sans), system-ui, sans-serif"
      >
        {label}
      </text>
    </motion.g>
  );
}

export function MemoryStackVisual() {
  return (
    <div className="relative w-full min-h-[400px] flex items-center justify-center py-4">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl" />
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-8 h-40 bg-gradient-to-b from-purple-300/60 via-purple-500/20 to-transparent blur-md" />

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 w-full max-w-md"
      >
        <svg viewBox="0 0 360 320" className="w-full h-auto drop-shadow-2xl" aria-hidden>
          <defs>
            <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.15" />
            </linearGradient>
            <filter id="slabGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Circuit web */}
          <g opacity="0.45">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1="180"
                  y1="160"
                  x2={180 + Math.cos(rad) * 130}
                  y2={160 + Math.sin(rad) * 100}
                  stroke="url(#circuitGrad)"
                  strokeWidth="0.6"
                />
              );
            })}
            <ellipse cx="180" cy="160" rx="90" ry="70" fill="none" stroke="#6366f1" strokeWidth="0.5" opacity="0.3" />
            {[
              [100, 120], [260, 130], [80, 200], [280, 190], [180, 80], [180, 250],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="2.5" fill="#a855f7" opacity="0.7" />
            ))}
          </g>

          <g filter="url(#slabGlow)">
            <IsoSlab
              x={70}
              y={200}
              w={180}
              h={28}
              topColor="#34d399"
              leftColor="#059669"
              rightColor="#047857"
              label="Vector Store"
              delay={0.45}
            />
            <IsoSlab
              x={78}
              y={165}
              w={180}
              h={28}
              topColor="#22d3ee"
              leftColor="#0891b2"
              rightColor="#0e7490"
              label="LegoLink"
              delay={0.3}
            />
            <IsoSlab
              x={86}
              y={130}
              w={180}
              h={28}
              topColor="#60a5fa"
              leftColor="#2563eb"
              rightColor="#1d4ed8"
              label="PIC"
              delay={0.15}
            />
            <IsoSlab
              x={94}
              y={95}
              w={180}
              h={28}
              topColor="#c084fc"
              leftColor="#7c3aed"
              rightColor="#6d28d9"
              label="KV Cache"
              delay={0}
            />
          </g>
        </svg>
      </motion.div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-12 bg-cyan-500/15 blur-2xl rounded-full" />
    </div>
  );
}
