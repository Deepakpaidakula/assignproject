import React, { useState, useEffect } from "react";
import { IntranetProvider, useIntranet } from "./store/IntranetContext";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { DashboardView } from "./components/DashboardView";
import { SocialFeedView } from "./components/SocialFeedView";
import { AnnouncementsView } from "./components/AnnouncementsView";
import { PeopleDirectoryView } from "./components/PeopleDirectoryView";
import { RecognitionView } from "./components/RecognitionView";
import { EventsView } from "./components/EventsView";
import { KnowledgeHubView } from "./components/KnowledgeHubView";
import { DocumentsView } from "./components/DocumentsView";
import { MediaGalleryView } from "./components/MediaGalleryView";
import { AdminCommandCenterView } from "./components/AdminCommandCenterView";
import { MobileAppSimulator } from "./components/MobileAppSimulator";
import { 
  X, 
  Search, 
  Users, 
  FileText, 
  Megaphone, 
  BookOpen, 
  Sparkles 
} from "lucide-react";

const PortalMainContent: React.FC = () => {
  const { 
    activeView, 
    setActiveView, 
    isMobileSimulatorOpen,
    employeesList,
    postsList,
    announcementsList,
    articlesList,
    documentsList
  } = useIntranet();

  // Color theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  // Search Modal state
  const [showSearchModal, setShowSearchModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Manage dark mode HTML body classes
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Keyboard shortcut for Search Modal (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setShowSearchModal(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Dispatch fuzzy check indexing
  const getSearchResults = () => {
    if (!searchQuery.trim()) return { employees: [], announcements: [], articles: [], documents: [] };
    const q = searchQuery.toLowerCase();

    return {
      employees: employeesList.filter(e => e.name.toLowerCase().includes(q) || e.title.toLowerCase().includes(q) || e.skills.some(s => s.toLowerCase().includes(q))),
      announcements: announcementsList.filter(a => a.title.toLowerCase().includes(q) || a.content.toLowerCase().includes(q)),
      articles: articlesList.filter(art => art.title.toLowerCase().includes(q) || art.content.toLowerCase().includes(q)),
      documents: documentsList.filter(d => d.name.toLowerCase().includes(q))
    };
  };

  const results = getSearchResults();
  const hasResults = results.employees.length > 0 || 
                     results.announcements.length > 0 || 
                     results.articles.length > 0 || 
                     results.documents.length > 0;

  // Render view router
  const renderViewContent = () => {
    switch (activeView) {
      case "dashboard": return <DashboardView />;
      case "feed": return <SocialFeedView />;
      case "announcements": return <AnnouncementsView />;
      case "directory": return <PeopleDirectoryView />;
      case "recognition": return <RecognitionView />;
      case "events": return <EventsView />;
      case "knowledge": return <KnowledgeHubView />;
      case "documents": return <DocumentsView />;
      case "gallery": return <MediaGalleryView />;
      case "admin": return <AdminCommandCenterView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-250">
      
      {/* Left Sidebar Layout */}
      <Sidebar />

      {/* Main viewport area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Sticky Header */}
        <Header 
          onSearchClick={() => setShowSearchModal(true)} 
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />

        {/* Core dynamic content viewport scrollbox */}
        <main className="flex-1 overflow-y-auto p-8 max-w-7xl mx-auto w-full">
          {renderViewContent()}
        </main>

      </div>

      {/* Interactive Mobile Simulator Overlay App */}
      {isMobileSimulatorOpen && <MobileAppSimulator />}

      {/* Cmd+K Fuzzy Global Search Modal overlay */}
      {showSearchModal && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-start justify-center pt-[15vh] z-50 p-4 animate-fade-in select-none">
          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 rounded-3xl max-w-lg w-full shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col min-h-72">
            
            {/* Input line searches */}
            <div className="p-4 border-b border-slate-150 dark:border-slate-850 flex items-center justify-between gap-3">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                aria-label="Search intranet records"
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search teammates, handbooks, files, or notifications..."
                className="flex-1 text-slate-800 dark:text-slate-100 placeholder-slate-400 bg-transparent focus:outline-none text-xs"
              />
              <button 
                onClick={() => {
                  setShowSearchModal(false);
                  setSearchQuery("");
                }}
                className="p-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-705 text-slate-500"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Results listing */}
            <div className="flex-1 max-h-96 overflow-y-auto p-4 space-y-4">
              {!searchQuery.trim() ? (
                <div className="text-center py-8 text-slate-400 text-xs text-left space-y-1">
                  <p className="font-semibold text-slate-500 dark:text-slate-350 flex items-center gap-1.5 justify-center">
                    <Sparkles className="w-4 h-4 text-cyan-500" />
                    <span>Fuzzy Directory Indexes Matching</span>
                  </p>
                  <p className="pt-2 text-[11px]">Type query indices above (e.g. Try typing "Sarah" or "AWS").</p>
                </div>
              ) : !hasResults ? (
                <div className="text-center py-8 text-slate-400 text-xs">
                  No records matching your search query indices found inside sandbox hub.
                </div>
              ) : (
                <div className="space-y-4 text-left">
                  
                  {/* Category: Employee Teammates */}
                  {results.employees.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">Teammates Directory</span>
                      <div className="space-y-1">
                        {results.employees.map(emp => (
                          <div
                            key={emp.id}
                            onClick={() => {
                              setActiveView("directory");
                              setShowSearchModal(false);
                            }}
                            className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850 flex justify-between items-center cursor-pointer border border-transparent hover:border-slate-150 dark:hover:border-slate-800"
                          >
                            <div className="flex gap-2 items-center min-w-0">
                              <img src={emp.avatar} alt={emp.name} className="w-6.5 h-6.5 rounded-full object-cover" />
                              <div className="min-w-0">
                                <span className="text-xs font-bold text-slate-905 dark:text-slate-105 block truncate">{emp.name}</span>
                                <span className="text-[10px] text-slate-405 block truncate">{emp.title}</span>
                              </div>
                            </div>
                            <Users className="w-4 h-4 text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Category: Wiki handbooks */}
                  {results.articles.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">Wiki Handbooks</span>
                      <div className="space-y-1">
                        {results.articles.map(art => (
                          <div
                            key={art.id}
                            onClick={() => {
                              setActiveView("knowledge");
                              setShowSearchModal(false);
                            }}
                            className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850 flex justify-between items-center cursor-pointer border border-transparent hover:border-slate-150 dark:hover:border-slate-800"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="text-xs font-bold text-slate-905 dark:text-slate-105 block truncate">{art.title}</span>
                              <span className="text-[10px] text-slate-405 block truncate italic">Handbooks archive in {art.category}</span>
                            </div>
                            <BookOpen className="w-4 h-4 text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Category: File Attachments */}
                  {results.documents.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">Library Drive Documents</span>
                      <div className="space-y-1">
                        {results.documents.map(doc => (
                          <div
                            key={doc.id}
                            onClick={() => {
                              setActiveView("documents");
                              setShowSearchModal(false);
                            }}
                            className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850 flex justify-between items-center cursor-pointer border border-transparent hover:border-slate-150 dark:hover:border-slate-800"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="text-xs font-bold text-slate-905 dark:text-slate-105 block truncate">{doc.name}</span>
                              <span className="text-[10px] text-slate-405 block truncate">Secure PDF file: {doc.size}</span>
                            </div>
                            <FileText className="w-4 h-4 text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Category: Announcements */}
                  {results.announcements.length > 0 && (
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 block uppercase">Broadcast Alerts</span>
                      <div className="space-y-1">
                        {results.announcements.map(ann => (
                          <div
                            key={ann.id}
                            onClick={() => {
                              setActiveView("announcements");
                              setShowSearchModal(false);
                            }}
                            className="p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850 flex justify-between items-center cursor-pointer border border-transparent hover:border-slate-150 dark:hover:border-slate-800"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="text-xs font-bold text-slate-905 dark:text-slate-105 block truncate">{ann.title}</span>
                              <span className="text-[10px] text-slate-405 block truncate">Published: {ann.date}</span>
                            </div>
                            <Megaphone className="w-4 h-4 text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              )}
            </div>

            {/* Bottom help metrics */}
            <div className="p-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-150 dark:border-slate-850 text-[10px] font-mono text-center text-slate-450 justify-between flex">
              <span>ESC to dismiss modal</span>
              <span>⌘K to display anytime</span>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default function App() {
  return (
    <IntranetProvider>
      <PortalMainContent />
    </IntranetProvider>
  );
}
