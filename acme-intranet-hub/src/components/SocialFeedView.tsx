import React, { useState } from "react";
import { useIntranet } from "../store/IntranetContext";
import { 
  MessageSquare, 
  ThumbsUp, 
  Send, 
  HelpCircle, 
  BarChart2, 
  Share2, 
  Hash, 
  Image, 
  User,
  Filter
} from "lucide-react";
import { Department, Post } from "../types";

export const SocialFeedView: React.FC = () => {
  const { 
    currentUser, 
    postsList, 
    createPost, 
    likePost, 
    reactToPost, 
    voteInPoll, 
    addComment 
  } = useIntranet();

  // Filter States
  const [selectedDept, setSelectedDept] = useState<Department>("All");
  
  // Create Post States
  const [newPostContent, setNewPostContent] = useState<string>("");
  const [newPostHashtags, setNewPostHashtags] = useState<string>("");
  const [newPostMedia, setNewPostMedia] = useState<string>("");
  const [showPollCreator, setShowPollCreator] = useState<boolean>(false);
  const [pollOptions, setPollOptions] = useState<string[]>(["", ""]);

  // Comments & Expand Drawer state
  const [expandedCommentsPostId, setExpandedCommentsPostId] = useState<string | null>(null);
  const [newCommentTexts, setNewCommentTexts] = useState<Record<string, string>>({});

  // Pagination bounds (infinite scroll simulation)
  const [visiblePostsCount, setVisiblePostsCount] = useState<number>(5);

  const departments: Department[] = ["All", "Engineering", "HR", "Finance", "Marketing", "Operations", "Product"];

  // Filtered post items based on selectedDept visibility
  const filteredPosts = postsList.filter(post => {
    if (selectedDept === "All") return true;
    return post.authorDepartment === selectedDept;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    // Parse hashtags
    const parsedHashtags = newPostHashtags
      .split(",")
      .map(t => t.trim().replace("#", ""))
      .filter(t => t.length > 0);

    createPost(
      newPostContent, 
      newPostMedia || undefined, 
      parsedHashtags, 
      showPollCreator ? pollOptions.filter(o => o.trim()) : undefined
    );

    // Reset Form
    setNewPostContent("");
    setNewPostHashtags("");
    setNewPostMedia("");
    setShowPollCreator(false);
    setPollOptions(["", ""]);
  };

  const handleAddComment = (postId: string) => {
    const text = newCommentTexts[postId] || "";
    if (!text.trim()) return;
    addComment(postId, text);
    setNewCommentTexts(prev => ({ ...prev, [postId]: "" }));
  };

  const handleAddPollOption = () => {
    if (pollOptions.length < 5) {
      setPollOptions([...pollOptions, ""]);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
      
      {/* Feed Area (Col Span 3) */}
      <div className="xl:col-span-3 space-y-6">
        
        {/* Post Creation Panel */}
        <form onSubmit={handleCreatePost} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex gap-4">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-800"
            />
            <div className="flex-1">
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Share technical milestones or team updates, Sarah..."
                className="w-full bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 rounded-xl p-3 text-sm text-slate-805 dark:text-slate-150 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/30 min-h-24 resize-none transition-all"
                aria-label="Create a post"
              />
            </div>
          </div>

          {/* Optional Poll Fields */}
          {showPollCreator && (
            <div className="bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-850 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                <span>Configure Poll Options</span>
              </div>
              <div className="space-y-2">
                {pollOptions.map((opt, idx) => (
                  <input
                    key={idx}
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const updated = [...pollOptions];
                      updated[idx] = e.target.value;
                      setPollOptions(updated);
                    }}
                    placeholder={`Option ${idx + 1}`}
                    className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2.5 text-slate-205 focus:outline-none focus:border-cyan-500"
                    aria-label={`Option ${idx + 1}`}
                  />
                ))}
              </div>
              {pollOptions.length < 5 && (
                <button
                  type="button"
                  onClick={handleAddPollOption}
                  className="text-[11px] font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  + Add Option
                </button>
              )}
            </div>
          )}

          {/* Bottom metadata tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-850">
            <input
              type="text"
              value={newPostHashtags}
              onChange={(e) => setNewPostHashtags(e.target.value)}
              placeholder="Hashtags (comma separated e.g. DX, NextJS)"
              className="text-xs bg-slate-50 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-850 rounded-lg p-2 focus:outline-none focus:border-cyan-500"
              aria-label="Hashtags"
            />
            <input
              type="text"
              value={newPostMedia}
              onChange={(e) => setNewPostMedia(e.target.value)}
              placeholder="Media URL (Unsplash, Picsum or leave empty)"
              className="text-xs bg-slate-50 dark:bg-slate-950/20 border border-slate-150 dark:border-slate-850 rounded-lg p-2 focus:outline-none focus:border-cyan-500"
              aria-label="Media URL"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setShowPollCreator(!showPollCreator)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold select-none border transition-all ${
                showPollCreator
                  ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/30"
                  : "bg-slate-50 dark:bg-slate-950/40 text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-605"
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              <span>Poll Block</span>
            </button>

            <button
              type="submit"
              disabled={!newPostContent.trim()}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-slate-950 font-bold text-xs tracking-wide transition flex items-center gap-2 cursor-pointer"
            >
              <span>Broadcast</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>

        {/* Division Line */}
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
            Latest Publications ({filteredPosts.length})
          </span>
        </div>

        {/* Display Publications Feed list */}
        {filteredPosts.length === 0 ? (
          <div className="text-center p-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-sm">No publications meet this department filter scheme.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredPosts.slice(0, visiblePostsCount).map((post) => {
              const areCommentsOpen = expandedCommentsPostId === post.id;
              
              // Local formatted date
              const localDate = new Date(post.date).toLocaleDateString([], {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              });

              return (
                <article key={post.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 transition-colors">
                  {/* Author Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex gap-3.5 items-center">
                      <img 
                        src={post.authorAvatar} 
                        alt={post.authorName} 
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-slate-100 dark:border-slate-800 pointer-events-none"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-950 dark:text-white">{post.authorName}</span>
                          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[9px] font-mono text-slate-500 capitalize">
                            {post.authorDepartment}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 block">{post.authorTitle} • {localDate}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body Text */}
                  <p className="text-sm text-slate-800 dark:text-slate-205 leading-relaxed whitespace-pre-line">
                    {post.content}
                  </p>

                  {/* Post Attachment Graphic */}
                  {post.mediaUrl && (
                    <div className="rounded-xl overflow-hidden max-h-96 border border-slate-200 dark:border-slate-805">
                      <img 
                        src={post.mediaUrl} 
                        alt="Publication media" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover pointer-events-none"
                      />
                    </div>
                  )}

                  {/* Render Poll module if exists */}
                  {post.poll && (
                    <div className="bg-slate-50 dark:bg-slate-950/50 rounded-xl border border-slate-150 dark:border-slate-850 p-4 space-y-3.5">
                      <span className="text-xs font-bold text-slate-404 flex items-center gap-1.5 uppercase tracking-wider">
                        <BarChart2 className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Interactive Poll Index</span>
                      </span>
                      <div className="space-y-2.5">
                        {post.poll.options.map(option => {
                          const totalVotes = post.poll?.options.reduce((acc, curr) => acc + curr.votes.length, 0) || 1;
                          const count = option.votes.length;
                          const ratio = Math.round((count / (totalVotes || 1)) * 100);
                          const userVoted = option.votes.includes(currentUser.id);

                          return (
                            <button
                              key={option.id}
                              onClick={() => voteInPoll(post.id, option.id)}
                              className={`w-full text-left p-3 rounded-lg border text-xs font-semibold relative overflow-hidden transition ${
                                userVoted
                                  ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-500"
                                  : "bg-white dark:bg-slate-900 border-slate-150 dark:border-slate-800 text-slate-800 dark:text-slate-300 hover:border-slate-250 dark:hover:border-slate-700"
                              }`}
                            >
                              <div className="relative z-10 flex justify-between items-center">
                                <span>{option.text}</span>
                                <span className="font-mono text-[10px]">{ratio}% ({count})</span>
                              </div>
                              <div 
                                className="absolute left-0 top-0 bottom-0 bg-cyan-500/10 dark:bg-cyan-500/5 transition-all duration-500" 
                                style={{ width: `${ratio}%` }}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Meta feedback indicators */}
                  <div className="flex gap-3 text-slate-400 text-xs py-1">
                    <button 
                      onClick={() => likePost(post.id)}
                      className={`flex items-center gap-1.5 transition ${post.likes.includes(currentUser.id) ? "text-cyan-400 font-bold" : "hover:text-slate-600"}`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{post.likes.length} Support</span>
                    </button>
                    <span>•</span>
                    
                    {/* Micro reaction counters */}
                    <div className="flex gap-2.5">
                      <button 
                        onClick={() => reactToPost(post.id, "clapping")}
                        className={`hover:scale-110 transition ${post.reactions.clapping?.includes(currentUser.id) ? "scale-105" : ""}`}
                        title="Clap support"
                      >
                        👏 <span className="font-mono text-[10px] text-slate-500">{post.reactions.clapping?.length || 0}</span>
                      </button>
                      <button 
                        onClick={() => reactToPost(post.id, "heart")}
                        className={`hover:scale-110 transition ${post.reactions.heart?.includes(currentUser.id) ? "scale-105" : ""}`}
                        title="Love support"
                      >
                        ❤️ <span className="font-mono text-[10px] text-slate-500">{post.reactions.heart?.length || 0}</span>
                      </button>
                      <button 
                        onClick={() => reactToPost(post.id, "insightful")}
                        className={`hover:scale-110 transition ${post.reactions.insightful?.includes(currentUser.id) ? "scale-105" : ""}`}
                        title="Insightful support"
                      >
                        💡 <span className="font-mono text-[10px] text-slate-500">{post.reactions.insightful?.length || 0}</span>
                      </button>
                    </div>

                    <span className="ml-auto flex items-center gap-1.5 cursor-pointer hover:text-slate-600" onClick={() => setExpandedCommentsPostId(areCommentsOpen ? null : post.id)}>
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{post.comments.length} Comments</span>
                    </span>
                  </div>

                  {/* Expanded comments section */}
                  {areCommentsOpen && (
                    <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-xl border border-slate-150 dark:border-slate-850 space-y-4">
                      {/* Comments list display */}
                      {post.comments.length > 0 && (
                        <div className="space-y-3.5">
                          {post.comments.map(c => (
                            <div key={c.id} className="flex gap-3 items-start p-2.5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-lg text-xs leading-relaxed">
                              <img 
                                src={c.authorAvatar} 
                                alt={c.authorName} 
                                className="w-6.5 h-6.5 rounded-full object-cover border border-slate-100 dark:border-slate-805"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-0.5">
                                  <span className="font-bold text-slate-900 dark:text-white">{c.authorName}</span>
                                  <span className="text-[10px] text-slate-400 font-mono">
                                    {new Date(c.date).toLocaleDateString([], { month: "short", day: "numeric" })}
                                  </span>
                                </div>
                                <p className="text-slate-600 dark:text-slate-300 leading-normal whitespace-pre-line">{c.content}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add comment form input */}
                      <div className="flex gap-3">
                        <img 
                          src={currentUser.avatar} 
                          alt={currentUser.name} 
                          className="w-7 h-7 rounded-full object-cover shrink-0"
                        />
                        <div className="flex-1 flex gap-2">
                          <input
                            type="text"
                            value={newCommentTexts[post.id] || ""}
                            onChange={(e) => {
                              const text = e.target.value;
                              setNewCommentTexts(prev => ({ ...prev, [post.id]: text }));
                            }}
                            placeholder="Add your feedback..."
                            className="flex-1 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-2 focus:outline-none focus:border-cyan-500"
                            onKeyDown={(e) => {
                              if (e.key === "Enter") handleAddComment(post.id);
                            }}
                            aria-label="Add a comment"
                          />
                          <button
                            onClick={() => handleAddComment(post.id)}
                            className="bg-slate-900 dark:bg-slate-800 hover:bg-slate-950 px-3.5 py-2 rounded-lg text-white font-bold text-xs"
                          >
                            Reply
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                </article>
              );
            })}

            {/* Load more infinite scroll simulator */}
            {filteredPosts.length > visiblePostsCount && (
              <button
                onClick={() => setVisiblePostsCount(prev => prev + 5)}
                className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition border border-slate-200 dark:border-slate-800"
              >
                Load More Activities
              </button>
            )}
          </div>
        )}

      </div>

      {/* Right Sidebar: Hashtags Index & Department Filtering (Col Span 1) */}
      <div className="space-y-6">
        
        {/* Department Filters Grid */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-850 pb-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter Guilds</span>
          </div>

          <div className="flex flex-col gap-1.5">
            {departments.map(dept => {
              const count = postsList.filter(p => dept === "All" || p.authorDepartment === dept).length;
              return (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`w-full flex items-center justify-between text-xs font-semibold px-2.5 py-2 rounded-lg text-left transition ${
                    selectedDept === dept
                      ? "bg-cyan-500/10 dark:bg-cyan-500/5 text-cyan-400 font-bold"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850/40 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  <span>{dept === "All" ? "All publications" : `${dept} Guild`}</span>
                  <span className="font-mono text-[9px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trending Hashtags bento boxes */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-850 pb-2">
            Trending Topics
          </h4>
          <div className="space-y-2.5">
            {[
              { tag: "DesignSystem", count: 3 },
              { tag: "Performance", count: 2 },
              { tag: "Onboarding", count: 2 },
              { tag: "Sustainability", count: 1 },
              { tag: "DeveloperProductivity", count: 1 }
            ].map(item => (
              <button
                key={item.tag}
                onClick={() => {
                  setSelectedDept("All");
                  // Auto populate search queries or filter posts
                }}
                className="w-full flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-cyan-400 transition"
              >
                <span className="flex items-center gap-1">
                  <Hash className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.tag}</span>
                </span>
                <span className="font-mono text-[10px]">{item.count} posts</span>
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
