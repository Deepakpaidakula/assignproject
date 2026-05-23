import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  BookOpen, 
  Search, 
  Plus, 
  History, 
  Edit2, 
  X, 
  Check, 
  Eye, 
  Globe, 
  HelpCircle,
  FileText
} from "lucide-react";

export const KnowledgeHubView: React.FC = () => {
  const { currentUser, articlesList, addWikiArticle, updateWikiArticle } = useIntranet();

  const [searchQuery, setSearchQuery] = useState<string>(""),
        [selectedArticleId, setSelectedArticleId] = useState<string | null>(articlesList[0]?.id || null),
        [selectedCategory, setSelectedCategory] = useState<string>("All"),
        [showCreateForm, setShowCreateForm] = useState<boolean>(false),
        [isEditing, setIsEditing] = useState<boolean>(false);

  // Creation States
  const [newTitle, setNewTitle] = useState<string>("");
  const [newContent, setNewContent] = useState<string>("");
  const [newCategory, setNewCategory] = useState<"Engineering" | "HR" | "Product" | "Finance" | "Marketing">("HR");

  // Editing States
  const [editContent, setEditContent] = useState<string>("");
  const [editSummary, setEditSummary] = useState<string>("");

  const categories = ["All", "HR", "Engineering", "Product", "Finance", "Marketing"];

  const handleCreateArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    addWikiArticle(newTitle, newContent, newCategory);

    // Reset Form
    setNewTitle("");
    setNewContent("");
    setNewCategory("HR");
    setShowCreateForm(false);
  };

  const handleUpdateArticle = (e: React.FormEvent, articleId: string) => {
    e.preventDefault();
    if (!editContent.trim()) return;

    updateWikiArticle(articleId, editContent, editSummary);
    setIsEditing(false);
    setEditSummary("");
  };

  const startEditing = (content: string) => {
    setEditContent(content);
    setIsEditing(true);
  };

  // Filter list matching searches
  const filteredArticles = articlesList.filter(art => {
    const matchesCat = selectedCategory === "All" || art.category === selectedCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const selectedArticle = articlesList.find(a => a.id === selectedArticleId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
      
      {/* Article Navigation indices (Col Span 1) */}
      <div className="lg:col-span-1 space-y-4">
        
        {/* Category select buttons */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3.5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Handbooks Index</span>
            <button 
              onClick={() => setShowCreateForm(true)}
              className="p-1 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-cyan-400 hover:text-cyan-300"
              title="Publish wiki page"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex flex-col gap-1.5">
            {categories.map(c => {
              const count = articlesList.filter(a => c === "All" || a.category === c).length;
              return (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className={`w-full flex items-center justify-between text-xs font-semibold px-2.5 py-2 rounded-lg text-left transition ${
                    selectedCategory === c
                      ? "bg-cyan-500/10 dark:bg-cyan-500/5 text-cyan-400 font-bold"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/40 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  <span>{c === "All" ? "All handbooks" : `${c} Wiki`}</span>
                  <span className="font-mono text-[9px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Search bar inside Navigation index */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search wiki texts..."
            className="w-full pl-9 pr-4 py-2.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:border-cyan-500"
            aria-label="Search wiki articles"
          />
        </div>

        {/* List of articles */}
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
          {filteredArticles.map(art => (
            <button
              key={art.id}
              onClick={() => {
                setSelectedArticleId(art.id);
                setIsEditing(false);
              }}
              className={`w-full text-left p-3.5 rounded-xl border transition ${
                selectedArticleId === art.id
                  ? "bg-cyan-500/10 dark:bg-cyan-500/5 border-cyan-500 text-cyan-500"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-300 hover:border-slate-305 dark:hover:border-slate-750"
              }`}
            >
              <span className="text-xs font-bold block truncate leading-tight">{art.title}</span>
              <span className="text-[10px] text-slate-400 block mt-1">Ver {art.version} • {art.category}</span>
            </button>
          ))}
        </div>

      </div>

      {/* Article detail reader (Col Span 3) */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* Creator Overlay Form */}
        {showCreateForm && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-md space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <h4 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Create New Wiki Page Handbook</span>
              </h4>
              <button onClick={() => setShowCreateForm(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateArticle} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider block text-slate-400">Article Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. AWS Multi-Region Deployment Guidelines..."
                    className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 dark:text-slate-100 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider block text-slate-400">Category Node</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-3 cursor-pointer text-slate-700 dark:text-slate-300 focus:outline-none"
                  >
                    <option value="HR">HR Handbook</option>
                    <option value="Engineering">Engineering Handbook</option>
                    <option value="Product">Product Roadmap</option>
                    <option value="Finance">Finance Subsidy</option>
                    <option value="Marketing">Brand Assets</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider block text-slate-400">Content Mark Book</label>
                <textarea
                  required
                  rows={8}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Draft full policy details in rich markdown layout..."
                  className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-900 resize-none font-mono focus:outline-none"
                />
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
                  Publish Wiki
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Selected wiki viewport */}
        {selectedArticle ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 transition-colors">
            
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-cyan-400 uppercase font-bold bg-cyan-950/65 px-2 py-0.5 rounded border border-cyan-800">
                  {selectedArticle.category} Document
                </span>
                <h2 className="text-xl font-bold text-slate-950 dark:text-white mt-2 leading-tight">
                  {selectedArticle.title}
                </h2>
                <span className="text-xs text-slate-400 block mt-1">
                  Last Updated: {selectedArticle.lastUpdated} by {selectedArticle.authorName === currentUser.name ? "You" : selectedArticle.authorName} • Version {selectedArticle.version}
                </span>
              </div>

              {!isEditing && (
                <button
                  onClick={() => startEditing(selectedArticle.content)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-300 text-xs font-semibold tracking-wide flex items-center gap-1.5 transition whitespace-nowrap select-none"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Revise Page</span>
                </button>
              )}
            </div>

            {isEditing ? (
              /* Editor view screen */
              <form onSubmit={(e) => handleUpdateArticle(e, selectedArticle.id)} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider block text-slate-400">Content text editing</label>
                  <textarea
                    rows={12}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full text-xs font-mono bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-805 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider block text-slate-400">Revision Summary</label>
                  <input
                    type="text"
                    required
                    value={editSummary}
                    onChange={(e) => setEditSummary(e.target.value)}
                    placeholder="Describe your edits (e.g. Added Q2 health subsidy changes)..."
                    className="w-full text-xs bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg p-3 text-slate-800 dark:text-slate-100 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-350 text-xs font-semibold"
                  >
                    Discard Changes
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 font-bold text-xs text-slate-950"
                  >
                    Commit Version
                  </button>
                </div>
              </form>
            ) : (
              /* Reader screen */
              <div className="space-y-6">
                <div className="text-sm text-slate-705 dark:text-slate-300 leading-relaxed whitespace-pre-line border-b border-slate-100 dark:border-slate-850 pb-6">
                  {selectedArticle.content}
                </div>

                {/* Sub Features - Version update log histories */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-404 flex items-center gap-1.5 uppercase">
                    <History className="w-4 h-4 text-cyan-400" />
                    <span>Audit Version History ({selectedArticle.history.length})</span>
                  </h4>

                  <div className="space-y-3 pl-1">
                    {selectedArticle.history.map((log, idx) => (
                      <div key={idx} className="flex gap-3 text-xs justify-between leading-normal border-l border-slate-200 dark:border-slate-800 pl-4 py-0.5 relative">
                        {/* nodes bullet */}
                        <div className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-800 absolute -left-1.5 top-1.5 border border-white" />
                        <div>
                          <span className="font-bold text-slate-900 dark:text-white block">Version {log.version}</span>
                          <span className="text-[11px] text-slate-450 block mt-0.5">{log.summary}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[11px] text-slate-450 block font-semibold">{log.updatedBy}</span>
                          <span className="text-[10px] text-slate-400 font-mono block">{log.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>
        ) : (
          <div className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-400">Select any wiki handbook link index.</p>
          </div>
        )}

      </div>

    </div>
  );
};
