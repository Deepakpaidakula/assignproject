import React from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Megaphone, 
  Users, 
  Award, 
  Calendar, 
  BookOpen, 
  FileText, 
  Image, 
  Cpu, 
  Smartphone,
  ChevronRight,
  Fingerprint
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    currentUser, 
    employeesList, 
    switchUser,
    isMobileSimulatorOpen,
    setIsMobileSimulatorOpen
  } = useIntranet();

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "feed", label: "Social Feed", icon: MessageSquare },
    { id: "announcements", label: "Announcements", icon: Megaphone },
    { id: "directory", label: "Org & Directory", icon: Users },
    { id: "recognition", label: "Peer Recognition", icon: Award },
    { id: "events", label: "Company Events", icon: Calendar },
    { id: "knowledge", label: "Knowledge Hub", icon: BookOpen },
    { id: "documents", label: "Documents Hub", icon: FileText },
    { id: "gallery", label: "Media Gallery", icon: Image },
  ];

  // Only show Admin / HR views based on Roles
  if (currentUser.role === "Admin") {
    navItems.push({ id: "admin", label: "Admin Center", icon: Cpu });
  }

  return (
    <aside className="w-68 bg-slate-900 text-slate-100 flex flex-col border-r border-slate-800 h-screen sticky top-0 shrink-0">
      {/* Acme Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-indigo-500 flex items-center justify-center font-bold text-slate-900 text-lg shadow-[0_0_15px_rgba(6,182,212,0.3)]">
          ▲
        </div>
        <div>
          <span className="font-sans font-bold text-base tracking-tight text-white block">ACME HUB</span>
          <span className="font-mono text-[9px] text-cyan-400 tracking-widest block uppercase">AI Connected</span>
        </div>
      </div>

      {/* Role Play / Identity Swapper */}
      <div className="p-4 mx-3 my-4 bg-slate-950/60 rounded-xl border border-slate-800/80 backdrop-blur-md">
        <div className="flex items-center gap-2 mb-2 text-[10px] font-mono tracking-wider text-slate-400 uppercase">
          <Fingerprint className="w-3 h-3 text-cyan-400 animate-pulse" />
          <span>Simulation Identity</span>
        </div>
        
        <select 
          aria-label="Select simulation identity"
          value={currentUser.id}
          onChange={(e) => switchUser(e.target.value)}
          className="w-full text-xs bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 cursor-pointer"
        >
          {employeesList.map(emp => (
            <option key={emp.id} value={emp.id}>
              {emp.name} ({emp.role})
            </option>
          ))}
        </select>
        
        <p className="text-[10px] text-slate-400 mt-2 italic leading-relaxed">
          Switch roles to live test **RBAC system rendering** natively in this preview browser.
        </p>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 py-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              id={`sidebar-${item.id}`}
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-left transition-all duration-200 group relative ${
                isActive 
                  ? "bg-gradient-to-r from-slate-800/80 to-slate-800/30 text-white border-l-2 border-cyan-400 font-medium pl-4" 
                  : "text-slate-400 hover:text-white hover:bg-slate-800/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-colors ${isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-slate-200"}`} />
                <span>{item.label}</span>
              </div>
              <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-all ${isActive ? "text-cyan-400 opacity-100" : ""}`} />
            </button>
          );
        })}
      </nav>

      {/* Mobile companion trigger */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={() => setIsMobileSimulatorOpen(!isMobileSimulatorOpen)}
          className={`w-full flex items-center justify-center gap-2.5 py-3 rounded-xl text-xs font-semibold tracking-wide border transition-all duration-300 ${
            isMobileSimulatorOpen
              ? "bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.4)] border-transparent"
              : "bg-slate-950 hover:bg-slate-850 text-cyan-400 border-cyan-500/30 hover:border-cyan-500/60"
          }`}
        >
          <Smartphone className={`w-4 h-4 ${isMobileSimulatorOpen ? "animate-bounce" : ""}`} />
          <span>{isMobileSimulatorOpen ? "Hide Mobile Sim" : "Open Mobile App"}</span>
        </button>
      </div>

      {/* Logged in employee banner */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/40 flex items-center gap-3">
        <img 
          src={currentUser.avatar} 
          alt={currentUser.name} 
          referrerPolicy="no-referrer"
          className="w-10 h-10 rounded-full border border-slate-700 object-cover"
        />
        <div className="min-w-0 flex-1">
          <span className="text-sm font-semibold text-white block truncate">{currentUser.name}</span>
          <span className="text-xs text-slate-400 block truncate">{currentUser.title}</span>
        </div>
        <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.5)]" title="Online" />
      </div>
    </aside>
  );
};
