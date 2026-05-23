import React, { createContext, useContext, useState, useEffect } from "react";
import { Employee, Announcement, Post, WikiArticle, DocumentFile, CalendarEvent, KudoItem, AppNotification, UserRole } from "../types";
import { employees as initialEmployees, announcements as initialAnnouncements, posts as initialPosts, wikiArticles as initialWikiArticles, documents as initialDocuments, calendarEvents as initialCalendarEvents, kudosHistory as initialKudos, notifications as initialNotifications } from "../data";

interface IntranetContextType {
  currentUser: Employee;
  switchUser: (userId: string) => void;
  employeesList: Employee[];
  postsList: Post[];
  announcementsList: Announcement[];
  eventsList: CalendarEvent[];
  kudosList: KudoItem[];
  articlesList: WikiArticle[];
  documentsList: DocumentFile[];
  notificationsList: AppNotification[];
  activeView: string;
  setActiveView: (view: string) => void;
  isMobileSimulatorOpen: boolean;
  setIsMobileSimulatorOpen: (open: boolean) => void;
  
  // Actions
  createPost: (content: string, mediaUrl?: string, hashtags?: string[], pollOptions?: string[]) => void;
  likePost: (postId: string) => void;
  reactToPost: (postId: string, reaction: "clapping" | "heart" | "insightful" | "idea") => void;
  voteInPoll: (postId: string, optionId: string) => void;
  addComment: (postId: string, content: string) => void;
  
  acknowledgeAnnouncement: (annId: string) => void;
  createAnnouncement: (title: string, content: string, priority: "low" | "medium" | "high", visibility: string[]) => void;
  
  rsvpToEvent: (eventId: string) => void;
  createEvent: (title: string, description: string, date: string, time: string, type: any, location: string, imageURL?: string) => void;
  
  sendKudos: (receiverId: string, badgeName: string, message: string) => void;
  likeKudos: (kudoId: string) => void;
  
  addWikiArticle: (title: string, content: string, category: any) => void;
  updateWikiArticle: (articleId: string, content: string, summary: string) => void;
  
  markNotificationAsRead: (notifId: string) => void;
  markAllNotificationsAsRead: () => void;
}

const IntranetContext = createContext<IntranetContextType | undefined>(undefined);

