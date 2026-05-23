import { Employee, Announcement, Post, WikiArticle, DocumentFile, CalendarEvent, KudoItem, BadgeDefinition, AppNotification, AnalyticsSummary } from "./types";

// --- EMPLOYEES (13 seeded employees across Engineering, HR, Finance, Marketing, Operations, Product) ---
export const employees: Employee[] = [
  {
    id: "emp-1",
    name: "Alex Rivera",
    email: "admin@acme.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Admin",
    department: "Operations",
    title: "Chief Operating Officer & Systems Administrator",
    phone: "+1 (555) 019-2834",
    skills: ["Strategic Planning", "Kubernetes", "IAM Rules", "Operations", "Crisis Management", "Budgets"],
    joinDate: "2019-03-12",
    birthday: "1985-08-14",
    rewardPoints: 450,
    bio: "COO & Admin. Managing global operations and keeping the lights on. Let's build scalable structures for Acme's future.",
    badges: ["badge-3", "badge-4"]
  },
  {
    id: "emp-2",
    name: "Sarah Chen",
    email: "sarah@acme.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Engineering",
    title: "Principal Frontend Architect",
    phone: "+1 (555) 014-9821",
    skills: ["React", "TypeScript", "Performance Tuning", "CSS Architecture", "Web Accessibility", "Next.js"],
    managerId: "emp-9",
    managerName: "Marcus Vance",
    joinDate: "2021-06-01",
    birthday: "1991-04-20",
    rewardPoints: 820,
    bio: "Passionate about creating fluid, pixel-perfect user experiences. Obsessed with page speed and semantic markup. Hiking lover.",
    badges: ["badge-2", "badge-4", "badge-5"]
  },
  {
    id: "emp-3",
    name: "Jessica Taylor",
    email: "jessica@acme.com",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    role: "HR",
    department: "HR",
    title: "VP of People Operations",
    phone: "+1 (555) 012-3456",
    skills: ["Talent Acquisition", "Employee Relations", "Compensation planning", "Strategic HR", "Workplace Culture"],
    managerId: "emp-1",
    managerName: "Alex Rivera",
    joinDate: "2020-01-15",
    birthday: "1988-11-02",
    rewardPoints: 510,
    bio: "Building a supportive, inclusive and high-performance environment here at Acme. Talk to me about mental wellness or careers!",
    badges: ["badge-1", "badge-5"]
  },
  {
    id: "emp-4",
    name: "Michael Chang",
    email: "michael@acme.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Engineering",
    title: "Staff Cloud Engineer",
    phone: "+1 (555) 011-8899",
    skills: ["AWS", "Terraform", "Docker", "Node.js", "Redis", "Database Sharding"],
    managerId: "emp-9",
    managerName: "Marcus Vance",
    joinDate: "2022-02-10",
    birthday: "1990-12-11",
    rewardPoints: 340,
    bio: "Scaling infrastructure to withstand millions of requests. Fan of espresso, synthwave, and low-latency code.",
    badges: ["badge-4"]
  },
  {
    id: "emp-5",
    name: "Elena Rostova",
    email: "elena@acme.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Product",
    title: "Senior Product Manager",
    phone: "+1 (555) 014-4144",
    skills: ["Product Strategy", "User Research", "Agile Roadmap", "Data Analytics", "Cross-Functional Leadership"],
    managerId: "emp-1",
    managerName: "Alex Rivera",
    joinDate: "2021-09-18",
    birthday: "1992-07-25",
    rewardPoints: 490,
    bio: "Translating customer pain points into elegant features. Obsessed with feedback loops. Outside of work, I paint portraits.",
    badges: ["badge-2", "badge-3"]
  },
  {
    id: "emp-6",
    name: "David Kojo",
    email: "david@acme.com",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Marketing",
    title: "Head of Growth & Brand",
    phone: "+1 (555) 013-1122",
    skills: ["SEO Strategy", "Copywriting", "Performance Marketing", "Brand Positioning", "Influencer Relations"],
    managerId: "emp-1",
    managerName: "Alex Rivera",
    joinDate: "2020-08-05",
    birthday: "1987-03-31",
    rewardPoints: 310,
    bio: "Sharing Acme's breakthroughs with the world. Data-driven growth marketer but a content writer at heart.",
    badges: ["badge-1", "badge-2"]
  },
  {
    id: "emp-7",
    name: "Diana Prince",
    email: "diana@acme.com",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Finance",
    title: "Director of Financial Planning",
    phone: "+1 (555) 015-7733",
    skills: ["Treasury", "GAAP", "Forecasting models", "SaaS Metrics", "Venture Equity"],
    managerId: "emp-1",
    managerName: "Alex Rivera",
    joinDate: "2018-11-01",
    birthday: "1983-01-19",
    rewardPoints: 280,
    bio: "Numbers tell the story of our growth. Ensuring financial health and budget alignment across acme groups.",
    badges: ["badge-4"]
  },
  {
    id: "emp-8",
    name: "Sven Lindstrom",
    email: "sven@acme.com",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Operations",
    title: "Facilities & Office Experience Lead",
    phone: "+1 (555) 016-5656",
    skills: ["Event Coordination", "Workspace Ergonomics", "Vendor Relations", "Supply Inventory", "Sustainability"],
    managerId: "emp-3",
    managerName: "Jessica Taylor",
    joinDate: "2022-08-20",
    birthday: "1994-06-05",
    rewardPoints: 610,
    bio: "Curator of physical and hybrid office wellness. Always fully stocked on good drinks, clean desks, and great vibes.",
    badges: ["badge-1", "badge-5"]
  },
  {
    id: "emp-9",
    name: "Marcus Vance",
    email: "marcus@acme.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Engineering",
    title: "VP of Engineering",
    phone: "+1 (555) 018-8121",
    skills: ["System Architecture", "Leadership Coaching", "Agile Scaling", "Cybersecurity", "Risk Audits"],
    managerId: "emp-1",
    managerName: "Alex Rivera",
    joinDate: "2019-10-04",
    birthday: "1981-05-15",
    rewardPoints: 500,
    bio: "Architecting software systems and high-performing engineering teams. Believe in deep work, high autonomy, and automation.",
    badges: ["badge-3", "badge-4"]
  },
  {
    id: "emp-10",
    name: "Rohan Gupta",
    email: "rohan@acme.com",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Product",
    title: "Senior Product Designer",
    phone: "+1 (555) 013-4422",
    skills: ["UI Prototype", "Figma Design System", "User Wireframing", "Motion Graphics", "3D Modeling"],
    managerId: "emp-5",
    managerName: "Elena Rostova",
    joinDate: "2023-01-10",
    birthday: "1995-10-18",
    rewardPoints: 530,
    bio: "Designing clean, immersive user interfaces with extreme attention to micro-interactions. Dark theme champion.",
    badges: ["badge-2", "badge-5"]
  },
  {
    id: "emp-11",
    name: "Emily Watson",
    email: "emily@acme.com",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "HR",
    title: "Employee Engagements Specialist",
    phone: "+1 (555) 017-6621",
    skills: ["Internal Communications", "Conflict Mediation", "Survey Synthetics", "Event Design", "DEI Programs"],
    managerId: "emp-3",
    managerName: "Jessica Taylor",
    joinDate: "2023-05-01",
    birthday: "1993-09-08",
    rewardPoints: 370,
    bio: "Passionate about culture metrics, employee active listening, and fun social team building in the remote-first landscape.",
    badges: ["badge-1", "badge-5"]
  },
  {
    id: "emp-12",
    name: "Sophia Martinez",
    email: "sophia@acme.com",
    avatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Marketing",
    title: "Senior Content Lead",
    phone: "+1 (555) 012-9988",
    skills: ["Technical Writing", "Brand Narrative", "SEO Content", "Public Speaking", "Press Outreach"],
    managerId: "emp-6",
    managerName: "David Kojo",
    joinDate: "2022-11-15",
    birthday: "1991-02-14",
    rewardPoints: 290,
    bio: "Weaving narratives that connect technology and human potential. Food enthusiast, record collector, and sketcher.",
    badges: ["badge-2"]
  },
  {
    id: "emp-13",
    name: "Lucas Mercer",
    email: "lucas@acme.com",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200&h=200",
    role: "Employee",
    department: "Engineering",
    title: "Junior Fullstack Developer (New Joiner)",
    phone: "+1 (555) 019-3311",
    skills: ["JavaScript", "React Core", "Node.js Basics", "Git", "SQL Querying"],
    managerId: "emp-9",
    managerName: "Marcus Vance",
    joinDate: "2026-05-10", // Just joined 2 weeks ago!
    birthday: "1998-11-28",
    rewardPoints: 50,
    bio: "Excited to join the engineering team! Eager to contribute to the open platform and learn frontend architecture.",
    badges: []
  }
];

