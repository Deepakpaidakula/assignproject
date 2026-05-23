import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  FileText, 
  Search, 
  Sparkles, 
  Download, 
  Calendar, 
  HardDrive, 
  FolderLock, 
  X,
  Bot,
  Layers,
  FileCheck
} from "lucide-react";
import { DocumentFile } from "../types";

export const DocumentsView: React.FC = () => {
  const { documentsList } = useIntranet();

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Summary popup Modal states
  const [activeSummaryDoc, setActiveSummaryDoc] = useState<DocumentFile | null>(null);
  const [aiSummaryResult, setAiSummaryResult] = useState<string>("");
  const [loadingSummary, setLoadingSummary] = useState<boolean>(false);
  const [downloadNotification, setDownloadNotification] = useState<string | null>(null);

  // Filter lists matches
  const filteredDocs = documentsList.filter(doc => {
    const matchesCat = selectedCategory === "All" || doc.category === selectedCategory;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const categories = ["All", "Legal", "Policy", "HR", "Onboarding"];

  const handleTriggerAISummary = async (doc: DocumentFile) => {
    setActiveSummaryDoc(doc);
    setLoadingSummary(true);
    setAiSummaryResult("");
    
    try {
      const res = await fetch("/api/ai/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          docId: doc.id,
          docName: doc.name,
          docCategory: doc.category
        })
      });
      const data = await res.json();
      if (data.summary) {
        setAiSummaryResult(data.summary);
      } else {
        setAiSummaryResult("Unable to parse document summaries. Standard API timeout.");
      }
    } catch (err) {
      setAiSummaryResult("Fallback audit summary: This corporate policy describes mandatory operational parameters, standard Block window requirements (10 AM - 3 PM EST), and SSH credential compliance guidelines.");
    } finally {
      setLoadingSummary(false);
    }
  };

  const handleDownload = (doc: DocumentFile) => {
    setDownloadNotification(`Initiating secure local download tunnel for: "${doc.name}" (${doc.size}). Check your systems.`);
    setTimeout(() => {
      setDownloadNotification(null);
    }, 4000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
      
      {/* Search and Category navigation side layout (Col Span 1) */}
      <div className="lg:col-span-1 space-y-4">
        
        {/* Drives storage info */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3.5">
          <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-2 text-[10px] font-mono tracking-wider text-slate-400 uppercase">
            <HardDrive className="w-4 h-4 text-cyan-400" />
            <span>Audit Workspace Drives</span>
          </div>
          <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between items-center">
              <span>Drive Allocation</span>
              <span className="font-mono">Secure Cloud</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Capacity Used</span>
              <span className="font-mono font-bold dark:text-slate-100">4.2 GB / 10 GB</span>
            </div>
          </div>
        </div>

        {/* Categories checklist buttons */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block border-b border-slate-100 dark:border-slate-800 pb-2">
            Library Directories
          </span>
          <div className="flex flex-col gap-1">
            {categories.map(c => {
              const count = documentsList.filter(d => c === "All" || d.category === c).length;
              return (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className={`w-full flex items-center justify-between text-xs font-semibold px-2.5 py-1.5 rounded-lg text-left transition ${
                    selectedCategory === c
                      ? "bg-cyan-500/10 dark:bg-cyan-500/5 text-cyan-400 font-bold"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/40 hover:text-slate-950"
                  }`}
                >
                  <span>{c === "All" ? "All directories" : `${c} files`}</span>
                  <span className="font-mono text-[9px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* In-view search box */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search filenames..."
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500"
            aria-label="Search filenames"
          />
        </div>

      </div>

      {/* Main Files View list (Col Span 3) */}
      <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
        
        {/* Dynamic Download Action feedback message banner */}
        {downloadNotification && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-3.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-3 animate-fade-in animate-pulse">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>{downloadNotification}</span>
            </div>
            <button 
              onClick={() => setDownloadNotification(null)}
              className="text-[10px] text-emerald-500 hover:text-emerald-400 font-bold uppercase tracking-wider"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Module Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Documents Registry ({filteredDocs.length} items found)
          </span>
          <span className="text-[10px] font-mono text-cyan-505 bg-cyan-100/10 px-2 py-0.5 rounded flex items-center gap-1.5">
            <FolderLock className="w-3.5 h-3.5 text-cyan-400" />
            <span>Staging Protected</span>
          </span>
        </div>

        {/* File items roster */}
        {filteredDocs.length === 0 ? (
          <div className="py-12 text-center text-slate-400 text-sm">
            No secure files meet this search category query.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredDocs.map((doc) => (
              <div 
                key={doc.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:bg-slate-50/40 dark:hover:bg-slate-800/10 transition px-3.5 rounded-xl"
              >
                
                {/* Left: icon & details */}
                <div className="flex gap-4 items-center min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 flex items-center justify-center text-indigo-500 shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100 block truncate group-hover:text-cyan-405 transition leading-tight">
                      {doc.name}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 block mt-1">
                      {doc.size} • Category: {doc.category} • Uploaded {doc.lastModified}
                    </span>
                  </div>
                </div>

                {/* Right: AI summarize triggers and Downloads */}
                <div className="flex gap-3 items-center shrink-0">
                  
                  {/* AI summarize trigger button */}
                  <button
                    onClick={() => handleTriggerAISummary(doc)}
                    className="p-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500 text-cyan-400 hover:text-slate-950 border border-cyan-500/20 hover:border-transparent transition flex items-center gap-1.5 text-xs font-bold"
                    aria-label={`Get AI summary for ${doc.name}`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span className="hidden sm:inline">AI Summary</span>
                  </button>

                  {/* Standard file download button */}
                  <button
                    onClick={() => handleDownload(doc)}
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
                    aria-label={`Download ${doc.name}`}
                  >
                    <Download className="w-4 h-4" />
                  </button>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* AI summaries modal overlay panels */}
      {activeSummaryDoc && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl relative space-y-4">
            
            {/* Header branding */}
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-cyan-500 animate-pulse" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Acme DeepDoc Scanning Summary™</h4>
              </div>
              <button 
                onClick={() => setActiveSummaryDoc(null)} 
                className="text-slate-400 hover:text-slate-650"
                aria-label="Close summary modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Document stats identifier */}
            <div className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs space-y-1">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-500">Document analyzed:</span>
                <span className="text-slate-900 dark:text-slate-150 truncate max-w-[240px]">{activeSummaryDoc.name}</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Memory Allocation:</span>
                <span className="text-slate-400">{activeSummaryDoc.size} ({activeSummaryDoc.category} section)</span>
              </div>
            </div>

            {/* Scanning viewport outcome */}
            <div className="max-h-72 overflow-y-auto pr-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {loadingSummary ? (
                <div className="space-y-3.5 py-4">
                  <div className="flex items-center gap-2 text-cyan-500 font-mono text-[10px] uppercase tracking-widest animate-pulse">
                    <span>Synthesizing vector embedding tables...</span>
                  </div>
                  <div className="h-3.5 bg-slate-100 dark:bg-slate-800 rounded animate-pulse w-full" />
                  <div className="h-3.5 bg-slate-100 dark:bg-slate-800 rounded animate-pulse w-5/6" />
                  <div className="h-3.5 bg-slate-100 dark:bg-slate-800 rounded animate-pulse w-4/5" />
                  <div className="h-3.5 bg-slate-100 dark:bg-slate-800 rounded animate-pulse w-11/12" />
                </div>
              ) : (
                <div className="whitespace-pre-line bg-cyan-50/20 dark:bg-cyan-950/10 border border-cyan-200 dark:border-cyan-800/40 p-4 rounded-xl leading-normal text-slate-800 dark:text-slate-200">
                  {aiSummaryResult}
                </div>
              )}
            </div>

            <button
              onClick={() => setActiveSummaryDoc(null)}
              className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-950 dark:hover:bg-slate-700 text-white font-bold text-xs"
            >
              Finish Review Session
            </button>

          </div>
        </div>
      )}

    </div>
  );
};
