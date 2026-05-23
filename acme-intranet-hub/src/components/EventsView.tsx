import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Video, 
  Plus, 
  Check, 
  Slash,
  Eye,
  X,
  PlusCircle,
  Link
} from "lucide-react";

export const EventsView: React.FC = () => {
  const { currentUser, eventsList, rsvpToEvent, createEvent } = useIntranet();

  const [filterType, setFilterType] = useState<"all" | "townhall" | "social" | "hackathon">("all");
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);

  // New Event Form State
  const [title, setTitle] = useState<string>("");
  const [desc, setDesc] = useState<string>("");
  const [date, setDate] = useState<string>("");
  const [time, setTime] = useState<string>("");
  const [type, setType] = useState<"townhall" | "social" | "hackathon">("social");
  const [location, setLocation] = useState<string>("");
  const [image, setImage] = useState<string>("");

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim() || !date || !time) return;

    createEvent(title, desc, date, time, type, location, image || undefined);

    // Reset Form
    setTitle("");
    setDesc("");
    setDate("");
    setTime("");
    setType("social");
    setLocation("");
    setImage("");
    setShowCreateForm(false);
  };

  const filteredEvents = eventsList.filter(evt => {
    if (filterType === "all") return true;
    return evt.type === filterType;
  });

  return (
    <div className="space-y-6">
      
      {/* Utilities header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Toggle Filters */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-850 rounded-xl w-fit">
          <button
            onClick={() => setFilterType("all")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              filterType === "all"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-cyan-400 font-bold shadow-sm"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            All Events
          </button>
          <button
            onClick={() => setFilterType("townhall")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              filterType === "townhall"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-cyan-400 font-bold shadow-sm"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            Town Halls
          </button>
          <button
            onClick={() => setFilterType("hackathon")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              filterType === "hackathon"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-cyan-400 font-bold shadow-sm"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            Hackathons
          </button>
          <button
            onClick={() => setFilterType("social")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
              filterType === "social"
                ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-cyan-400 font-bold shadow-sm"
                : "text-slate-500 hover:text-slate-805"
            }`}
          >
            Socials & AMA
          </button>
        </div>

        {/* RBAC Event creation button */}
        {(currentUser.role === "Admin" || currentUser.role === "HR") && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-xl text-slate-950 font-bold text-xs tracking-wide flex items-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Register Event</span>
          </button>
        )}

      </div>

      {/* Slideout Creator Overlay Form */}
      {showCreateForm && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-md shadow-slate-100 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-805 pb-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-cyan-400" />
              <span>Configure Corporate Calendar Block</span>
            </h4>
            <button onClick={() => setShowCreateForm(false)} className="text-slate-400 hover:text-slate-650">
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleCreateEvent} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1 sm:col-span-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Event Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. NextJS 15 Lunch & Learn session..."
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-404 block">Event Node Genre</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 cursor-pointer focus:outline-none"
                >
                  <option value="social">Social & AMA</option>
                  <option value="townhall">Town Hall Update</option>
                  <option value="hackathon">Hackathon Challenge</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Date scheduled</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 focus:outline-none cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-404 block">Block Windows</label>
                <input
                  type="text"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="e.g. 10:00 AM - 11:30 AM EST"
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-404 block">Meeting Location / Link</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Zoom video / SF Lounge"
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-404 block">Cover Illustration URL</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="Pexels/Unsplash link (Optional)"
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">General Description</label>
              <textarea
                required
                rows={3}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Detail meeting topics and zoom credentials guidelines..."
                className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 resize-none focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-805 text-slate-600 dark:text-slate-350 text-xs font-semibold"
              >
                Discard
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold text-xs text-slate-950"
              >
                Schedule Block
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Events bento layout list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((evt) => {
          const hasRsvp = evt.rsvpList.includes(currentUser.id);

          return (
            <div key={evt.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between transition-colors">
              <div>
                {/* Event Cover Photo */}
                <div className="h-44 bg-slate-105 text-white relative">
                  <img 
                    src={evt.image} 
                    alt={evt.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-75 pointer-events-none"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950 to-transparent">
                    <span className="text-[10px] font-mono tracking-wider font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-2 py-0.5 rounded-full capitalize">
                      {evt.type}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3.5">
                  <h4 className="font-bold text-base text-slate-950 dark:text-white leading-tight">
                    {evt.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed line-clamp-3">
                    {evt.description}
                  </p>

                  {/* Date details panel */}
                  <div className="space-y-2 border-t border-b border-slate-100 dark:border-slate-850 py-3 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center gap-2.5">
                      <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{evt.date} • {evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                    {evt.meetingLink && (
                      <div className="flex items-center gap-2.5">
                        <Video className="w-4 h-4 text-cyan-400 shrink-0" />
                        <a 
                          href={evt.meetingLink}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank" 
                          rel="noreferrer" 
                          className="text-cyan-600 dark:text-cyan-400 hover:underline truncate"
                        >
                          Join Video broadcast HQ
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom RSVPs button tracker */}
              <div className="p-5 border-t border-slate-50 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/20 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  {evt.rsvpList.length} Attending
                </span>

                <button
                  onClick={() => rsvpToEvent(evt.id)}
                  className={`px-4.5 py-2 rounded-xl text-xs font-bold tracking-wide transition flex items-center gap-2 ${
                    hasRsvp
                      ? "bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold cursor-pointer"
                      : "bg-slate-950 hover:bg-slate-850 text-cyan-400 border border-cyan-500/20 cursor-pointer"
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>{hasRsvp ? "Going" : "RSVP Here"}</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