// --- BADGES DEFINITION (5 badges defined) ---
export const badgeDefinitions: BadgeDefinition[] = [
  {
    id: "badge-1",
    name: "Team Player",
    description: "Goes above and beyond to support their teammates and build collaborative solutions.",
    icon: "Users",
    color: "from-blue-500 to-indigo-500"
  },
  {
    id: "badge-2",
    name: "Innovator",
    description: "Pushes technological or product bounds to introduce fresh, impactful ideas.",
    icon: "Lightbulb",
    color: "from-amber-500 to-orange-500"
  },
  {
    id: "badge-3",
    name: "Leadership Star",
    description: "Guidance, vision, and operational excellence leading by authentic influence.",
    icon: "Compass",
    color: "from-emerald-500 to-teal-500"
  },
  {
    id: "badge-4",
    name: "Problem Solver",
    description: "Resolves critical bugs, outages, and structural issues under short timelines.",
    icon: "Cpu",
    color: "from-purple-500 to-pink-500"
  },
  {
    id: "badge-5",
    name: "Culture Champion",
    description: "Spreads positivity, acts with inclusivity, and nurtures team bonds daily.",
    icon: "Heart",
    color: "from-rose-500 to-red-500"
  }
];

// --- 10 SEEDED ANNOUNCEMENTS (with Priority, read receipts, expiry, pinning, visibility) ---
export const announcements: Announcement[] = [
  {
    id: "ann-1",
    title: "Acme Q2 Roadmap Rollout & All-Hands Video Broadcast",
    content: "Team, we are kicking off our Q2 global objectives presentation this Friday. We will outline our product strategies around AI-augmented core portals, cloud budget pacing, and new brand frameworks. Attendance is highly encouraged for everyone in engineering, product, and marketing. Please review the attached pre-read document prior to joining.\n\nDate: Friday, May 29th, 2026 at 10:00 AM EST.\nZoom details are provided inside the Calendar Event.",
    date: "2026-05-22",
    authorId: "emp-1",
    authorName: "Alex Rivera",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "high",
    pinned: true,
    expiryDate: "2026-06-01",
    readBy: ["emp-1", "emp-2", "emp-3", "emp-4", "emp-5", "emp-6", "emp-7", "emp-9"],
    acknowledgedBy: ["emp-2", "emp-3", "emp-5", "emp-9"],
    visibility: ["all"]
  },
  {
    id: "ann-2",
    title: "Urgent Security Action: Mandatory SSH Key Rotation & IAM Audit",
    content: "In compliance with our quarterly system-access audits, all engineering employees must rotate their staging/production SSH keys and update their corporate credentials by Tuesday, May 26th.\n\nSecurity Team will systematically deactivate non-conforming SSH key headers on Tuesday night at midnight. Please execute the helper rotation shell script inside your terminal. Direct any questions to #security-corp on Slack.",
    date: "2026-05-23",
    authorId: "emp-9",
    authorName: "Marcus Vance",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "high",
    pinned: true,
    expiryDate: "2026-05-30",
    readBy: ["emp-2", "emp-4", "emp-9", "emp-13"],
    acknowledgedBy: ["emp-2", "emp-4", "emp-9"],
    visibility: ["Engineering"]
  },
  {
    id: "ann-3",
    title: "New Health & Wellness Benefits Expansion: Mental Health Subsidies Included",
    content: "ACME HR is proud to announce an immediate update to our corporate healthcare coverage. Beginning next month, we are offering $1,200 annual wellness subventions covering gym, mindfulness apps, physical therapy, and therapy counseling.\n\nDownload the new ACME Benefits Guidebook via the Documents Hub on this portal to claim your benefits before the sign-up period closing.",
    date: "2026-05-20",
    authorId: "emp-3",
    authorName: "Jessica Taylor",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "medium",
    pinned: false,
    expiryDate: "2026-06-20",
    readBy: ["emp-1", "emp-2", "emp-3", "emp-4", "emp-5", "emp-6", "emp-8", "emp-11"],
    acknowledgedBy: ["emp-1", "emp-2", "emp-3", "emp-8", "emp-11"],
    visibility: ["all"]
  },
  {
    id: "ann-4",
    title: "Corporate Remote Work Policy Update: Hybrid Schedules Formalized",
    content: "We have finalized our hybrid work handbook after parsing the company-wide reviews collected last month. Our default work posture will remain remote-first. For local personnel near offices (San Francisco, New York, London), collaborative workspaces are fully open with catering on Tuesdays and Thursdays.\n\nPlease read and electronically acknowledge this handbook to ensure team alignment.",
    date: "2026-05-18",
    authorId: "emp-1",
    authorName: "Alex Rivera",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "medium",
    pinned: false,
    expiryDate: "2026-06-15",
    readBy: ["emp-1", "emp-2", "emp-3", "emp-5", "emp-10"],
    acknowledgedBy: ["emp-1", "emp-3"],
    visibility: ["all"]
  },
  {
    id: "ann-5",
    title: "Acme Brand Guidelines: Figma Library and Assets Ready for Launch",
    content: "The marketing and design guilds have completed our unified Acme Brand Toolkit! The Figma workspace is now locked, boasting unified typography schedules (Space Grotesk matched with Inter), modern structural components, and beautiful responsive grid utilities.\n\nPlease synchronize your local development projects to these variables to avoid tech debt in our layouts. Contact Sven or Rohan for premium asset tokens.",
    date: "2026-05-19",
    authorId: "emp-6",
    authorName: "David Kojo",
    authorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "medium",
    pinned: false,
    expiryDate: "2026-06-10",
    readBy: ["emp-2", "emp-5", "emp-6", "emp-10", "emp-12"],
    acknowledgedBy: ["emp-2", "emp-6", "emp-10"],
    visibility: ["Marketing", "Product", "Engineering"]
  },
  {
    id: "ann-6",
    title: "Finance Cutoff Date Notice: Expensing Q1 Reimbursements by Friday",
    content: "All employee expense requests for Q1 travel, equipment, and client engagements must be finalized and approved in Expensify by this Friday at 5:00 PM EST. Late submissions will automatically be roll-forward to standard Q3 fiscal reports without exceptions.\n\nPlease attach all raw invoices to satisfy audit requirements.",
    date: "2026-05-21",
    authorId: "emp-7",
    authorName: "Diana Prince",
    authorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "medium",
    pinned: false,
    expiryDate: "2026-05-26",
    readBy: ["emp-1", "emp-3", "emp-7"],
    acknowledgedBy: ["emp-3"],
    visibility: ["all"]
  },
  {
    id: "ann-7",
    title: "Employee Referral Program: Earn Triple Reward Points & $5K Cash Bonus",
    content: "We are currently hiring aggressively across Engineering and Product! Any successfully referred candidate who secures a headcount results in an immediate $5,000 corporate payment, plus 500 reward points credited toward your Acme Gamification Tier.\n\nOpen headcounts: Lead Cloud Architect, Senior Product growth expert, UI animator. Send resume links to Jess's inbox directly.",
    date: "2026-05-15",
    authorId: "emp-3",
    authorName: "Jessica Taylor",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "low",
    pinned: false,
    expiryDate: "2026-06-30",
    readBy: ["emp-2", "emp-3", "emp-4", "emp-5", "emp-9"],
    acknowledgedBy: [],
    visibility: ["all"]
  },
  {
    id: "ann-8",
    title: "Platform Maintenance Window: Sunday Dev Sandbox Downtime",
    content: "Our staging sandbox stacks and internal corporate database replicas will undergo diagnostic re-indexing this Sunday from 2:00 AM to 6:00 AM UTC. Staging auth routes will return HTTP 503 errors during this window.\n\nProduction deployments are entirely unaffected. Thank you for your architectural understanding.",
    date: "2026-05-22",
    authorId: "emp-4",
    authorName: "Michael Chang",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "low",
    pinned: false,
    expiryDate: "2026-05-25",
    readBy: ["emp-2", "emp-4", "emp-9"],
    acknowledgedBy: [],
    visibility: ["Engineering"]
  },
  {
    id: "ann-9",
    title: "Lunch & Learn: Web Accessibility Best Practices with Sarah Chen",
    content: "Please join Sarah Chen from the UI Core guild next Wednesday for an interactive session outlining our keyboard accessibility plans and screen reader benchmarks. Learn practical tools and styling solutions to keep our user interfaces accessible to everyone.\n\n📅 Wednesday, May 27th at 12:30 PM EST.\n🍕 Pizza vouchers will be distributed to active remote participants!",
    date: "2026-05-20",
    authorId: "emp-2",
    authorName: "Sarah Chen",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "low",
    pinned: false,
    expiryDate: "2026-05-28",
    readBy: ["emp-1", "emp-2", "emp-10", "emp-13"],
    acknowledgedBy: ["emp-10", "emp-13"],
    visibility: ["all"]
  },
  {
    id: "ann-10",
    title: "Summer Volunteer Day: Habitat For Humanity Support Sign-ups",
    content: "Join Sarah, Jess, and Sophia on June 6th for our annual Summer Volunteer Outing supporting Habitat for Humanity in building community green spaces. Transportation, tools, and custom branded t-shirts are fully sponsored by Acme Community Outreach.\n\nSpots are limited to 25 people. Open the Event Card to reserve your spot and select your shirt size now!",
    date: "2026-05-14",
    authorId: "emp-11",
    authorName: "Emily Watson",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    priority: "low",
    pinned: false,
    expiryDate: "2026-06-05",
    readBy: ["emp-3", "emp-11", "emp-12", "emp-8"],
    acknowledgedBy: [],
    visibility: ["all"]
  }
];

