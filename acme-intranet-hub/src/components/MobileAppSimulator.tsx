import React, { useState, useEffect, useRef } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  Bot, 
  Send, 
  Megaphone, 
  Award, 
  MessageSquare, 
  Sparkles, 
  Users, 
  ArrowLeft,
  Smartphone,
  CheckCircle,
  Clock,
  BatteryMedium,
  Wifi,
  Signal
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  date: string;
}

export const MobileAppSimulator: React.FC = () => {
  const { 
    currentUser, 
    announcementsList, 
    kudosList, 
    sendKudos, 
    setIsMobileSimulatorOpen,
    employeesList
  } = useIntranet();

  // Bottom Mobile Navigation Tab
  const [activeTab, setActiveTab] = useState<"chat" | "alerts" | "kudos">("chat");

  // Mobile AI Chat Bot state
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "m-1", sender: "bot", text: `Hi ${currentUser.name}! I'm Acme Central Intel AI. I can answer real-time questions about our Org directory, policies, or upcomingTown Halls. Try asking: "Who is the VP of Engineering?"`, date: new Date().toISOString() }
  ]);
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoadingChat, setIsLoadingChat] = useState<boolean>(false);
  
  // Mobile Peer Award Form State
  const [mobReceiverId, setMobReceiverId] = useState<string>("");
  const [mobBadge, setMobBadge] = useState<string>("Team Player");
  const [mobMessage, setMobMessage] = useState<string>("");

  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Auto Scroll Chat
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMobileChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoadingChat) return;

    const userText = inputValue;
    setInputValue("");

    const userMsg: ChatMessage = {
      id: `m-user-${Date.now()}`,
      sender: "user",
      text: userText,
      date: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoadingChat(true);

    try {
      // Map existing historical turns to feed to OpenAI or Gemini endpoints
      const historyTurns = messages.map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          history: historyTurns,
          userContext: currentUser
        })
      });

      const data = await res.json();
      
      const botMsg: ChatMessage = {
        id: `m-bot-${Date.now()}`,
        sender: "bot",
        text: data.text || "Connection glitch, please retry.",
        date: new Date().toISOString()
      };

      setMessages(prev => [...prev, botMsg]);

    } catch (err) {
      const errMsg: ChatMessage = {
        id: `m-bot-err-${Date.now()}`,
        sender: "bot",
        text: "⚠️ Server connectivity offline. Try again.",
        date: new Date().toISOString()
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoadingChat(false);
    }
  };

  const handleMobileAwardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobReceiverId || !mobMessage.trim()) return;

    sendKudos(mobReceiverId, mobBadge, mobMessage);

    // Reset Form
    setMobReceiverId("");
    setMobMessage("");
    setMobBadge("Team Player");
    alert("Mobile Recognition published! +50 XP balances credited.");
  };

  const otherEmployeesList = employeesList.filter(emp => emp.id !== currentUser.id);

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up select-none">
      
      {/* Smartphone Device Frame Container */}
      <div className="w-[320px] h-[580px] rounded-[40px] bg-slate-950 border-8 border-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden relative border-t-[14px]">
        
        {/* Apple Dynamic Island / Notch Camera */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-24 h-4 rounded-full bg-slate-900 z-50 flex items-center justify-center gap-1">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-950 border border-slate-800" />
          <div className="w-1 h-1 rounded-full bg-indigo-500" />
        </div>

        {/* Operating system power and status line */}
        <div className="px-5 pt-3.5 pb-2.5 flex items-center justify-between text-[10px] font-sans font-semibold text-slate-400 z-40 bg-slate-950">
          <span className="font-mono">04:30</span>
          
          <div className="flex gap-1.5 items-center">
            <Signal className="w-3 h-3 text-slate-400" />
            <Wifi className="w-3 h-3 text-slate-400" />
            <BatteryMedium className="w-4 h-4 text-emerald-500" />
          </div>
        </div>

        {/* Companion Micro header */}
        <div className="px-4 py-3 bg-slate-950 border-b border-slate-900 flex items-center justify-between z-40">
          <div className="flex items-center gap-2">
            <div className="w-6.5 h-6.5 rounded bg-gradient-to-tr from-cyan-400 to-indigo-505 flex items-center justify-center font-bold text-slate-900 text-[10px]">
              ▲
            </div>
            <div>
              <span className="text-[10px] font-bold text-white block tracking-tight">Acme Mobile</span>
              <span className="text-[7.5px] font-mono tracking-widest block text-cyan-400 uppercase">Core Sync</span>
            </div>
          </div>

          <button 
            onClick={() => setIsMobileSimulatorOpen(false)}
            className="text-[10px] text-rose-400 hover:text-rose-300 font-bold"
          >
            Exit Sim
          </button>
        </div>

        {/* Central screen workspace */}
        <div className="flex-1 bg-slate-900 text-slate-100 overflow-y-auto overflow-x-hidden flex flex-col justify-between">
          
          {activeTab === "chat" && (
            /* Tab 1: AI Chat Assistant messaging */
            <div className="flex-1 flex flex-col justify-between min-h-0 bg-slate-950/60">
              
              {/* Chat messages list */}
              <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-[410px]">
                {messages.map(msg => (
                  <div 
                    key={msg.id}
                    className={`flex gap-2.5 max-w-[85%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                  >
                    <div className="w-6.5 h-6.5 rounded-full bg-slate-800 border border-slate-700 font-bold flex items-center justify-center text-[10px] text-slate-300 shrink-0">
                      {msg.sender === "user" ? "ME" : "🤖"}
                    </div>
                    
                    <div className={`p-2.5 rounded-2xl text-[11px] leading-relaxed whitespace-pre-line ${
                      msg.sender === "user" 
                        ? "bg-cyan-500 text-slate-950 font-semibold rounded-tr-none" 
                        : "bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isLoadingChat && (
                  <div className="flex gap-2 mr-auto max-w-[85%] bg-slate-900 border border-slate-800 p-2.5 rounded-2xl rounded-tl-none text-[10px] text-cyan-400 animate-pulse">
                    Scanning neural nodes...
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat bottom input action form */}
              <form onSubmit={handleSendMobileChat} className="p-2 border-t border-slate-900 bg-slate-950 flex gap-1.5 items-center">
                <input
                  type="text"
                  required
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask Central AI..."
                  className="flex-1 text-[11px] bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500"
                  aria-label="Ask mobile chatbot"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoadingChat}
                  className="w-8 h-8 rounded-xl bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 flex items-center justify-center text-slate-952 shrink-0 cursor-pointer"
                  aria-label="Send mobile chat message"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

            </div>
          )}

          {activeTab === "alerts" && (
            /* Tab 2: Pinned and incoming announcements list */
            <div className="p-3.5 space-y-3">
              <span className="text-[10px] font-mono tracking-widest text-slate-400 block pb-1 border-b border-slate-800">
                OFFICIAL MOBILE INBOX
              </span>
              <div className="space-y-3 max-h-[385px] overflow-y-auto">
                {announcementsList.map(ann => {
                  const isUrgent = ann.priority === "high";
                  return (
                    <div 
                      key={ann.id}
                      className={`p-3 rounded-xl border leading-relaxed ${
                        isUrgent 
                          ? "bg-rose-500/5 border-rose-500/20" 
                          : "bg-slate-950/60 border-slate-850"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[8px] font-mono bg-slate-900 p-0.5 px-1.5 rounded uppercase tracking-wider text-slate-400">
                          {ann.priority} priority
                        </span>
                        <span className="text-[8px] text-slate-400 italic font-mono">{ann.date}</span>
                      </div>
                      <span className="text-[10.5px] font-bold text-slate-100 block truncate">{ann.title}</span>
                      <span className="text-[10px] text-slate-400 block mt-1 line-clamp-2 leading-relaxed">{ann.content}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "kudos" && (
            /* Tab 3: Quick Peer badging form */
            <div className="p-3.5 space-y-3.5 flex-1 flex flex-col justify-between min-h-0">
              
              <form onSubmit={handleMobileAwardSubmit} className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest text-slate-400 block border-b border-slate-800 pb-1">
                  MOBILE RECOGNITION BLOCK
                </span>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Recipient</label>
                  <select
                    required
                    value={mobReceiverId}
                    onChange={(e) => setMobReceiverId(e.target.value)}
                    className="w-full text-[10.5px] bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-300 cursor-pointer focus:outline-none"
                  >
                    <option value="">Choose partner...</option>
                    {otherEmployeesList.map(e => (
                      <option key={e.id} value={e.id}>{e.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Selected Badge</label>
                  <select
                    value={mobBadge}
                    onChange={(e) => setMobBadge(e.target.value)}
                    className="w-full text-[10.5px] bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-300 cursor-pointer focus:outline-none"
                  >
                    <option value="Team Player">🏆 Team Player</option>
                    <option value="Innovator">💡 Innovator</option>
                    <option value="Leadership Star">🧭 Leadership Star</option>
                    <option value="Problem Solver">💻 Problem Solver</option>
                    <option value="Culture Champion">❤️ Culture Champion</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Motivation</label>
                  <textarea
                    required
                    rows={3}
                    value={mobMessage}
                    onChange={(e) => setMobMessage(e.target.value)}
                    placeholder="Thanks for contributing mobile code..."
                    className="w-full text-[10.5px] bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 resize-none focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!mobReceiverId || !mobMessage.trim()}
                  className="w-full py-2.5 bg-cyan-500 hover:bg-cyan-600 font-bold text-[10px] text-slate-950 rounded-xl"
                >
                  Publish Kudos (+50 points)
                </button>
              </form>

              <div className="space-y-1">
                <span className="text-[8px] uppercase tracking-wider text-slate-400 block font-bold">Latest Global Badges</span>
                <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
                  {kudosList.slice(0, 3).map(k => (
                    <div key={k.id} className="p-2 rounded bg-slate-950 border border-slate-800 text-[10px] leading-relaxed shrink-0 w-36">
                      <span className="font-bold text-slate-200 block truncate">{k.receiverName}</span>
                      <span className="text-[8px] text-amber-500 font-mono block truncate">{k.badge}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

        {/* Dynamic iOS Home bar indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 rounded-full bg-slate-800 z-50 pointer-events-none" />

        {/* Operating system bottom navigation tab clicks bar */}
        <div className="h-14 border-t border-slate-900 bg-slate-950 flex items-center justify-between px-6 z-40 shrink-0 select-none">
          <button 
            onClick={() => setActiveTab("chat")}
            className={`flex flex-col items-center gap-1 transition ${activeTab === "chat" ? "text-cyan-400 font-semibold" : "text-slate-500 hover:text-slate-300"}`}
          >
            <Bot className="w-4 h-4" />
            <span className="text-[8px] uppercase font-bold tracking-widest block scale-90">Intel AI</span>
          </button>

          <button 
            onClick={() => setActiveTab("alerts")}
            className={`flex flex-col items-center gap-1 transition ${activeTab === "alerts" ? "text-cyan-400 font-semibold" : "text-slate-500 hover:text-slate-300"}`}
          >
            <Megaphone className="w-4 h-4" />
            <span className="text-[8px] uppercase font-bold tracking-widest block scale-90">Inbox</span>
          </button>

          <button 
            onClick={() => setActiveTab("kudos")}
            className={`flex flex-col items-center gap-1 transition ${activeTab === "kudos" ? "text-cyan-400 font-semibold" : "text-slate-500 hover:text-slate-300"}`}
          >
            <Award className="w-4 h-4" />
            <span className="text-[8px] uppercase font-bold tracking-widest block scale-90">Kudos</span>
          </button>
        </div>

      </div>

    </div>
  );
};
