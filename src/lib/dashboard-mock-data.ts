export const kpiMetrics = [
  { label: "Active Agents", value: "128", change: "+18%", trend: [40, 55, 48, 62, 58, 72, 68, 85] },
  { label: "Memory Retrievals", value: "18.2M", change: "+24%", trend: [30, 42, 38, 50, 55, 60, 58, 70] },
  { label: "Learning Events", value: "42.7K", change: "+31%", trend: [25, 35, 45, 40, 55, 50, 65, 75] },
  { label: "Token Saved", value: "87.6M", change: "+26%", trend: [35, 45, 52, 48, 62, 70, 68, 82] },
  { label: "Cost Saved", value: "$38,540", change: "+22%", trend: [28, 38, 42, 50, 48, 58, 62, 72] },
  { label: "Context Reuse Rate", value: "76.3%", change: "+14%", trend: [50, 55, 58, 62, 65, 68, 72, 76] },
];

export const memoryEngineLayers = [
  {
    name: "KV Cache",
    description: "Ultra-fast context retrieval",
    metric: "Hit Rate",
    value: "92.4%",
    color: "purple",
  },
  {
    name: "PIC",
    description: "Reusable across sessions",
    metric: "Reuse Rate",
    value: "78.6%",
    color: "blue",
  },
  {
    name: "LegoLink",
    description: "Modular memory connections",
    metric: "Link Strength",
    value: "85.1%",
    color: "green",
  },
  {
    name: "Vector Store",
    description: "Semantic search & recall",
    metric: "Index Size",
    value: "2.4B",
    color: "orange",
  },
];

export const activityFeed = [
  {
    time: "2m ago",
    title: "Learning Engine",
    message: "User correction reinforced memory cluster",
    type: "learning",
  },
  {
    time: "5m ago",
    title: "Memory Engine",
    message: "Retrieved semantic context for support agent",
    type: "memory",
  },
  {
    time: "8m ago",
    title: "Optimization Layer",
    message: "Reduced token usage by 42% on retrieval path",
    type: "optimization",
  },
  {
    time: "12m ago",
    title: "Support Agent",
    message: "Resolved issue using remembered context",
    type: "agent",
  },
  {
    time: "18m ago",
    title: "Learning Engine",
    message: "Learned new interaction pattern from production",
    type: "learning",
  },
  {
    time: "24m ago",
    title: "Security Agent",
    message: "Anomaly detected and handled automatically",
    type: "security",
  },
];

export const graphClusters = [
  { label: "User Interactions", count: "12.7K", color: "#a855f7", id: "user" },
  { label: "Agent Memories", count: "24.1K", color: "#3b82f6", id: "agent" },
  { label: "Knowledge Base", count: "3.3K", color: "#10b981", id: "knowledge" },
  { label: "External Data", count: "5.6K", color: "#f59e0b", id: "external" },
];

export const systemHealth = [
  { name: "Memory Engine", uptime: "99.97%", status: "Healthy" },
  { name: "Learning Engine", uptime: "99.94%", status: "Healthy" },
  { name: "Infrastructure", uptime: "99.99%", status: "Healthy" },
];

export const agentPerformance = [
  { name: "Support Agent", score: 98.2 },
  { name: "Research Agent", score: 96.8 },
  { name: "Sales Copilot", score: 95.1 },
  { name: "Data Analyst", score: 93.4 },
];

export const sidebarNav = [
  { id: "overview", label: "Overview" },
  { id: "memory", label: "Memory" },
  { id: "learning", label: "Learning" },
  { id: "architecture", label: "Architecture" },
  { id: "settings", label: "Settings" },
] as const;

export type DashboardTab = (typeof sidebarNav)[number]["id"];