// --- 15 SEEDED SOCIAL POSTS (LinkedIn style, realistic employee content) ---
export const posts: Post[] = [
  {
    id: "post-1",
    authorId: "emp-2",
    authorName: "Sarah Chen",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Principal Frontend Architect",
    authorDepartment: "Engineering",
    content: "Incredible milestones! Today, we completed migrating our design system foundation entirely to CSS Custom Properties. The performance impact is immediately noticeable: 35% smaller bundle payload and instant light/dark mode paint rendering. 🚀 Shoutout to Rohan and Michael for helping iron out browser-specific layout offsets. Check out our open-source style specs in the Knowledge Hub!\n\n#CSS #DesignSystem #Performance #WebDevelopment",
    date: "2026-05-22T16:45:00Z",
    hashtags: ["CSS", "DesignSystem", "Performance", "WebDevelopment"],
    likes: ["emp-1", "emp-4", "emp-5", "emp-10", "emp-13"],
    reactions: {
      clapping: ["emp-4", "emp-10", "emp-13"],
      heart: ["emp-1", "emp-5"],
      insightful: ["emp-9"],
      idea: ["emp-10"]
    },
    comments: [
      {
        id: "c-1",
        postId: "post-1",
        authorId: "emp-10",
        authorName: "Rohan Gupta",
        authorAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
        authorTitle: "Senior Product Designer",
        content: "Drafting the layouts in Figma with design token alignment made this so seamless. Awesome code integration Sarah!",
        date: "2026-05-22T17:02:00Z"
      },
      {
        id: "c-2",
        postId: "post-1",
        authorId: "emp-13",
        authorName: "Lucas Mercer",
        authorAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200&h=200",
        authorTitle: "Junior Fullstack Developer (New Joiner)",
        content: "This is a goldmine for us onboarding! Really neat structure. High contrast text matches contrast audits beautifully.",
        date: "2026-05-22T17:15:00Z"
      }
    ],
    visibility: ["all"]
  },
  {
    id: "post-2",
    authorId: "emp-5",
    authorName: "Elena Rostova",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Senior Product Manager",
    authorDepartment: "Product",
    content: "We just parsed through our latest customer satisfaction metrics, and the numbers are absolutely historic! The new automated summary module reached and assisted 89% of enterprise cohorts in their first week, slicing diagnostic wait times from 15 minutes to 30 seconds. Huge congrats to the engineering team for standing up the API architecture in record time. Let's make Q2 even bigger!\n\n#UserExperience #Metrics #ProductGrowth",
    date: "2026-05-22T09:20:00Z",
    hashtags: ["UserExperience", "Metrics", "ProductGrowth"],
    likes: ["emp-2", "emp-3", "emp-6", "emp-9", "emp-1"],
    reactions: {
      clapping: ["emp-2", "emp-6", "emp-1"],
      heart: ["emp-3"],
      insightful: ["emp-9"],
      idea: []
    },
    comments: [
      {
        id: "c-3",
        postId: "post-2",
        authorId: "emp-9",
        authorName: "Marcus Vance",
        authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
        authorTitle: "VP of Engineering",
        content: "Our async processing pipelines scaled wonderfully under this batch load. Stellar product definition Elena.",
        date: "2026-05-22T10:05:00Z"
      }
    ],
    visibility: ["all"]
  },
  {
    id: "post-3",
    authorId: "emp-6",
    authorName: "David Kojo",
    authorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Head of Growth & Brand",
    authorDepartment: "Marketing",
    content: "Our core product was featured on this morning's TechCrunch design column! They lauded Acme's user experience for avoiding clutter and embodying proper 'humble software with exceptional polish.' This credit goes to everyone in Product + Engineering who sweats the small things, from typography tracking to loader durations.\n\nRead the article linked in our marketing boards!\n\n#AcmeLaunch #TechCrunch #DesignSystem",
    date: "2026-05-21T14:10:00Z",
    hashtags: ["AcmeLaunch", "TechCrunch", "DesignSystem"],
    likes: ["emp-1", "emp-2", "emp-5", "emp-10", "emp-11", "emp-12"],
    reactions: {
      clapping: ["emp-2", "emp-5", "emp-10"],
      heart: ["emp-11", "emp-12"],
      insightful: ["emp-1"],
      idea: ["emp-10"]
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-4",
    authorId: "emp-3",
    authorName: "Jessica Taylor",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "VP of People Operations",
    authorDepartment: "HR",
    content: "Please join me in offering a warm Acme welcome to Lucas Mercer, who has joined us as a Junior Fullstack Developer under our Engineering Guild! 💻 Sven and Elena are getting him oriented, and he is already actively contributing to our front-end builds.\n\nReach out to Lucas to say hello or invite him to virtual coffee! Warm welcome Lucas!\n\n#Onboarding #CompanyCulture #AcmeEngineering",
    date: "2026-05-20T11:00:00Z",
    hashtags: ["Onboarding", "CompanyCulture", "AcmeEngineering"],
    likes: ["emp-1", "emp-2", "emp-4", "emp-8", "emp-9", "emp-13"],
    reactions: {
      clapping: ["emp-1", "emp-9"],
      heart: ["emp-2", "emp-8", "emp-13"],
      insightful: [],
      idea: []
    },
    comments: [
      {
        id: "c-4",
        postId: "post-4",
        authorId: "emp-13",
        authorName: "Lucas Mercer",
        authorAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200&h=200",
        authorTitle: "Junior Fullstack Developer (New Joiner)",
        content: "Extremely happy to be here! The documentation in the wiki has made bootstrapping my workstation a total breeze.",
        date: "2026-05-20T11:45:00Z"
      }
    ],
    visibility: ["all"]
  },
  {
    id: "post-5",
    authorId: "emp-1",
    authorName: "Alex Rivera",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Chief Operating Officer & Systems Administrator",
    authorDepartment: "Operations",
    content: "A quick update on our office physical workspaces: We have completed transitioning the entire physical lounge area in our head office to run on energy-efficient smart building infrastructure. Our server rack thermal schedules are also showing a 22% reduction in static footprint under our automated power-down workflows. A true step toward eco-conscious hybrid operating environments!\n\n#Sustainability #SmartOffice #OperationalExcellence",
    date: "2026-05-19T13:30:00Z",
    hashtags: ["Sustainability", "SmartOffice", "OperationalExcellence"],
    likes: ["emp-3", "emp-4", "emp-7", "emp-8"],
    reactions: {
      clapping: ["emp-8"],
      heart: ["emp-3"],
      insightful: ["emp-4", "emp-7"],
      idea: []
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-6",
    authorId: "emp-4",
    authorName: "Michael Chang",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Staff Cloud Engineer",
    authorDepartment: "Engineering",
    content: "Quick poll for the Engineering and Product teams. As we map out our CI/CD optimizations for the upcoming fiscal quarter, which bottleneck is currently dampening your sprint flow most noticeably?\n\nCast your vote below so we can allocate server cores and pipeline shards where it moves the needle! 👇",
    date: "2026-05-18T15:20:00Z",
    hashtags: ["DevOps", "CICD", "DX", "DeveloperProductivity"],
    likes: ["emp-2", "emp-9", "emp-10", "emp-13"],
    reactions: {
      clapping: ["emp-13"],
      heart: [],
      insightful: ["emp-2", "emp-9"],
      idea: ["emp-10"]
    },
    poll: {
      question: "What is your primary CI/CD velocity bottleneck?",
      options: [
        { id: "opt-1", text: "Webpack/Vite static compilation times", votes: ["emp-2", "emp-10", "emp-13"] },
        { id: "opt-2", text: "Integrations/End-to-End browser UI tests", votes: ["emp-5", "emp-9"] },
        { id: "opt-3", text: "Database migration seeding scripts", votes: ["emp-4"] },
        { id: "opt-4", text: "Kubernetes staging deployment startup lags", votes: ["emp-1"] }
      ]
    },
    comments: [
      {
        id: "c-5",
        postId: "post-6",
        authorId: "emp-2",
        authorName: "Sarah Chen",
        authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
        authorTitle: "Principal Frontend Architect",
        content: "Vite dev boot is stellar, but actual production bundles with TS static checks take up to 3 minutes. Resolving this would be huge!",
        date: "2026-05-18T15:40:00Z"
      }
    ],
    visibility: ["all"]
  },
  {
    id: "post-7",
    authorId: "emp-11",
    authorName: "Emily Watson",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Employee Engagements Specialist",
    authorDepartment: "HR",
    content: "What a spectacular turnout for yesterday afternoon's virtual coffee break with the Product Design crew! We discussed everything from modern glassmorphism UI structures to the absolute best artisan coffee shop locations across our local hubs. ☕\n\nNext session is locked for June 4th and we are introducing team Pictionary overlays. Put it in your calendars!\n\n#ActiveWorkplace #CultureBoost #SocialAcme",
    date: "2026-05-17T09:40:00Z",
    hashtags: ["ActiveWorkplace", "CultureBoost", "SocialAcme"],
    likes: ["emp-3", "emp-8", "emp-10", "emp-11", "emp-12"],
    reactions: {
      clapping: ["emp-3", "emp-10"],
      heart: ["emp-8", "emp-12"],
      insightful: [],
      idea: []
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-8",
    authorId: "emp-8",
    authorName: "Sven Lindstrom",
    authorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Facilities & Office Experience Lead",
    authorDepartment: "Operations",
    content: "The brand new rooftop garden on our SF head office is officially open! 🌿 We've integrated ergonomic work pods, high-speed Wi-Fi access points, and solar charging counters to support outdoor deep-focus periods. Working from the terrace in the afternoon is an absolute gamechanger.\n\nEnjoy the sun and grab some iced cold brew on tap inside the pantry!\n\n#OfficeEnvironment #GreenWorkspace #AcmeLife",
    date: "2026-05-16T12:00:00Z",
    hashtags: ["OfficeEnvironment", "GreenWorkspace", "AcmeLife"],
    likes: ["emp-1", "emp-2", "emp-3", "emp-6", "emp-8", "emp-10", "emp-11", "emp-13"],
    reactions: {
      clapping: ["emp-2", "emp-10", "emp-13"],
      heart: ["emp-3", "emp-11"],
      insightful: ["emp-1"],
      idea: []
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-9",
    authorId: "emp-10",
    authorName: "Rohan Gupta",
    authorAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Senior Product Designer",
    authorDepartment: "Product",
    content: "Just finalized draft schematics for our brand new Dark Mode overlay patterns. Our primary goals were reducing glare and maintaining optimal AAA contrast scores across technical documentation schemas. We swapped generic charcoal black for a deep cosmic slate mix that feels sleek, warm, and highly immersive.\n\nFigma link is locked. Comment below with your initial readability feedback!\n\n#DarkModeDesign #ContrastColors #DesignTokens",
    date: "2026-05-15T15:00:00Z",
    hashtags: ["DarkModeDesign", "ContrastColors", "DesignTokens"],
    likes: ["emp-2", "emp-5", "emp-10", "emp-12", "emp-13"],
    reactions: {
      clapping: ["emp-13"],
      heart: ["emp-2", "emp-12"],
      insightful: ["emp-5"],
      idea: ["emp-10"]
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-10",
    authorId: "emp-12",
    authorName: "Sophia Martinez",
    authorAvatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Senior Content Lead",
    authorDepartment: "Marketing",
    content: "Thrilled to share that the introductory installment of our Acme Technology Podcast is live! 🎙️ In this session, I sat down with VP of Engineering Marcus Vance to explore Acme's unique DevOps culture, serverless micro-environments, and what it takes to operate a highly autonomous global remote engineering organization.\n\nStream it directly on this platform's Media tab!\n\n#TechPodcast #AcmeVoice #AutonomyInTech",
    date: "2026-05-13T10:15:00Z",
    hashtags: ["TechPodcast", "AcmeVoice", "AutonomyInTech"],
    likes: ["emp-1", "emp-3", "emp-6", "emp-9", "emp-11", "emp-12"],
    reactions: {
      clapping: ["emp-6", "emp-11"],
      heart: ["emp-3"],
      insightful: ["emp-1", "emp-9"],
      idea: []
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-11",
    authorId: "emp-7",
    authorName: "Diana Prince",
    authorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Director of Financial Planning",
    authorDepartment: "Finance",
    content: "Our annual fiscal audits have wrapped up with completely spotless scorecards! Massive thank you to our systems coordinators for writing automated integrations that dynamically fetch SaaS subscriptions directly into our financial forecasting models. Saved us over 80 hours of manual reconciliation work.\n\n#FinOps #Automation #DataAccuracy",
    date: "2026-05-12T16:00:00Z",
    hashtags: ["FinOps", "Automation", "DataAccuracy"],
    likes: ["emp-1", "emp-4", "emp-7", "emp-9"],
    reactions: {
      clapping: ["emp-1", "emp-9"],
      heart: [],
      insightful: ["emp-4"],
      idea: []
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-12",
    authorId: "emp-9",
    authorName: "Marcus Vance",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "VP of Engineering",
    authorDepartment: "Engineering",
    content: "In preparation for our summer Hackathon (sign-up details inside the Events module!), we are spinning up pre-architected Kubernetes clusters pre-loaded with Vector databases, premium LLM endpoints, and styling UI boilerplates. Our goal is to let every team focus entirely on product intuition without spending day 1 provisioning server stacks.\n\nCan't wait to see what you build!\n\n#Hackathon2026 #K8s #AIGrounds #AcmeEngineering",
    date: "2026-05-11T13:00:00Z",
    hashtags: ["Hackathon2026", "K8s", "AIGrounds", "AcmeEngineering"],
    likes: ["emp-2", "emp-4", "emp-5", "emp-9", "emp-10", "emp-13"],
    reactions: {
      clapping: ["emp-2", "emp-4", "emp-13"],
      heart: ["emp-10"],
      insightful: ["emp-5"],
      idea: ["emp-10"]
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-13",
    authorId: "emp-3",
    authorName: "Jessica Taylor",
    authorAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "VP of People Operations",
    authorDepartment: "HR",
    content: "We just rolled out our Q2 Engagement Survey! Acme is dedicated to continuous evolution, and your direct, unfiltered inputs have shaped policy expansions like our mental health and physical stipend packages. Let us know how we can make our working environments even better.\n\nTakes less than 5 minutes to submit and grants 50 Acme Reward Points upon completion! Check your mailbox for links.",
    date: "2026-05-10T11:00:00Z",
    hashtags: ["CompanyCulture", "EmployeeVoice", "HRWellness"],
    likes: ["emp-1", "emp-3", "emp-8", "emp-11"],
    reactions: {
      clapping: ["emp-1", "emp-11"],
      heart: ["emp-8"],
      insightful: [],
      idea: []
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-14",
    authorId: "emp-2",
    authorName: "Sarah Chen",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Principal Frontend Architect",
    authorDepartment: "Engineering",
    content: "I'll be hosting a brief technical sync next Monday on Web Components and how we can integrate them into our legacy microfrontends. If you are developing features in engineering or cataloging layouts in product, you'll definitely find this useful.\n\nDetails inside the Events tab. Grab your spots!\n\n#Frontend #Architects #WebComponents #TechnicalSync",
    date: "2026-05-09T14:40:00Z",
    hashtags: ["Frontend", "Architects", "WebComponents", "TechnicalSync"],
    likes: ["emp-4", "emp-9", "emp-13"],
    reactions: {
      clapping: ["emp-13"],
      heart: [],
      insightful: ["emp-9"],
      idea: ["emp-4"]
    },
    comments: [],
    visibility: ["all"]
  },
  {
    id: "post-15",
    authorId: "emp-10",
    authorName: "Rohan Gupta",
    authorAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
    authorTitle: "Senior Product Designer",
    authorDepartment: "Product",
    content: "A beautiful quote from John Maeda to kickstart the weekend: 'Simplicity is about subtracting the obvious and adding the meaningful.' Design isn't just decoration — it's context, empathy, and logic translated visually. Have a restful weekend everyone!\n\n#DesignWisdom #ProductSimplicity #MaedaQuote",
    date: "2026-05-08T16:00:00Z",
    hashtags: ["DesignWisdom", "ProductSimplicity", "MaedaQuote"],
    likes: ["emp-2", "emp-3", "emp-5", "emp-10", "emp-12"],
    reactions: {
      clapping: ["emp-2", "emp-5"],
      heart: ["emp-3", "emp-12"],
      insightful: [],
      idea: []
    },
    comments: [],
    visibility: ["all"]
  }
];

// --- 5 WIKI ARTICLES (Knowledge Hub, rich contents) ---
export const wikiArticles: WikiArticle[] = [
  {
    id: "art-1",
    title: "Acme Code of Conduct & Remote-First Standards",
    content: "Welcome to Acme! This document outlines our core community behavioral guidelines and remote collaboration practices. Our workspace strives for inclusivity, deep-focus autonomy, and high empathy across all communication nodes.\n\n### 1. Collaborative Posture\nWe communicate asynchronously as a default. Do not expect immediate responses to non-emergency messages. Respect the focus boundary of your team.\n\n### 2. Standard Meeting Hours\nOur core collaborating timezone covers 10:00 AM to 3:00 PM EST. Try to restrict larger group calendar synchronization to this block.\n\n### 3. Inclusive Terminology\nEnsure we write code comments, internal reviews, and documentation screens with inclusive terminology. Keep system error codes friendly and informative.",
    category: "Policy",
    authorId: "emp-3",
    authorName: "Jessica Taylor",
    date: "2026-01-10",
    views: 1420,
    version: 3,
    lastUpdated: "2026-05-18",
    history: [
      { version: 1, updatedBy: "Jessica Taylor", date: "2026-01-10", summary: "Initial drafting of remote guidelines" },
      { version: 2, updatedBy: "Alex Rivera", date: "2026-03-04", summary: "Added office access protocols" },
      { version: 3, updatedBy: "Jessica Taylor", date: "2026-05-18", summary: "Updated mental health benefits references" }
    ]
  },
  {
    id: "art-2",
    title: "Engineering Tech Stack Architecture and Deployment Specs",
    content: "Our tech stacks are selected to optimize performance, scalability, and developer experience. This document cataloging the active infrastructure.\n\n### 1. Frontend Core\nWe use **React 19** and **Vite** for speedy builds. Tailwind CSS handles layout styling. Motion provides micro-interactions.\n\n### 2. Server Layers\nOur custom backends are standing on Node.js/TypeScript running lightweight Express proxies, with esbuild compiling standalone CJS modules inside container instances.\n\n### 3. Container Topology\nOur microservices run as auto-scaled workloads in Cloud Run, with VPC endpoints querying cloud-native Firestore schemas. Security rules strictly guard read/write schemas.",
    category: "Engineering Book",
    authorId: "emp-9",
    authorName: "Marcus Vance",
    date: "2026-02-15",
    views: 924,
    version: 2,
    lastUpdated: "2026-05-23",
    history: [
      { version: 1, updatedBy: "Marcus Vance", date: "2026-02-15", summary: "Initial backend topology drafting" },
      { version: 2, updatedBy: "Michael Chang", date: "2026-05-23", summary: "Updated Cloud Run environment setups" }
    ]
  },
  {
    id: "art-3",
    title: "Acme Design Guidelines: Figma Tokens & Color Architecture",
    content: "ACME design values center on whitespace, visual clarity, precise typography tracking, and high-contrast accessibility. We draw inspiration from Stripe, Vercel, and Linear layouts.\n\n### 1. Primary Canvas Themes\nWe enforce a default high-contrast light theme alongside a rich slate-based dark theme. We avoid using pure black '#000' in favor of a deeper slate tone.\n\n### 2. Font Standards\nOur display typography uses Space Grotesk (tracking-tight) and outfit, paired with Inter for standard legible UI labels, and JetBrains Mono for data, timestamps, or system codes.\n\n### 3. Glassmorphic Accents\nCard borders are kept subtle (1px width) styled with standard gradients and transparent overlays.",
    category: "Design System",
    authorId: "emp-10",
    authorName: "Rohan Gupta",
    date: "2026-03-01",
    views: 840,
    version: 1,
    lastUpdated: "2026-03-01",
    history: [
      { version: 1, updatedBy: "Rohan Gupta", date: "2026-03-01", summary: "Created design tokens schema" }
    ]
  },
  {
    id: "art-4",
    title: "AI Security Posture & Gemini API Governance",
    content: "Acme has established absolute boundaries safeguarding client data when querying Large Language Models. This document lists the core rules.\n\n### 1. Zero Direct Client API Calls\nWe strictly forbid embedding any API keys inside client browsers. All calls must route securely via server Express handles to conceal keys.\n\n### 2. User Data Protections\nNever feed personal client IDs or banking data to model parameters. Mask employee phone numbers and confidential financial models prior to forwarding API calls.",
    category: "Product Strategy",
    authorId: "emp-1",
    authorName: "Alex Rivera",
    date: "2026-04-12",
    views: 512,
    version: 2,
    lastUpdated: "2026-05-02",
    history: [
      { version: 1, updatedBy: "Alex Rivera", date: "2026-04-12", summary: "Initial LLM governance standards" },
      { version: 2, updatedBy: "Marcus Vance", date: "2026-05-02", summary: "Included SSH credential masking protocols" }
    ]
  },
  {
    id: "art-5",
    title: "Workstation Onboarding Bootstraps & Workspace Setup",
    content: "Bootstrapping guide for developers, product managers, and interns of the Acme workspace.\n\n### 1. System Requirements\nPlease install Docker Engine, node env manager (prefer nvm), and modern Git interfaces. Fully support MacOS core and Linux systems.\n\n### 2. Sandbox Setup\nRun `npm install` to populate the `node_modules` structure. Execute `npm run dev` to start the local developer server, running on port 3000.\n\n### 3. Multi-project structures\nWe maintain our codebase inside a modular structure. Ensure you review the typescript configurations before making global imports.",
    category: "General Guide",
    authorId: "emp-2",
    authorName: "Sarah Chen",
    date: "2026-05-11",
    views: 310,
    version: 1,
    lastUpdated: "2026-05-11",
    history: [
      { version: 1, updatedBy: "Sarah Chen", date: "2026-05-11", summary: "Added node setup guidelines" }
    ]
  }
];

// --- 8 SEEDED GALLERY IMAGES (Masonry layout, office celebrations, high-quality Unsplace) ---
export const galleryImages = [
  {
    id: "gal-1",
    url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800",
    title: "Modern Corporate HQ Lounge",
    description: "Our fully open SF lounge featuring high-speed outdoor terminals and sustainable workspaces.",
    category: "Office Workspace",
    date: "2026-05-10"
  },
  {
    id: "gal-2",
    url: "https://images.unsplash.com/photo-1531535934027-667f6db775ae?auto=format&fit=crop&q=80&w=800",
    title: "Product Sprint Brainstorming",
    description: "Product and Design crew mapping out our Q2 UI/UX wireframes and interaction specs.",
    category: "Team Collaboration",
    date: "2026-05-12"
  },
  {
    id: "gal-3",
    url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
    title: "Global Engineering Hackathon",
    description: "Developers spinning up server infrastructure, caching schemas, and LLM backends.",
    category: "Hackathon",
    date: "2026-05-01"
  },
  {
    id: "gal-4",
    url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
    title: "Acme Core Team Lunch Delivery",
    description: "Sven organizing our bi-weekly hybrid lunch and food deliveries in local hub cities.",
    category: "Office Celebrations",
    date: "2026-05-18"
  },
  {
    id: "gal-5",
    url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
    title: "Rooftop Garden Workspace pods",
    description: "The brand new outdoor work station pods ready with natural shade and full charging slots.",
    category: "Office Workspace",
    date: "2026-05-15"
  },
  {
    id: "gal-6",
    url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    title: "Bootcamp Hackathon Champions",
    description: "Celebrating the winning product demo of our first-quarter interns. Amazing talent!",
    category: "Hackathon",
    date: "2026-04-20"
  },
  {
    id: "gal-7",
    url: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800",
    title: "Q1 Global Retrospective Panel",
    description: "Alex and Jessica discussing remote-first engagement stats and culture feedback.",
    category: "Office Celebrations",
    date: "2026-04-05"
  },
  {
    id: "gal-8",
    url: "https://images.unsplash.com/photo-1542744173-8e0ee26af7b5?auto=format&fit=crop&q=80&w=800",
    title: "Creative Brainstorming Session",
    description: "Mapping typography tracking and display headers overlay options during design sprint.",
    category: "Team Collaboration",
    date: "2026-05-08"
  }
];

// --- 2 CALENDAR EVENTS ---
export const calendarEvents: CalendarEvent[] = [
  {
    id: "evt-1",
    title: "Monthly Corporate Town Hall Q2 Keynotes",
    description: "Join COO Alex Rivera and HR VP Jessica Taylor as they summarize our Q2 roadmap. Explore new benefits plans, product expansions, and team recognition awards. Video Q&A and active chat enabled throughout. Open to all teams global.",
    date: "2026-05-29",
    time: "10:00 AM - 11:30 AM EST",
    type: "townhall",
    location: "Zoom HQ & SF Lounge Broadcast",
    meetingLink: "https://zoom.us/j/acme-town-hall-q2-keynote",
    rsvpList: ["emp-1", "emp-2", "emp-3", "emp-5", "emp-9", "emp-10"],
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=500",
    creatorId: "emp-1"
  },
  {
    id: "evt-2",
    title: "Acme Global Summer Hackathon 2026",
    description: "36 hours of design and development sprint! Form teams up to 5 members to build high-fidelity applications targeting developer experience, internal productivity, and workplace sustainability. Premium judges panel, large cash rewards, and official Acme trophies are locked.",
    date: "2026-06-12",
    time: "09:00 AM EST (Fri) - 06:00 PM EST (Sat)",
    type: "hackathon",
    location: "Global Remote (Slack channels) & All active regional offices",
    meetingLink: "https://slack.com/acme-hackathon-hq",
    rsvpList: ["emp-2", "emp-4", "emp-9", "emp-10", "emp-13"],
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=500",
    creatorId: "emp-9"
  }
];

// --- 10 SEEDED KUDOS (Peers recognition, Celebration cards) ---
export const kudosHistory: KudoItem[] = [
  {
    id: "kud-1",
    senderId: "emp-3",
    senderName: "Jessica Taylor",
    senderAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-2",
    receiverName: "Sarah Chen",
    receiverAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Culture Champion",
    message: "Sarah organized an incredibly informative and warm Lunch & Learn on accessibility guidelines. She breaks complex CSS logic down into conversational best practices. Thank you for spreading positive learning!",
    date: "2026-05-22",
    likes: ["emp-1", "emp-10", "emp-11"]
  },
  {
    id: "kud-2",
    senderId: "emp-2",
    senderName: "Sarah Chen",
    senderAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-10",
    receiverName: "Rohan Gupta",
    receiverAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Innovator",
    message: "Rohan designed stunning UX systems mapping all our variables directly to clean Figma layout properties. It completely streamlined Frontend implementation and eliminated all design tech debt. Absolutely brilliant!",
    date: "2026-05-21",
    likes: ["emp-5", "emp-13"]
  },
  {
    id: "kud-3",
    senderId: "emp-9",
    senderName: "Marcus Vance",
    senderAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-4",
    receiverName: "Michael Chang",
    receiverAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Problem Solver",
    message: "Michael resolved an intricate staging database query deadlock on Thursday that was blocking build releases. He jumped on a late-night call and streamlined the indexing metrics within minutes. Absolute savior!",
    date: "2026-05-20",
    likes: ["emp-1", "emp-2", "emp-9"]
  },
  {
    id: "kud-4",
    senderId: "emp-5",
    senderName: "Elena Rostova",
    senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-1",
    receiverName: "Alex Rivera",
    receiverAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Leadership Star",
    message: "Alex provided stellar executive coaching during our marketing transition sprint. He helps unblock corporate red-tape and keeps our Product Roadmaps highly autonomous. Truly grateful for your support!",
    date: "2026-05-19",
    likes: ["emp-3", "emp-7"]
  },
  {
    id: "kud-5",
    senderId: "emp-2",
    senderName: "Sarah Chen",
    senderAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-8",
    receiverName: "Sven Lindstrom",
    receiverAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Team Player",
    message: "Sven Lindstrom is the absolute anchor of physical office wellness. Everything from ergonomic seating setups to healthy meal deliveries is curated flawlessly. Outstanding contribution Sven!",
    date: "2026-05-18",
    likes: ["emp-3", "emp-11", "emp-13"]
  },
  {
    id: "kud-6",
    senderId: "emp-11",
    senderName: "Emily Watson",
    senderAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-3",
    receiverName: "Jessica Taylor",
    receiverAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Team Player",
    message: "Jessica provides incredible support for team onboarding. Helping map benefits guidelines and workspace orientations gracefully. The best HR lead in the industry!",
    date: "2026-05-15",
    likes: ["emp-1", "emp-11"]
  },
  {
    id: "kud-7",
    senderId: "emp-6",
    senderName: "David Kojo",
    senderAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-12",
    receiverName: "Sophia Martinez",
    receiverAvatar: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Innovator",
    message: "Sophia written superb copy and produced interactive launch transcripts for the Acme tech podcast. Our brand position is incredibly strong due to your content standards!",
    date: "2026-05-14",
    likes: ["emp-1", "emp-6"]
  },
  {
    id: "kud-8",
    senderId: "emp-10",
    senderName: "Rohan Gupta",
    senderAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-2",
    receiverName: "Sarah Chen",
    receiverAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Problem Solver",
    message: "Sarah ironed out complex fluid spacing logic across our custom responsive drawer layouts. She saved our mobile-responsive navigation from looking cluttered. Legendary UI craft, Sarah!",
    date: "2026-05-10",
    likes: ["emp-10", "emp-13"]
  },
  {
    id: "kud-9",
    senderId: "emp-2",
    senderName: "Sarah Chen",
    senderAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-13",
    receiverName: "Lucas Mercer",
    receiverAvatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Culture Champion",
    message: "A quick kudo to our newest frontend engineering teammate Lucas Mercer, who set up his developer workstation and submitted his first clean PR within 48 hours of onboarding. Exciting tech trajectory, Lucas!",
    date: "2026-05-12",
    likes: ["emp-9"]
  },
  {
    id: "kud-10",
    senderId: "emp-1",
    senderName: "Alex Rivera",
    senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200",
    receiverId: "emp-9",
    receiverName: "Marcus Vance",
    receiverAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200",
    badge: "Leadership Star",
    message: "Marcus Vance is managing our engineering scaling brilliantly. Keeping system outages close to zero under heavy product testing pipelines. Exemplary systems leadership!",
    date: "2026-05-08",
    likes: ["emp-1", "emp-4"]
  }
];

// --- 5 REALISTIC DOCUMENTS ---
export const documents: DocumentFile[] = [
  {
    id: "doc-1",
    name: "Acme Q2 Strategic Business Planning.pdf",
    category: "Legal",
    size: "4.2 MB",
    type: "PDF",
    uploadDate: "2026-05-12",
    downloadUrl: "#",
    aiSummary: "SUMMARY ANALYSIS: This core document maps Acme's Q2 product objectives and target market trends.\n\n- Key Targets: 40% growth in corporate engagement indexes.\n- Security Posture: Shift all LLM interfaces fully to server-side environments and rotate credentials quarterly.\n- Budget Allocations: $2.4M earmarked for server-infrastructure scaling and hybrid workplace enhancements.\n- Operational Posture: Retain remote-first focus with structured Tuesdays/Thursdays office social support."
  },
  {
    id: "doc-2",
    name: "Employees Healthcare and Expanded Benefits Guide.pdf",
    category: "HR",
    size: "1.8 MB",
    type: "PDF",
    uploadDate: "2026-05-20",
    downloadUrl: "#",
    aiSummary: "BENEFITS MANUAL SUMMARY:\n\n- Core Highlight: Introduction of $1,200 annual subventions covering therapeutic counseling, gym passes, and mindfulness app subscriptions.\n- Process for Reimbursements: Submissions must be uploaded via Expensify under the wellness category.\n- Deadline: Sign up and synchronize eligibility cards by mid-month."
  },
  {
    id: "doc-3",
    name: "Corporate Standard Remote Hybrid Workspace Policy.docx",
    category: "HR",
    size: "820 KB",
    type: "DOCX",
    uploadDate: "2026-05-18",
    downloadUrl: "#",
    aiSummary: "HYBRID HANDBOOK SUMMARY:\n\n- Posture: Defaults to remote-first with high focus autonomy.\n- Office Collaborative Hours: Collaborative days open on Tuesdays and Thursdays with office snacks physical lounge access.\n- Tech Sandbox Standard: Onboarding bootstraps must satisfy IAM sandboxes compliance prior to pipeline deployments."
  },
  {
    id: "doc-4",
    name: "Figma UI Token Guide & Visual Style Tokens.xlsx",
    category: "Technical",
    size: "1.2 MB",
    type: "XLSX",
    uploadDate: "2026-05-15",
    downloadUrl: "#",
    aiSummary: "DESIGN TOKEN EXPORTS BRIEF:\n\n- Primary Font Pairings: Space Grotesk (headings) and Inter (standard labels).\n- Theme Settings: Swapped dark theme solid carbon black for deep warm cosmic slate arrays.\n- Border-Radius standards: Card wrappers use subtle clean 12px corners mapped to glassmorphism."
  },
  {
    id: "doc-5",
    name: "SaaS Expense Control and Compliance Policy.pdf",
    category: "Financial",
    size: "2.5 MB",
    type: "PDF",
    uploadDate: "2026-05-21",
    downloadUrl: "#",
    aiSummary: "FINANCE MANUAL ANALYSIS:\n\n- Cutoff Deadline: Q1 submissions must be uploaded by Friday at 5:00 PM EST.\n- Expense Audit Rules: SaaS subscriptions must match automated IAM reconciliations.\n- Non-compliance outcomes: Late claims will automatically route toward Q3 metrics."
  }
];

// --- 10 SEEDED APP NOTIFICATIONS ---
export const notifications: AppNotification[] = [
  {
    id: "not-1",
    type: "announcement",
    title: "Urgent Security Action Required",
    message: "Mandatory SSH Key Rotation and IAM audit by Tuesday, May 26th.",
    date: "2026-05-23T08:00:00Z",
    read: false,
    targetId: "ann-2"
  },
  {
    id: "not-2",
    type: "kudo",
    title: "You received a Kudo!",
    message: "Jessica Taylor recognized you for your Culture Champion accessibility work.",
    date: "2026-05-22T16:50:00Z",
    read: false,
    targetId: "kud-1"
  },
  {
    id: "not-3",
    type: "announcement",
    title: "New Roadmaps Rollout Highlighted",
    message: "Alex Rivera pinned: 'Roadmap and Q2 Global Objectives presentations is Thursday'.",
    date: "2026-05-22T10:00:00Z",
    read: false,
    targetId: "ann-1"
  },
  {
    id: "not-4",
    type: "comment",
    title: "New comment on your post",
    message: "Rohan Gupta commented on your Design System CSS Properties milestone.",
    date: "2026-05-22T17:03:00Z",
    read: true,
    targetId: "post-1"
  },
  {
    id: "not-5",
    type: "event",
    title: "Town Hall Invitation Received",
    message: "You are invited to: 'Monthly Town Hall Keynotes'. RSVP now.",
    date: "2026-05-22T11:00:00Z",
    read: true,
    targetId: "evt-1"
  },
  {
    id: "not-6",
    type: "system",
    title: "Corporate Survey Active",
    message: "Get 50 reward points for filling out our Q2 Engagement Survey.",
    date: "2026-05-20T11:00:00Z",
    read: true,
    targetId: "post-13"
  },
  {
    id: "not-7",
    type: "kudo",
    title: "Team Player Award Created",
    message: "Sarah Chen recognized Sven Lindstrom for custom Physical office wellness curation.",
    date: "2026-05-18T12:05:00Z",
    read: true,
    targetId: "kud-5"
  },
  {
    id: "not-8",
    type: "event",
    title: "Hackathon Clusters Live",
    message: "Marcus Vance published: Acme Global Summer Hackathon 2026 details.",
    date: "2026-05-11T13:00:00Z",
    read: true,
    targetId: "evt-2"
  },
  {
    id: "not-9",
    type: "announcement",
    title: "Brand Figma Guidelines published",
    message: "David Kojo published brand guideline libraries and components schedules.",
    date: "2026-05-19T09:00:00Z",
    read: true,
    targetId: "ann-5"
  },
  {
    id: "not-10",
    type: "like",
    title: "Your post received support",
    message: "Staff Cloud Engineer Michael Chang supported your style specs release.",
    date: "2026-05-22T16:47:00Z",
    read: true,
    targetId: "post-1"
  }
];

// --- SEEDED ANALYTICS FOR ADMINS COMMAND CENTER ---
export const analyticsSummary: AnalyticsSummary = {
  totalEmployees: 13,
  activeFeedUsers: 11,
  acknowledgementRate: 78,
  recognitionCount: 34,
  departmentEngagement: [
    { department: "Engineering", posts: 6, kudus: 12 },
    { department: "Product", posts: 4, kudus: 8 },
    { department: "Marketing", posts: 3, kudus: 6 },
    { department: "HR", posts: 2, kudus: 5 },
    { department: "Operations", posts: 1, kudus: 2 },
    { department: "Finance", posts: 1, kudus: 1 }
  ],
  visitorHighlights: [
    { date: "May 17", visitors: 95 },
    { date: "May 18", visitors: 112 },
    { date: "May 19", visitors: 124 },
    { date: "May 20", visitors: 118 },
    { date: "May 21", visitors: 142 },
    { date: "May 22", visitors: 156 },
    { date: "May 23", visitors: 138 }
  ],
  moderationCount: 0
};
