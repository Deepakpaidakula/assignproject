import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  Megaphone, 
  Search, 
  Check, 
  Clock, 
  AlertCircle, 
  Plus, 
  X,
  Eye,
  CheckCircle,
  Pin
} from "lucide-react";
import { Announcement, PriorityLevel } from "../types";

export const AnnouncementsView: React.FC = () => {
  const { 
    currentUser, 
    announcementsList, 
    acknowledgeAnnouncement, 
    createAnnouncement,
    employeesList 
  } = useIntranet();

  const [activeFilter, setActiveFilter] = useState<"all" | "unread" | "high" | "dept">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  // Create Announcement form overlay state
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>("");
  const [newContent, setNewContent] = useState<string>("");
  const [newPriority, setNewPriority] = useState<PriorityLevel>("medium");
  const [newVisibility, setNewVisibility] = useState<string>("all");

  const totalPersonnel = employeesList.length;

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const visibilityArray = newVisibility === "all" ? ["all"] : [newVisibility];
    createAnnouncement(newTitle, newContent, newPriority, visibilityArray);

    // Reset Form
    setNewTitle("");
    setNewContent("");
    setNewPriority("medium");
    setNewVisibility("all");
    setShowCreateForm(false);
  };

  // Filter lists dynamically
  const filteredAnnouncements = announcementsList.filter(ann => {
    // 1. Term Search
    const matchesSearch = ann.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ann.content.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    // 2. Department Visibility Checks (Exclude department visibility silo mismatch)
    const isDeptVisible = ann.visibility.includes("all") || 
                         ann.visibility.some(v => v.toLowerCase() === currentUser.department.toLowerCase());
    
    // Admins and HR can see everything for audit, other employees are restricted by Visibilities
    const hasRoleVis = currentUser.role === "Admin" || currentUser.role === "HR" || isDeptVisible;
    if (!hasRoleVis) return false;

    // 3. Tab Filters
    if (activeFilter === "unread") return !ann.readBy.includes(currentUser.id);
    if (activeFilter === "high") return ann.priority === "high";
    if (activeFilter === "dept") return ann.visibility.includes(currentUser.department);
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Navigation Headers and Utilities */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Tab Filters */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-850 rounded-xl w-fit">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              activeFilter === "all"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-cyan-400 font-bold shadow-sm"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            All Announcements
          </button>
          
          <button
            onClick={() => setActiveFilter("unread")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold relative ${
              activeFilter === "unread"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-cyan-400 font-bold shadow-sm"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            <span>Unread</span>
          </button>

          <button
            onClick={() => setActiveFilter("high")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              activeFilter === "high"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-cyan-400 font-bold shadow-sm"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            High Priority
          </button>

          <button
            onClick={() => setActiveFilter("dept")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              activeFilter === "dept"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-cyan-400 font-bold shadow-sm"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            My Guild
          </button>
        </div>

        {/* Global Utilities */}
        <div className="flex items-center gap-3">
          
          {/* Fuzzy Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search announcements..."
              className="pl-9 pr-4 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500 w-60"
              aria-label="Search announcements"
            />
          </div>

          {/* RBAC creation utilities */}
          {(currentUser.role === "Admin" || currentUser.role === "HR") && (
            <button
              onClick={() => setShowCreateForm(true)}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-xl text-slate-950 font-bold text-xs tracking-wide flex items-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Alert</span>
            </button>
          )}

        </div>

      </div>

      {/* Slideout Creator Overlay Form */}
      {showCreateForm && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-md shadow-slate-100 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>Broadcast Official Announcement</span>
            </h4>
            <button onClick={() => setShowCreateForm(false)} className="text-slate-400 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleCreateAnnouncement} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Announcement Title</label>
                <input
                   type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Critical SSH Certificate updates required..."
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-3 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Priority Level</label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-lg p-3 text-slate-900 dark:text-slate-100 cursor-pointer focus:outline-none"
                >
                  <option value="low">Low - General Info</option>
                  <option value="medium">Medium - Action Optional</option>
                  <option value="high">High - Action Mandatory (Pins)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Body Specifications</label>
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Draft deep corporate notification guidelines..."
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-3 text-slate-900 dark:text-slate-100 resize-none focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Target Visibility</label>
                <select
                  value={newVisibility}
                  onChange={(e) => setNewVisibility(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-955 border border-slate-200 dark:border-slate-800 rounded-lg p-3 text-slate-900 dark:text-slate-100 cursor-pointer focus:outline-none"
                >
                  <option value="all">All Departments Visibility</option>
                  <option value="Engineering">Engineering Department Only</option>
                  <option value="HR">HR Department Only</option>
                  <option value="Marketing">Marketing Only</option>
                  <option value="Product">Product Only</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 text-xs font-semibold"
              >
                Discard
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold text-xs text-slate-950"
              >
                Broadcast System
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Display Filtered Announcements */}
      {filteredAnnouncements.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <AlertCircle className="w-10 h-10 text-slate-350 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">No announcements match this search criteria.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredAnnouncements.map((ann) => {
            const hasRead = ann.readBy.includes(currentUser.id);
            const hasAck = ann.acknowledgedBy.includes(currentUser.id);
            const isUrgent = ann.priority === "high";

            // Reading counts simulation
            const readProgress = Math.round((ann.readBy.length / totalPersonnel) * 100);
            const ackProgress = Math.round((ann.acknowledgedBy.length / totalPersonnel) * 100);

            return (
              <div 
                key={ann.id}
                className={`bg-white dark:bg-slate-900 border rounded-2xl overflow-hidden transition-all duration-300 relative ${
                  isUrgent 
                    ? "border-rose-500/30 shadow-[0_4px_20px_rgba(244,63,94,0.05)]" 
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                {/* Priority ribbon banner */}
                <div className={`h-1.5 w-full ${
                  ann.priority === "high" ? "bg-rose-500" : ann.priority === "medium" ? "bg-amber-400" : "bg-cyan-400"
                }`} />

                <div className="p-6 space-y-4">
                  
                  {/* Metadata Header line */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-50 dark:border-slate-850 pb-3">
                    <div className="flex items-center gap-2.5">
                      <img 
                        src={ann.authorAvatar} 
                        alt={ann.authorName} 
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full border border-slate-100 dark:border-slate-800 object-cover pointer-events-none"
                      />
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-200 block">{ann.authorName}</span>
                        <span className="text-[10px] font-mono text-slate-400 block">{ann.date} • Visibility: {ann.visibility.join(", ")}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 items-center">
                      {ann.pinned && (
                        <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                          <Pin className="w-3 h-3 text-amber-500" />
                          <span>Pinned</span>
                        </span>
                      )}
                      
                      <span className={`text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border ${
                        ann.priority === "high" 
                          ? "text-rose-500 bg-rose-500/10 border-rose-500/20 animate-pulse" 
                          : ann.priority === "medium" 
                          ? "text-amber-500 bg-amber-500/10 border-amber-500/10" 
                          : "text-cyan-500 bg-cyan-500/10 border-cyan-500/15"
                      }`}>
                        {ann.priority} Priority
                      </span>
                    </div>
                  </div>

                  {/* Body Title & Text Content */}
                  <div className="space-y-2">
                    <h5 className="text-base font-bold text-slate-950 dark:text-white leading-tight">
                      {ann.title}
                    </h5>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                      {ann.content}
                    </p>
                  </div>                  {/* Operational Metrics Section (Read receipt trackers) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 p-4 rounded-xl">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-cyan-400" />
                          <span>READ RATIO</span>
                        </span>
                        <span>{readProgress}% ({ann.readBy.length}/{totalPersonnel})</span>
                      </div>
                      <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-405 rounded-full" style={{ width: `${readProgress}%` }} />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono font-bold text-slate-400">
                        <span className="flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>ACKNOWLEDGEMENT RATE</span>
                        </span>
                        <span>{ackProgress}% ({ann.acknowledgedBy.length}/{totalPersonnel})</span>
                      </div>
                      <div className="h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${ackProgress}%` }} />
                      </div>
                    </div>
                  </div>

                  {/* Interactive Ack buttons */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-slate-400 italic">
                      {hasAck ? "✓ You acknowledged this update (+10 Points earned)" : "Electronic signature required"}
                    </span>

                    <button
                      onClick={() => acknowledgeAnnouncement(ann.id)}
                      disabled={hasAck}
                      className={`px-4 py-2 rounded-xl font-bold text-xs tracking-wide transition flex items-center gap-2 ${
                        hasAck
                          ? "bg-slate-100 dark:bg-slate-950/20 text-slate-400 border border-transparent"
                          : "bg-emerald-500 hover:bg-emerald-600 text-slate-950 cursor-pointer shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      <span>{hasAck ? "Acknowledged" : "Acknowledge Update"}</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
