import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  Award, 
  Send, 
  ThumbsUp, 
  Users, 
  Gift, 
  Sparkles, 
  Heart,
  Cpu,
  Trophy,
  Compass,
  Lightbulb,
  ArrowRight
} from "lucide-react";

export const RecognitionView: React.FC = () => {
  const { currentUser, employeesList, kudosList, sendKudos, likeKudos } = useIntranet();

  const [receiverId, setReceiverId] = useState<string>("");
  const [selectedBadge, setSelectedBadge] = useState<string>("Team Player");
  const [message, setMessage] = useState<string>("");
  const [showCelebrateAlert, setShowCelebrateAlert] = useState<boolean>(false);
  const [celebrateDetails, setCelebrateDetails] = useState<{ sender: string, receiver: string, badge: string } | null>(null);

  const badgeOptions = [
    { name: "Team Player", label: "🏆 Team Player", desc: "Goes above and beyond to support their teammates", color: "from-blue-500 to-indigo-500 text-blue-400 bg-blue-500/10 border-blue-500/20" },
    { name: "Innovator", label: "💡 Innovator", desc: "Push limits to build unique code or layouts", color: "from-amber-500 to-orange-500 text-amber-500 bg-amber-500/10 border-amber-500/20" },
    { name: "Leadership Star", label: "🧭 Leadership Star", desc: "Guidance, vision, and operational excellence", color: "from-emerald-500 to-teal-500 text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    { name: "Problem Solver", label: "💻 Problem Solver", desc: "Resolving complex bugs under narrow windows", color: "from-purple-500 to-pink-500 text-purple-400 bg-purple-500/10 border-purple-500/20" },
    { name: "Culture Champion", label: "❤️ Culture Champion", desc: "Encourages workplace wellness and positive learning", color: "from-rose-500 to-red-500 text-rose-400 bg-rose-500/10 border-rose-500/20" },
  ];

  const handleSendKudos = (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiverId || !message.trim()) return;

    sendKudos(receiverId, selectedBadge, message);

    // Track celebration states
    const targetReceiver = employeesList.find(emp => emp.id === receiverId);
    if (targetReceiver) {
      setCelebrateDetails({
        sender: currentUser.name,
        receiver: targetReceiver.name,
        badge: selectedBadge
      });
      setShowCelebrateAlert(true);
      // Auto-dismiss celebration card in 5 seconds
      setTimeout(() => {
        setShowCelebrateAlert(false);
      }, 5000);
    }

    // Reset Form
    setReceiverId("");
    setMessage("");
    setSelectedBadge("Team Player");
  };

  // Skip rendering currentUser inside receiver select option to prevent self-voting
  const otherEmployeesList = employeesList.filter(emp => emp.id !== currentUser.id);

  const getBadgeIcon = (name: string) => {
    switch (name) {
      case "Team Player": return <Users className="w-5 h-5 text-blue-400" />;
      case "Innovator": return <Lightbulb className="w-5 h-5 text-amber-500" />;
      case "Leadership Star": return <Compass className="w-5 h-5 text-emerald-400" />;
      case "Problem Solver": return <Cpu className="w-5 h-5 text-purple-400" />;
      case "Culture Champion": return <Heart className="w-5 h-5 text-rose-400" />;
      default: return <Award className="w-5 h-5 text-cyan-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
      
      {/* Dynamic celebratory alert overlay */}
      {showCelebrateAlert && celebrateDetails && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950 border-2 border-cyan-500 rounded-3xl p-8 max-w-sm text-center shadow-[0_0_50px_rgba(6,182,212,0.3)] space-y-5 animate-scale-up relative overflow-hidden">
            {/* Ambient glows */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl" />
            
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(6,182,212,0.2)] animate-spin-slow">
              <Sparkles className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase font-bold">Acme Kudos Platform</span>
              <h3 className="font-bold text-lg text-white">CONGRATULATIONS!</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-cyan-400">{celebrateDetails.sender}</strong> has awarded the <strong className="text-amber-400">{celebrateDetails.badge}</strong> badge to <strong className="text-emerald-400">{celebrateDetails.receiver}</strong>!
              </p>
              <p className="text-[10px] text-slate-450 italic pt-2">
                +50 Reward points credited context-wide!
              </p>
            </div>

            <button
              onClick={() => setShowCelebrateAlert(false)}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 py-2.5 rounded-xl text-xs font-bold transition"
            >
              Celebrate Kudos!
            </button>
          </div>
        </div>
      )}

      {/* Give Kudos input forms (Col Span 1) */}
      <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 rounded-2xl p-5 shadow-sm space-y-4">
        <h3 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-850 pb-3 flex items-center gap-2">
          <Award className="w-4 h-4 text-cyan-400 animate-pulse" />
          <span>Award Peer Kudos</span>
        </h3>

        <form onSubmit={handleSendKudos} className="space-y-4">
          
          {/* Receiver Select option */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Select Teammate</label>
            <select
              required
              value={receiverId}
              onChange={(e) => setReceiverId(e.target.value)}
              className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-800 dark:text-slate-105 cursor-pointer focus:outline-none"
            >
              <option value="">Choose colleague...</option>
              {otherEmployeesList.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name} ({emp.department})</option>
              ))}
            </select>
          </div>

          {/* Badge choice option */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Badge Type</label>
            <select
              value={selectedBadge}
              onChange={(e) => setSelectedBadge(e.target.value)}
              className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-800 dark:text-slate-105 cursor-pointer focus:outline-none"
            >
              {badgeOptions.map(b => (
                <option key={b.name} value={b.name}>{b.label}</option>
              ))}
            </select>
            <p className="text-[9px] text-slate-400 leading-normal italic mt-1">
              {badgeOptions.find(b => b.name === selectedBadge)?.desc}
            </p>
          </div>

          {/* Messaging */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Recognition Speech</label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Thanks for jumping on late calls and iron out bugs! Highly collaborative performance..."
              className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-800 dark:text-slate-105 resize-none focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={!receiverId || !message.trim()}
            className="w-full px-4 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-slate-950 font-bold text-xs tracking-wide transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Award Badge</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Kudos History and Leaderboards (Col Span 3) */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Statistics highlight panels */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3">
            <Trophy className="w-8 h-8 text-emerald-500 shrink-0" />
            <div>
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block">Total Kudos Awarded</span>
              <span className="text-base font-bold text-emerald-600 dark:text-emerald-400 block mt-0.5">{kudosList.length} recognitions</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-cyan-500 shrink-0" />
            <div>
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block">XP points incentives</span>
              <span className="text-base font-bold text-cyan-600 dark:text-cyan-400 block mt-0.5">+50 XP per badge</span>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center gap-3">
            <Gift className="w-8 h-8 text-purple-500 shrink-0" />
            <div>
              <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block">Acme Rewards Shop</span>
              <span className="text-base font-bold text-purple-600 dark:text-purple-400 block mt-0.5">Redeem vouchers</span>
            </div>
          </div>
        </div>

        {/* Division Line title */}
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block border-b border-slate-100 dark:border-slate-850 pb-2">
          Corporate Kudos Stream
        </span>

        {/* Kudos Cards list rendering */}
        <div className="space-y-6">
          {kudosList.map((kudo) => {
            const badgeMeta = badgeOptions.find(b => b.name === kudo.badge) || { color: "from-cyan-500 to-indigo-500" };
            return (
              <div key={kudo.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
                
                {/* Peer connections display */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 flex-wrap">
                    
                    {/* Sender Profile */}
                    <div className="flex items-center gap-2">
                      <img 
                        src={kudo.senderAvatar} 
                        alt={kudo.senderName} 
                        className="w-7 h-7 rounded-full object-cover border border-slate-100 dark:border-slate-805"
                      />
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-150">{kudo.senderName}</span>
                    </div>

                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />

                    {/* Receiver Profile */}
                    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 p-1.5 px-2.5 rounded-xl border border-slate-100 dark:border-slate-850">
                      <img 
                        src={kudo.receiverAvatar} 
                        alt={kudo.receiverName} 
                        className="w-6 h-6 rounded-full object-cover border border-slate-100 dark:border-slate-805"
                      />
                      <span className="text-xs font-semibold text-slate-900 dark:text-slate-200">{kudo.receiverName}</span>
                    </div>

                  </div>

                  {/* Badge colorful Indicator */}
                  <span className={`text-[10px] font-mono font-bold uppercase py-1 px-3 border rounded-xl inline-flex items-center gap-1.5 ${badgeMeta.color}`}>
                    {getBadgeIcon(kudo.badge)}
                    <span>{kudo.badge}</span>
                  </span>
                </div>

                {/* Message speech */}
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line italic bg-slate-50 dark:bg-slate-950/20 p-4 rounded-xl border border-slate-150 dark:border-slate-850">
                  "{kudo.message}"
                </p>

                {/* Bottom likes panel */}
                <div className="flex justify-between items-center text-[11px] text-slate-400 pt-1">
                  <span>Awarded: {kudo.date}</span>
                  <button 
                    onClick={() => likeKudos(kudo.id)}
                    className={`flex items-center gap-1.5 transition ${kudo.likes.includes(currentUser.id) ? "text-cyan-400 font-bold" : "hover:text-slate-600"}`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{kudo.likes.length} Celebrate Support</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
