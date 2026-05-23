import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  ShieldCheck, 
  Settings, 
  Users, 
  TrendingUp, 
  Activity, 
  Terminal, 
  Trash2, 
  Check, 
  AlertTriangle,
  Cpu,
  BarChart3
} from "lucide-react";

export const AdminCommandCenterView: React.FC = () => {
  const { postsList, employeesList, announcementsList } = useIntranet();

  const [activeQueueFilter, setActiveQueueFilter] = useState<"pending" | "cleared">("pending");
  const [moderatedPostIds, setModeratedPostIds] = useState<string[]>([]);

  // Seed metrics stats
  const totalEmployees = employeesList.length;
  const totalPosts = postsList.length;
  const totalAnn = announcementsList.length;

  // Custom Neon SVG Chart plotting values (Simulating 7 days Visitor metrics)
  const chartData = [120, 160, 145, 190, 240, 210, 295];
  const chartDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Map data to SVG coordinate lines
  const width = 500;
  const height = 150;
  const padding = 20;

  const points = chartData.map((val, idx) => {
    const x = padding + (idx * (width - 2 * padding)) / (chartData.length - 1);
    const y = height - padding - (val * (height - 2 * padding)) / 350;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      
      {/* Analytics Dashboard Grid (Col Span 2) */}
      <div className="xl:col-span-2 space-y-6">
        
        {/* Core telemetry widgets grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm text-left">
            <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">Staff Roster</span>
            <span className="text-xl font-bold text-slate-905 dark:text-white block mt-1">{totalEmployees} active</span>
            <span className="text-[10px] text-emerald-500 block mt-0.5 mt-1">● 12 session live</span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-xl p-4 shadow-sm text-left">
            <span className="text-[10px] font-mono font-bold text-slate-404 block uppercase">Micro Activities</span>
            <span className="text-xl font-bold text-slate-905 dark:text-white block mt-1">{totalPosts} articles</span>
            <span className="text-[10px] text-cyan-400 block mt-1">#DX trending</span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-800 rounded-xl p-4 shadow-sm text-left">
            <span className="text-[10px] font-mono font-bold text-slate-400 block uppercase">Response Speeds</span>
            <span className="text-xl font-bold text-slate-905 dark:text-white block mt-1">112 ms</span>
            <span className="text-[10px] text-emerald-500 block mt-1">✓ Stable status</span>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-800 rounded-xl p-4 shadow-sm text-left">
            <span className="text-[10px] font-mono font-bold text-slate-404 block uppercase">System Health</span>
            <span className="text-xl font-bold text-slate-905 dark:text-white block mt-1">99.98%</span>
            <span className="text-[10px] text-cyan-404 block mt-1">Staging nodes synced</span>
          </div>
        </div>

        {/* Dynamic SVG Visitor Metrics line chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-85 pb-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-405 flex items-center gap-1.5 uppercase">
              <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>Workspace Engagement (Telemetry Visitor Logs)</span>
            </h4>
            <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded">
              Curved Plots
            </span>
          </div>

          {/* Render SVG Line */}
          <div className="w-full">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
              {/* Grid Background lines */}
              <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(148,163,184,0.1)" strokeDasharray="3" />
              <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="rgba(148,163,184,0.1)" strokeDasharray="3" />
              <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(148,163,184,0.2)" />

              {/* Area under curve fill */}
              <path
                d={`M ${padding},${height - padding} L ${points} L ${width - padding},${height - padding} Z`}
                fill="url(#chartGradient)"
                opacity="0.15"
              />

              {/* Core curves stroke */}
              <polyline
                fill="none"
                stroke="url(#strokeGradient)"
                strokeWidth="3.5"
                points={points}
              />

              {/* Interactive nodes dots plotting */}
              {chartData.map((val, idx) => {
                const x = padding + (idx * (width - 2 * padding)) / (chartData.length - 1);
                const y = height - padding - (val * (height - 2 * padding)) / 350;
                return (
                  <g key={idx} className="group cursor-pointer">
                    <circle cx={x} cy={y} r="4.5" className="fill-cyan-400 stroke-white dark:stroke-slate-900 stroke-2" />
                    <circle cx={x} cy={y} r="9" className="fill-none stroke-cyan-400/30 stroke-1 hover:animate-ping" />
                  </g>
                );
              })}

              {/* Chart Gradients and overrides Definitions */}
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
                <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Chart Labels */}
          <div className="flex justify-between px-5 text-[10px] font-mono text-slate-400 mt-2">
            {chartDays.map((d, i) => (
              <span key={d}>{d} ({chartData[i]} logins)</span>
            ))}
          </div>
        </div>

        {/* Audit terminal line reports */}
        <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800 text-left font-mono text-xs text-slate-300 space-y-3 shadow-md">
          <div className="flex justify-between items-center text-slate-500 border-b border-slate-900 pb-2">
            <span className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>ACME INTEL CENTRAL LOGGER</span>
            </span>
            <span className="text-[10px] uppercase tracking-widest bg-slate-900 p-1 rounded">V6.0.4 DEV</span>
          </div>
          <div className="space-y-1.5 text-[11px] leading-relaxed">
            <p className="text-slate-500">[2026-05-23T04:21:11] STAGING PORT 3000 CONFIGURED ACTIVE</p>
            <p className="text-emerald-400">[2026-05-23T04:22:15] AUTH_PROVIDER SUCCESS: email=sarah@acme.com synced</p>
            <p className="text-cyan-400">[2026-05-23T04:25:31] GEMINI_API_CLIENT CONNECT: model=gemini-3.5-flash ready</p>
            <p className="text-amber-500">[2026-05-23T04:27:02] MONITORED: 10 app notifications dispatched context-wide</p>
          </div>
        </div>

      </div>

      {/* Moderation & Systems Queue Column (Col Span 1) */}
      <div className="xl:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
        
        {/* Module Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-405 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Moderation Queue</span>
          </h4>
          <span className="text-[9px] font-mono text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded">
            Audit Required
          </span>
        </div>

        <p className="text-[11px] text-slate-404 leading-relaxed italic border-b border-slate-50 dark:border-slate-850 pb-2.5">
          Adhere strictly to standard remote-first guidelines. Approving publishes releases item index locks, whereas archiving removes them.
        </p>

        {/* Queued Items List */}
        <div className="space-y-4">
          {[
            { id: "mod-1", author: "Lucas Mercer", desc: "My diagnostic SSH keys are failing staging connections...", label: "SSH rotation poll creation", date: "Today" },
            { id: "mod-2", author: "Rohan Gupta", desc: "Published Figma styling overrides link token file onto index standard...", label: "#DesignSystem documentation", date: "1h ago" }
          ].map((item) => {
            const isCleared = moderatedPostIds.includes(item.id);

            return (
              <div 
                key={item.id} 
                className={`p-4 rounded-xl border transition ${
                  isCleared 
                    ? "bg-slate-50/50 dark:bg-slate-950/20 border-slate-150 dark:border-slate-850 opacity-50" 
                    : "bg-amber-500/5 dark:bg-amber-500/5 border-amber-500/20"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-150 block">{item.author}</span>
                    <span className="text-[10px] font-mono text-slate-450 block">{item.label} • {item.date}</span>
                  </div>
                  {isCleared && (
                    <span className="text-[9px] font-mono text-emerald-500 bg-emerald-500/10 p-1 rounded">Approved</span>
                  )}
                </div>

                <p className="text-xs text-slate-650 dark:text-slate-350 block mt-2 leading-relaxed">
                  "{item.desc}"
                </p>

                {!isCleared && (
                  <div className="flex gap-2.5 mt-3 justify-end pt-2 border-t border-amber-500/10">
                    <button
                      onClick={() => setModeratedPostIds(prev => [...prev, item.id])}
                      className="px-2.5 py-1.5 bg-emerald-500 text-slate-970 hover:bg-emerald-600 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer transition"
                    >
                      <Check className="w-3 h-3" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => setModeratedPostIds(prev => [...prev, item.id])}
                      className="px-2.5 py-1.5 bg-rose-500 text-white hover:bg-rose-600 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer transition"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Archive</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