export const IntranetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Global States persisted in Memory / LocalStorage
  const [currentUser, setCurrentUser] = useState<Employee>(initialEmployees[1]); // Default Sarah Chen
  const [employeesList, setEmployeesList] = useState<Employee[]>(initialEmployees);
  const [postsList, setPostsList] = useState<Post[]>(initialPosts);
  const [announcementsList, setAnnouncementsList] = useState<Announcement[]>(initialAnnouncements);
  const [eventsList, setEventsList] = useState<CalendarEvent[]>(initialCalendarEvents);
  const [kudosList, setKudosList] = useState<KudoItem[]>(initialKudos);
  const [articlesList, setArticlesList] = useState<WikiArticle[]>(initialWikiArticles);
  const [documentsList] = useState<DocumentFile[]>(initialDocuments);
  const [notificationsList, setNotificationsList] = useState<AppNotification[]>(initialNotifications);
  
  // Navigation
  const [activeView, setActiveView] = useState<string>("dashboard");
  const [isMobileSimulatorOpen, setIsMobileSimulatorOpen] = useState<boolean>(false);

  // Synchronize current user profile details if employees list gets modified (like kudos/reward points increments)
  useEffect(() => {
    const updatedUser = employeesList.find(e => e.id === currentUser.id);
    if (updatedUser) {
      setCurrentUser(updatedUser);
    }
  }, [employeesList]);

  // Authenticated user switches
  const switchUser = (userId: string) => {
    const target = employeesList.find(emp => emp.id === userId);
    if (target) {
      setCurrentUser(target);
      // Create a nice brief system notification
      const sysNotif: AppNotification = {
        id: `not-sys-${Date.now()}`,
        type: "system",
        title: "Profile Swapped",
        message: `Switched view context to ${target.name} (${target.role})`,
        date: new Date().toISOString(),
        read: false
      };
      setNotificationsList(prev => [sysNotif, ...prev]);
    }
  };

  // --- SOCIAL FEED ACTIONS ---
  const createPost = (content: string, mediaUrl?: string, hashtags: string[] = [], pollOptions?: string[]) => {
    const newPost: Post = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorTitle: currentUser.title,
      authorDepartment: currentUser.department,
      content,
      mediaUrl,
      mediaType: mediaUrl ? (mediaUrl.includes("video") ? "video" : "image") : undefined,
      hashtags,
      likes: [],
      reactions: { clapping: [], heart: [], insightful: [], idea: [] },
      comments: [],
      date: new Date().toISOString(),
      visibility: ["all"],
      poll: pollOptions && pollOptions.filter(o => o.trim()).length > 0 ? {
        question: content.includes("?") ? content.split("?")[0] + "?" : "Acme Feedback Poll",
        options: pollOptions.filter(o => o.trim()).map((o, idx) => ({
          id: `opt-${Date.now()}-${idx}`,
          text: o,
          votes: []
        }))
      } : undefined
    };

    setPostsList(prev => [newPost, ...prev]);

    // Grant 15 reward points for feed contributions!
    adjustPoints(currentUser.id, 15);
  };

  const likePost = (postId: string) => {
    setPostsList(prev => prev.map(post => {
      if (post.id !== postId) return post;
      const alreadyLiked = post.likes.includes(currentUser.id);
      const likes = alreadyLiked 
        ? post.likes.filter(id => id !== currentUser.id)
        : [...post.likes, currentUser.id];
      return { ...post, likes };
    }));
  };

  const reactToPost = (postId: string, reaction: "clapping" | "heart" | "insightful" | "idea") => {
    setPostsList(prev => prev.map(post => {
      if (post.id !== postId) return post;
      const currentList = post.reactions[reaction] || [];
      const userHadReaction = currentList.includes(currentUser.id);
      
      const updatedList = userHadReaction
        ? currentList.filter(id => id !== currentUser.id)
        : [...currentList, currentUser.id];
      
      return {
        ...post,
        reactions: {
          ...post.reactions,
          [reaction]: updatedList
        }
      };
    }));
  };

  const voteInPoll = (postId: string, optionId: string) => {
    setPostsList(prev => prev.map(post => {
      if (post.id !== postId || !post.poll) return post;
      
      const updatedOptions = post.poll.options.map(opt => {
        // Remove existing votes from this user on any option first
        const votesWithoutUser = opt.votes.filter(vId => vId !== currentUser.id);
        
        if (opt.id === optionId) {
          return { ...opt, votes: [...votesWithoutUser, currentUser.id] };
        }
        return { ...opt, votes: votesWithoutUser };
      });

      return {
        ...post,
        poll: {
          ...post.poll,
          options: updatedOptions
        }
      };
    }));
  };

  const addComment = (postId: string, content: string) => {
    if (!content.trim()) return;
    const newComment = {
      id: `c-${Date.now()}`,
      postId,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorTitle: currentUser.title,
      content,
      date: new Date().toISOString()
    };

    setPostsList(prev => prev.map(post => {
      if (post.id !== postId) return post;
      return {
        ...post,
        comments: [...post.comments, newComment]
      };
    }));

    // Trigger notification if post author is not current user
    const targetPost = postsList.find(p => p.id === postId);
    if (targetPost && targetPost.authorId !== currentUser.id) {
      const notif: AppNotification = {
        id: `not-${Date.now()}`,
        type: "comment",
        title: "New feedback on Social post",
        message: `${currentUser.name} commented: "${content.substring(0, 30)}..."`,
        date: new Date().toISOString(),
        read: false,
        targetId: postId
      };
      setNotificationsList(prev => [notif, ...prev]);
    }
  };

  // --- ANNOUNCEMENT ACTIONS ---
  const acknowledgeAnnouncement = (annId: string) => {
    setAnnouncementsList(prev => prev.map(ann => {
      if (ann.id !== annId) return ann;
      const alreadyAck = ann.acknowledgedBy.includes(currentUser.id);
      const acknowledgedBy = alreadyAck 
        ? ann.acknowledgedBy 
        : [...ann.acknowledgedBy, currentUser.id];
      const readBy = ann.readBy.includes(currentUser.id) ? ann.readBy : [...ann.readBy, currentUser.id];
      return { ...ann, acknowledgedBy, readBy };
    }));
    // Grant 10 reward points for acknowledging critical announcements!
    adjustPoints(currentUser.id, 10);
  };

  const createAnnouncement = (title: string, content: string, priority: "low" | "medium" | "high", visibility: string[]) => {
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title,
      content,
      date: new Date().toISOString().split("T")[0],
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      priority,
      pinned: priority === "high",
      readBy: [currentUser.id],
      acknowledgedBy: [],
      visibility: visibility.length > 0 ? visibility : ["all"]
    };

    setAnnouncementsList(prev => [newAnn, ...prev]);

    // Dispatch global system notification
    const notif: AppNotification = {
      id: `not-${Date.now()}`,
      type: "announcement",
      title: `${priority === "high" ? "🚨 " : ""}Pinned Announcement`,
      message: `${currentUser.name} published: "${title}"`,
      date: new Date().toISOString(),
      read: false,
      targetId: newAnn.id
    };
    setNotificationsList(prev => [notif, ...prev]);
  };

  // --- EVENTS ACTIONS ---
  const rsvpToEvent = (eventId: string) => {
    setEventsList(prev => prev.map(evt => {
      if (evt.id !== eventId) return evt;
      const alreadyRsvp = evt.rsvpList.includes(currentUser.id);
      const rsvpList = alreadyRsvp
        ? evt.rsvpList.filter(id => id !== currentUser.id)
        : [...evt.rsvpList, currentUser.id];
      return { ...evt, rsvpList };
    }));
  };

  const createEvent = (title: string, description: string, date: string, time: string, type: any, location: string, imageURL?: string) => {
    const newEvent: CalendarEvent = {
      id: `evt-${Date.now()}`,
      title,
      description,
      date,
      time,
      type,
      location,
      image: imageURL || "https://images.unsplash.com/photo-1542744173-8e0ee26af7b5?auto=format&fit=crop&q=80&w=500",
      rsvpList: [currentUser.id],
      creatorId: currentUser.id
    };

    setEventsList(prev => [newEvent, ...prev]);

    // Send notification
    const notif: AppNotification = {
      id: `not-${Date.now()}`,
      type: "event",
      title: "New Company Event Pinned",
      message: `"${title}" has been registered for ${date} at ${time}. RSVP open.`,
      date: new Date().toISOString(),
      read: false,
      targetId: newEvent.id
    };
    setNotificationsList(prev => [notif, ...prev]);
  };

  // --- RECOGNITION ACTIONS (Kudos Engine) ---
  const sendKudos = (receiverId: string, badgeName: string, message: string) => {
    const receiver = employeesList.find(e => e.id === receiverId);
    if (!receiver) return;

    // Retrieve corresponding badge ID dynamically from definitions
    const badgeIdMap: Record<string, string> = {
      "Team Player": "badge-1",
      "Innovator": "badge-2",
      "Leadership Star": "badge-3",
      "Problem Solver": "badge-4",
      "Culture Champion": "badge-5"
    };
    const badgeId = badgeIdMap[badgeName] || "badge-1";

    const newKudo: KudoItem = {
      id: `kud-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      receiverId,
      receiverName: receiver.name,
      receiverAvatar: receiver.avatar,
      badge: badgeName as any,
      message,
      date: new Date().toISOString().split("T")[0],
      likes: []
    };

    setKudosList(prev => [newKudo, ...prev]);

    // Increment points for BOTH sender and receiver! Encourages corporate recognition culture.
    setEmployeesList(prev => prev.map(e => {
      let updatedPoints = e.rewardPoints;
      let updatedBadges = [...e.badges];

      if (e.id === receiverId) {
        updatedPoints += 50; // Receiver gets 50 points
        if (!updatedBadges.includes(badgeId)) {
          updatedBadges.push(badgeId); // Earned a new badge type!
        }
      } else if (e.id === currentUser.id) {
        updatedPoints += 15; // Sender gets 15 points incentive
      }

      return { ...e, rewardPoints: updatedPoints, badges: updatedBadges };
    }));

    // Dispatch real-time personal notification
    if (receiverId !== currentUser.id) {
      const notif: AppNotification = {
        id: `not-${Date.now()}`,
        type: "kudo",
        title: "Kudo Award Received!",
        message: `${currentUser.name} awarded you a "${badgeName}" badge! (+50 Reward Points)`,
        date: new Date().toISOString(),
        read: false,
        targetId: newKudo.id
      };
      setNotificationsList(prev => [notif, ...prev]);
    }
  };

  const likeKudos = (kudoId: string) => {
    setKudosList(prev => prev.map(kud => {
      if (kud.id !== kudoId) return kud;
      const alreadyLiked = kud.likes.includes(currentUser.id);
      const likes = alreadyLiked
        ? kud.likes.filter(id => id !== currentUser.id)
        : [...kud.likes, currentUser.id];
      return { ...kud, likes };
    }));
  };

  // --- KNOWLEDGE ARTICLES ACTIONS ---
  const addWikiArticle = (title: string, content: string, category: any) => {
    const newArt: WikiArticle = {
      id: `art-${Date.now()}`,
      title,
      content,
      category,
      authorId: currentUser.id,
      authorName: currentUser.name,
      date: new Date().toISOString().split("T")[0],
      views: 1,
      version: 1,
      lastUpdated: new Date().toISOString().split("T")[0],
      history: [
        {
          version: 1,
          updatedBy: currentUser.name,
          date: new Date().toISOString().split("T")[0],
          summary: "Initial publication"
        }
      ]
    };

    setArticlesList(prev => [newArt, ...prev]);
    // 30 reward points for mapping knowledge wiki books!
    adjustPoints(currentUser.id, 30);
  };

  const updateWikiArticle = (articleId: string, content: string, summary: string) => {
    setArticlesList(prev => prev.map(art => {
      if (art.id !== articleId) return art;
      const nextVersion = art.version + 1;
      const newHistoryEntry = {
        version: nextVersion,
        updatedBy: currentUser.name,
        date: new Date().toISOString().split("T")[0],
        summary: summary || "Updated article text content"
      };

      return {
        ...art,
        content,
        version: nextVersion,
        lastUpdated: new Date().toISOString().split("T")[0],
        history: [...art.history, newHistoryEntry]
      };
    }));
  };

  // --- NOTIFICATION ACTIONS ---
  const markNotificationAsRead = (notifId: string) => {
    setNotificationsList(prev => prev.map(not => {
      if (not.id !== notifId) return not;
      return { ...not, read: true };
    }));
  };

  const markAllNotificationsAsRead = () => {
    setNotificationsList(prev => prev.map(not => ({ ...not, read: true })));
  };

  // Helper function to increase reward points
  const adjustPoints = (empId: string, delta: number) => {
    setEmployeesList(prev => prev.map(e => {
      if (e.id === empId) {
        return { ...e, rewardPoints: Math.max(0, e.rewardPoints + delta) };
      }
      return e;
    }));
  };

  return (
    <IntranetContext.Provider value={{
      currentUser,
      switchUser,
      employeesList,
      postsList,
      announcementsList,
      eventsList,
      kudosList,
      articlesList,
      documentsList,
      notificationsList,
      activeView,
      setActiveView,
      isMobileSimulatorOpen,
      setIsMobileSimulatorOpen,
      createPost,
      likePost,
      reactToPost,
      voteInPoll,
      addComment,
      acknowledgeAnnouncement,
      createAnnouncement,
      rsvpToEvent,
      createEvent,
      sendKudos,
      likeKudos,
      addWikiArticle,
      updateWikiArticle,
      markNotificationAsRead,
      markAllNotificationsAsRead
    }}>
      {children}
    </IntranetContext.Provider>
  );
};

export const useIntranet = () => {
  const context = useContext(IntranetContext);
  if (context === undefined) {
    throw new Error("useIntranet must be used within an IntranetProvider");
  }
  return context;
};
