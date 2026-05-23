"use client";

import { motion } from "framer-motion";
import { graphClusters } from "@/lib/dashboard-mock-data";

type NodeDef = { id: string; x: number; y: number; r: number; color: string; cluster: string };

const nodes: NodeDef[] = [
  // User interactions - purple cluster (left)
  { id: "u1", x: 80, y: 120, r: 5, color: "#a855f7", cluster: "user" },
  { id: "u2", x: 60, y: 160, r: 4, color: "#c084fc", cluster: "user" },
  { id: "u3", x: 100, y: 200, r: 6, color: "#a855f7", cluster: "user" },
  { id: "u4", x: 70, y: 240, r: 4, color: "#9333ea", cluster: "user" },
  { id: "u5", x: 120, y: 280, r: 5, color: "#a855f7", cluster: "user" },
  // Agent memories - blue (top-right)
  { id: "a1", x: 220, y: 80, r: 6, color: "#3b82f6", cluster: "agent" },
  { id: "a2", x: 280, y: 100, r: 5, color: "#60a5fa", cluster: "agent" },
  { id: "a3", x: 320, y: 140, r: 7, color: "#3b82f6", cluster: "agent" },
  { id: "a4", x: 300, y: 200, r: 5, color: "#2563eb", cluster: "agent" },
  { id: "a5", x: 260, y: 260, r: 6, color: "#3b82f6", cluster: "agent" },
  { id: "a6", x: 340, y: 240, r: 4, color: "#60a5fa", cluster: "agent" },
  // Knowledge base - green (bottom-left)
  { id: "k1", x: 100, y: 320, r: 5, color: "#10b981", cluster: "knowledge" },
  { id: "k2", x: 160, y: 340, r: 4, color: "#34d399", cluster: "knowledge" },
  { id: "k3", x: 140, y: 300, r: 6, color: "#10b981", cluster: "knowledge" },
  // External - orange (right)
  { id: "e1", x: 360, y: 180, r: 5, color: "#f59e0b", cluster: "external" },
  { id: "e2", x: 380, y: 280, r: 4, color: "#fbbf24", cluster: "external" },
  { id: "e3", x: 320, y: 320, r: 5, color: "#f59e0b", cluster: "external" },
];

const center = { x: 220, y: 200 };

const links: [string, string][] = [
  ["u1", "u2"], ["u2", "u3"], ["u3", "k3"], ["u3", "a5"],
  ["a1", "a2"], ["a2", "a3"], ["a3", "a4"], ["a4", "a5"], ["a5", "a6"],
  ["a3", "e1"], ["a6", "e2"], ["e2", "e3"], ["k1", "k2"], ["k2", "k3"],
  ["u3", "center"], ["a3", "center"], ["k3", "center"], ["e1", "center"],
];

const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<string, NodeDef>;

function getLine(id1: string, id2: string) {
  const n1 = id1 === "center" ? center : nodeMap[id1];
  const n2 = id2 === "center" ? center : nodeMap[id2];
  if (!n1 || !n2) return null;
  return { x1: n1.x, y1: n1.y, x2: n2.x, y2: n2.y };
}

export function LiveMemoryGraph() {
  return (
    <div className="relative h-full min-h-[380px] flex flex-col">
      <div className="flex-1 relative rounded-xl overflow-hidden bg-slate-950/50 border border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-950/30 via-transparent to-blue-950/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-purple-600/20 rounded-full blur-3xl" />

        <svg
          viewBox="0 0 440 400"
          className="w-full h-full min-h-[340px]"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="nodeGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="linkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="hexFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          {links.map(([a, b], i) => {
            const line = getLine(a, b);
            if (!line) return null;
            return (
              <motion.line
                key={`${a}-${b}`}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="url(#linkGrad)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.1 }}
              />
            );
          })}

          {nodes.map((node, i) => (
            <motion.circle
              key={node.id}
              cx={node.x}
              cy={node.y}
              r={node.r}
              fill={node.color}
              filter="url(#nodeGlow)"
              animate={{ opacity: [0.6, 1, 0.6], r: [node.r, node.r + 1, node.r] }}
              transition={{ duration: 2 + (i % 3), repeat: Infinity, ease: "easeInOut" }}
            />
          ))}

          {/* Central hexagon */}
          <motion.g
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <polygon
              points={hexPoints(center.x, center.y, 36)}
              fill="url(#hexFill)"
              stroke="#c084fc"
              strokeWidth="1.5"
              filter="url(#nodeGlow)"
            />
            <text
              x={center.x}
              y={center.y + 6}
              textAnchor="middle"
              fill="white"
              fontSize="22"
              fontWeight="bold"
            >
              M
            </text>
          </motion.g>
        </svg>

        {/* Pulse rings */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-purple-500/30"
          animate={{ scale: [1, 1.8], opacity: [0.4, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-4 mt-4 pt-3 border-t border-white/5">
        {graphClusters.map((c) => (
          <div key={c.id} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: c.color, boxShadow: `0 0 8px ${c.color}` }}
            />
            <span className="text-xs text-slate-400">
              {c.label}{" "}
              <span className="text-slate-500">({c.count})</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function hexPoints(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 })
    .map((_, i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    })
    .join(" ");
}
