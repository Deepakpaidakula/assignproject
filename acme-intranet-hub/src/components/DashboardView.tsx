import React, { useState, useEffect } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  Sparkles, 
  Trophy, 
  Cake, 
  UserPlus, 
  Flame, 
  ArrowRight, 
  MessageSquare, 
  Award, 
  Megaphone, 
  Briefcase,
  FileText
} from "lucide-react";
import { motion } from "motion/react";

export const DashboardView: React.FC = () => {
  const { 
    currentUser, 
    employeesList, 
    announcementsList, 
    eventsList, 
    kudosList, 
    setActiveView 
  } = useIntranet();

  const [aiDigest, setAiDigest] = useState<string>("");
  const [loadingDigest, setLoadingDigest] = useState<boolean>(false);

  // Fetch AI daily digest tailored for active user
  useEffect(() => {
    const fetchDigest = async () => {
      setLoadingDigest(true);
      try {
        const res = await fetch("/api/ai/daily-digest", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user: currentUser })
        });
        const data = await res.json();
        if (data.text) {
          setAiDigest(data.text);
        } else {
          setAiDigest("Unable to fetch AI brief today. Explore directory.");
        }
      } catch (err) {
        setAiDigest("Fallback: Focus on Q2 roadmap rollouts today and rotate staging SSH keys.");
      } finally {
        setLoadingDigest(false);
      }
    };

    fetchDigest();
  }, [currentUser]);

  // Gamification Leaderboard: Sort employees by rewardPoints descending
  const leaderboard = [...employeesList]
    .sort((a, b) => b.rewardPoints - a.rewardPoints)
    .slice(0, 4);

  // Filter urgent pinned announcements
  const urgentAnnCount = announcementsList.filter(a => a.priority === "high" && !a.readBy.includes(currentUser.id)).length;

  // New joinee (joined within last month or demo Lucas Mercer id "emp-13")
  const newJoinee = employeesList.find(e => e.id === "emp-13") || employeesList[employeesList.length - 1];

  // Upcoming Event
  const upcomingEvent = eventsList[0];

  // Birthday widget find (employees with birthday in May, Sven Lindstrom birthday is June 5th, Jessica Nov 2nd)
  // Let's spotlight Marcus Vance (May 15th) or Elena Rostova (July 25th), or keep a dynamic spotlight!
  const birthdayPerson = employeesList.find(e => e.id === "emp-9") || employeesList[0]; // Marcus Vance

  return (
    <div className="space-y-6">
      {/* Welcome Hero Grid Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-8 shadow-xl">
        <div className="absolute top-0 right-0 p-6 opacity-10">
          <div className="text-9xl text-cyan-400 font-sans tracking-widest font-bold">▲</div>
        </div>

        <div className="relative z-10 max-w-2xl">
          <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2.5 py-1 rounded-full">
            Active Workspace Session
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-4">
            Welcome back, {currentUser.name}! ☀️
          </h2>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">
            Acme Hub gathers all strategic objectives, social feed timelines, and peer kudos recognitions in one unified glassmorphic console. Talk to deep AI assistants to find resources about your corporate teams.
          </p>

          <div className="flex flex-wrap gap-4 mt-6">
            <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
              <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 block uppercase tracking-wider font-mono">My Points Balance</span>
                <span className="text-sm font-bold text-white">{currentUser.rewardPoints} XP</span>
              </div>
            </div>

            {urgentAnnCount > 0 && (
              <div className="px-4 py-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3">
                <Megaphone className="w-5 h-5 text-rose-400 shrink-0 animate-bounce" />
                <div>
                  <span className="text-[10px] text-rose-300 block uppercase tracking-wider font-mono">Unread Alerts</span>
                  <span className="text-sm font-bold text-rose-200">{urgentAnnCount} Pinned</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: AI Digest + Bento Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Column 1 & 2: AI Generated Digest + Leadership Card */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* AI generated daily digest */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-md shadow-slate-100/50 dark:shadow-none relative overflow-hidden transition-colors">
            {/* Ambient visual gradient accent */}
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-cyan-400 to-indigo-500" />
            
            <div className="flex items-center justify-between mb-4 pl-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-150">Acme Intel AI™ Daily Digest</h3>
              </div>
              <span className="text-[10px] font-mono text-cyan-500 bg-cyan-50 dark:bg-cyan-950/50 border border-cyan-150 dark:border-cyan-850 px-2 py-0.5 rounded">
                Personalized
              </span>
            </div>

            {loadingDigest ? (
              <div className="space-y-3.5 pl-2 py-2">
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded animate-pulse w-3/4" />
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded animate-pulse w-5/6" />
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded animate-pulse w-2/3" />
                <div className="h-4 bg-slate-100 dark:bg-slate-800 rounded animate-pulse w-4/5" />
              </div>
            ) : (
              <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line pl-2">
                {aiDigest || (
                  <p>Daily briefs dynamically synthesize the company directory, trending topics, and calendar schedules automatically.</p>
                )}
              </div>
            )}
          </div>

          {/* Quick Actions Router */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <button 
              onClick={() => setActiveView("feed")} 
              className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/60 dark:hover:bg-slate-850/60 border border-slate-200 dark:border-slate-850 text-left transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                <MessageSquare className="w-4 h-4 text-cyan-500" />
              </div>
              <span className="text-xs font-semibold text-slate-900 dark:text-white block">Create Post</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Share with guild</span>
            </button>

            <button 
              onClick={() => setActiveView("recognition")} 
              className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/60 dark:hover:bg-slate-850/60 border border-slate-200 dark:border-slate-850 text-left transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                <Award className="w-4 h-4 text-amber-500" />
              </div>
              <span className="text-xs font-semibold text-slate-900 dark:text-white block">Give Kudos</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Reward teammate</span>
            </button>

            <button 
              onClick={() => setActiveView("documents")} 
              className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/60 dark:hover:bg-slate-850/60 border border-slate-200 dark:border-slate-850 text-left transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                <FileText className="w-4 h-4 text-indigo-500" />
              </div>
              <span className="text-xs font-semibold text-slate-900 dark:text-white block">Benefits Guide</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Healthcare plan</span>
            </button>

            <button 
              onClick={() => setActiveView("directory")} 
              className="p-4 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/60 dark:hover:bg-slate-850/60 border border-slate-200 dark:border-slate-850 text-left transition group"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                <Briefcase className="w-4 h-4 text-emerald-500" />
              </div>
              <span className="text-xs font-semibold text-slate-900 dark:text-white block">Org Map</span>
              <span className="text-[10px] text-slate-400 block mt-0.5">Explore reports</span>
            </button>
          </div>

          {/* Leadership Spotlight Message Card */}
          <div className="rounded-2xl bg-gradient-to-tr from-indigo-950/50 to-slate-900/40 border border-indigo-950 p-6 flex flex-col sm:flex-row gap-5 items-start">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200" 
              alt="Alex Rivera" 
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-xl object-cover border border-slate-700 pointer-events-none"
            />
            <div className="space-y-1">
              <span className="text-[9px] font-mono tracking-widest text-indigo-400 uppercase font-bold">Leadership Spotlight Address</span>
              <h4 className="font-bold text-sm text-slate-100">Alex Rivera • Chief Operating & Admin Officer</h4>
              <p className="text-xs text-slate-350 italic leading-relaxed pt-1.5">
                "Our operational pacing in Q2 is focused directly on consolidating tech debt, rotating access keys, and expanding our remote-first wellness subsidies. True software craft isn't built fast — it's built with consistent design rhythms and absolute code performance."
              </p>
            </div>
          </div>

        </div>

        {/* Column 3: Bento boxes (Weekly Leaderboard, upcoming event, Birthday block) */}
        <div className="space-y-6">
          
          {/* Calendar Spotlight Card */}
          {upcomingEvent && (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Featured Event</h4>
                <span className="text-[10px] text-emerald-500 font-semibold bg-emerald-100/30 px-2 py-0.5 rounded">RSVP Open</span>
              </div>
              <div className="space-y-3">
                <div className="h-24 rounded-lg overflow-hidden bg-slate-805 text-white relative">
                  <img 
                    src={upcomingEvent.image} 
                    alt={upcomingEvent.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-75 pointer-events-none"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-slate-950 to-transparent">
                    <span className="text-[10px] font-semibold text-cyan-400 font-mono tracking-wider">{upcomingEvent.time}</span>
                  </div>
                </div>
                <div>
                  <h5 className="font-bold text-sm text-slate-900 dark:text-white truncate">{upcomingEvent.title}</h5>
                  <p className="text-xs text-slate-400 block mt-1 line-clamp-2 leading-relaxed">{upcomingEvent.description}</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveView("events")} 
                className="w-full bg-slate-100 dark:bg-slate-955 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-805 dark:text-slate-300 py-2.5 rounded-xl text-xs font-semibold tracking-wide flex items-center justify-center gap-2 transition"
              >
                <span>Navigate to Calendar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Gamification Leaderboard Card */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-3">
              Kudos Leaderboard (XP)
            </h4>
            <div className="space-y-3.5">
              {leaderboard.map((emp, idx) => (
                <div key={emp.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-mono font-bold dark:text-slate-300">
                      {idx + 1}
                    </div>
                    <img 
                      src={emp.avatar} 
                      alt={emp.name} 
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover border border-slate-200 dark:border-slate-705 pointer-events-none"
                    />
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-slate-900 dark:text-slate-150 block truncate">{emp.name}</span>
                      <span className="text-[10px] text-slate-400 block truncate">{emp.department}</span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-cyan-500 font-bold">{emp.rewardPoints} XP</span>
                </div>
              ))}
            </div>
          </div>

          {/* Birthday and New Joiner spotlight boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            
            {/* Birthday spotlight widget */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center shrink-0">
                <Cake className="w-5 h-5 text-pink-500" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-mono uppercase text-pink-500 tracking-wider">Happy Birthday Spotlight!</span>
                <span className="text-xs font-bold text-slate-900 dark:text-white block mt-0.5 truncate">{birthdayPerson.name}</span>
                <span className="text-[10px] text-slate-400 block truncate">{birthdayPerson.title}</span>
              </div>
            </div>

            {/* New joinee card */}
            {newJoinee && (
              <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0 animate-pulse">
                  <UserPlus className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-mono uppercase text-emerald-500 tracking-wider">Welcome On Board!</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white block mt-0.5 truncate">{newJoinee.name}</span>
                  <span className="text-[10px] text-slate-400 block truncate">{newJoinee.title}</span>
                </div>
              </div>
            )}

          </div>

          {/* Department Spotlight Card */}
          <div className="rounded-2xl bg-gradient-to-br from-cyan-950/20 to-indigo-950/25 border border-cyan-950 p-5 space-y-3.5">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-cyan-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300">Department Spotlight</h4>
            </div>
            <div>
              <h5 className="font-bold text-sm text-slate-100">Engineering Guild</h5>
              <p className="text-xs text-slate-350 leading-relaxed mt-1">
                Engineering completed migrating our design tokens structure natively to CSS schedules, improving page render speeds by 35%!
              </p>
            </div>
            <div className="flex items-center gap-1.5 pt-1.5 border-t border-cyan-950/50">
              <span className="text-[10px] font-mono text-cyan-400">Head Count: 5 Staff</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
