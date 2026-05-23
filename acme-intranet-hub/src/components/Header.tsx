import React, { useState, useEffect, useRef } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Clock, 
  Check, 
  X,
  Megaphone,
  Award,
  Calendar,
  MessageSquare
} from "lucide-react";
import { AppNotification } from "../types";

interface HeaderProps {
  onSearchClick: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearchClick, isDarkMode, toggleDarkMode }) => {
  const { 
    currentUser, 
    notificationsList, 
    markNotificationAsRead, 
    markAllNotificationsAsRead,
    activeView,
    setActiveView
  } = useIntranet();

  const [time, setTime] = useState<string>("04:27");
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  // Simple current clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const timer = setInterval(updateTime, 10000);
    return () => clearInterval(timer);
  }, []);

  // Close notifications if clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Dynamic Page titles based on view ID
  const getViewTitle = () => {
    switch (activeView) {
      case "dashboard": return "Portal Dashboard";
      case "feed": return "Social Community";
      case "announcements": return "Official Announcements";
      case "directory": return "People & Org Chart";
      case "recognition": return "Peer Kudos & Badges";
      case "events": return "Events Calendar";
      case "knowledge": return "Wiki Knowledge Hub";
      case "documents": return "Documaster Library";
      case "gallery": return "Acme Media Gallery";
      case "admin": return "Command Center Control";
      default: return "Intranet Portal";
    }
  };

  const unreadNotifications = notificationsList.filter(n => !n.read);
  const notificationsCount = unreadNotifications.length;

  const handleNotificationClick = (notif: AppNotification) => {
    markNotificationAsRead(notif.id);
    setShowNotifications(false);
    
    // Redirect view depending on notification type
    if (notif.type === "announcement") setActiveView("announcements");
    else if (notif.type === "comment" || notif.type === "like") setActiveView("feed");
    else if (notif.type === "kudo") setActiveView("recognition");
    else if (notif.type === "event") setActiveView("events");
  };

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-40 transition-colors duration-250">
      {/* Active screen Title */}
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-bold text-slate-950 dark:text-white tracking-tight leading-none">
          {getViewTitle()}
        </h1>
        <div className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-mono text-slate-500 dark:text-slate-400 capitalize">
          {currentUser.role} View
        </div>
      </div>

      {/* Action utilities */}
      <div className="flex items-center gap-5">
        
        {/* Real-time Clock */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-850 text-xs font-mono text-slate-600 dark:text-slate-300">
          <Clock className="w-3.5 h-3.5 text-cyan-500" />
          <span>UTC: {time}</span>
        </div>

        {/* Global Search CMD+K Trigger */}
        <button
          onClick={onSearchClick}
          className="flex items-center gap-3 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700 transition group text-xs text-left w-48"
        >
          <Search className="w-4 h-4 text-slate-400 group-hover:scale-110 transition" />
          <span className="flex-1 text-slate-500 dark:text-slate-400">Search directory...</span>
          <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-0.5 rounded border border-slate-200 dark:border-slate-850 bg-slate-100 px-1.5 font-mono text-[9px] font-medium text-slate-500">
            ⌘K
          </kbd>
        </button>

        {/* Theme Toggler */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/40 dark:hover:bg-slate-850 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white border border-slate-150 dark:border-slate-850 transition"
          aria-label="Toggle dark and light screen backgrounds"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
        </button>

        {/* Notifications center overlay Anchor */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/40 dark:hover:bg-slate-850 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white border border-slate-150 dark:border-slate-850 transition relative"
            aria-label="View current network alerts"
          >
            <Bell className="w-4 h-4" />
            {notificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-rose-500 text-[10px] font-bold text-white flex items-center justify-center border-2 border-white dark:border-slate-900 shadow-[0_0_8px_rgba(244,63,94,0.5)] animate-pulse">
                {notificationsCount}
              </span>
            )}
          </button>

          {/* Notifications List Popup Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-[0_10px_30px_rgba(0,0,0,0.15)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)] z-50 overflow-hidden backdrop-blur-md">
              <div className="px-4 py-3 border-b border-slate-150 dark:border-slate-800/80 flex items-center justify-between">
                <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">Intranet Notifications</span>
                {notificationsCount > 0 && (
                  <button 
                    onClick={markAllNotificationsAsRead}
                    className="text-cyan-600 dark:text-cyan-400 hover:underline text-[11px] font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-850">
                {notificationsList.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 text-xs">
                    No notifications available. Clear sandbox.
                  </div>
                ) : (
                  notificationsList.map((notif) => {
                    const getIcon = () => {
                      switch (notif.type) {
                        case "announcement": return <Megaphone className="w-3.5 h-3.5 text-cyan-400" />;
                        case "kudo": return <Award className="w-3.5 h-3.5 text-amber-400" />;
                        case "event": return <Calendar className="w-3.5 h-3.5 text-emerald-400" />;
                        default: return <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />;
                      }
                    };

                    return (
                      <div 
                        key={notif.id}
                        onClick={() => handleNotificationClick(notif)}
                        className={`p-3.5 flex gap-3 text-left cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-850/40 transition relative ${
                          notif.read ? "opacity-60" : "bg-cyan-50/20 dark:bg-cyan-950/10"
                        }`}
                      >
                        {!notif.read && (
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 absolute left-2 top-1/2 -translate-y-1/2" />
                        )}
                        <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                          {getIcon()}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-xs font-semibold text-slate-950 dark:text-white block truncate">{notif.title}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400 block mt-0.5 line-clamp-2 leading-normal">{notif.message}</span>
                          <span className="text-[9px] font-mono text-slate-400 mt-1 block">
                            {new Date(notif.date).toLocaleDateString([], { month: "short", day: "numeric" })}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
