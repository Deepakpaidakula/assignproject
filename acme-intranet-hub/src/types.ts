/**
 * Shared Type Definitions for Acme Intranet Hub
 */

export type UserRole = "Admin" | "HR" | "Employee";

export type Department = "Engineering" | "HR" | "Finance" | "Marketing" | "Operations" | "Product" | "All";

export interface Employee {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  department: Department;
  title: string;
  phone: string;
  skills: string[];
  managerId?: string;
  managerName?: string;
  joinDate: string;
  birthday: string;
  rewardPoints: number;
  bio: string;
  badges: string[]; // List of badge IDs received
}

export type PriorityLevel = "low" | "medium" | "high";

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  priority: PriorityLevel;
  pinned: boolean;
  expiryDate?: string;
  readBy: string[]; // employeeIds
  acknowledgedBy: string[]; // employeeIds
  visibility: string[]; // ["all"] or list of departments, e.g. ["Engineering"]
}

export interface PollOption {
  id: string;
  text: string;
  votes: string[]; // employeeIds who voted
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorTitle: string;
  content: string;
  date: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorTitle: string;
  authorDepartment: Department;
  content: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  hashtags: string[];
  likes: string[]; // employeeIds
  reactions: {
    clapping: string[]; // employeeIds
    heart: string[];
    insightful: string[];
    idea: string[];
  };
  comments: Comment[];
  date: string;
  poll?: {
    question: string;
    options: PollOption[];
  };
  visibility: string[]; // departments, e.g. ["all"]
}

export interface WikiArticle {
  id: string;
  title: string;
  content: string;
  category: "Policy" | "Engineering Book" | "Design System" | "Product Strategy" | "General Guide";
  authorId: string;
  authorName: string;
  date: string;
  views: number;
  version: number;
  lastUpdated: string;
  history: {
    version: number;
    updatedBy: string;
    date: string;
    summary: string;
  }[];
}

export interface DocumentFile {
  id: string;
  name: string;
  category: "HR" | "Legal" | "Financial" | "Technical" | "Templates";
  size: string;
  type: string; // PDF, DOCX, XLSX
  uploadDate: string;
  downloadUrl: string;
  aiSummary?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string; // ISO string or simple date YYYY-MM-DD
  time: string;
  type: "townhall" | "hackathon" | "social" | "training" | "workshop";
  location: string;
  meetingLink?: string;
  rsvpList: string[]; // employeeIds
  image: string;
  creatorId: string;
}

export interface KudoItem {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  receiverId: string;
  receiverName: string;
  receiverAvatar: string;
  badge: "Team Player" | "Innovator" | "Leadership Star" | "Problem Solver" | "Culture Champion";
  message: string;
  date: string;
  likes: string[]; // employeeIds
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface AppNotification {
  id: string;
  type: "announcement" | "like" | "comment" | "kudo" | "event" | "system";
  title: string;
  message: string;
  date: string;
  read: boolean;
  targetId?: string; // e.g. postId, eventId, announcementId
}

export interface AnalyticsSummary {
  totalEmployees: number;
  activeFeedUsers: number;
  acknowledgementRate: number;
  recognitionCount: number;
  departmentEngagement: { department: string; posts: number; kudus: number }[];
  visitorHighlights: { date: string; visitors: number }[];
  moderationCount: number;
}
