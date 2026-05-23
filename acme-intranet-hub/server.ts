import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

import { employees, announcements, calendarEvents, wikiArticles, posts, documents } from "./src/data";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI client lazily or safely
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!ai) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      ai = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return ai;
}

// ==========================================
// Authentication Endpoint (Mock Login)
// ==========================================
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  // Demo Password Check
  if (password !== "Password123!") {
    return res.status(401).json({ error: "Invalid credentials. Try Password123!" });
  }

  // Find exact user matching email
  const user = employees.find((emp) => emp.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(404).json({ error: "No employee profile found for this email" });
  }

  return res.json({ user });
});

// ==========================================
// AI Assistant (Context Aware Chatbot)
// ==========================================
app.post("/api/ai/chat", async (req, res) => {
  const { message, history, userContext } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const client = getGeminiClient();

  if (!client) {
    // Elegant fallback fallback message when API key is missing
    return res.json({
      text: "👋 I'm the Acme Corporate Intel Assistant. Since you haven't configured a real **GEMINI_API_KEY** inside the **Settings > Secrets** panel yet, I will answer using my local deterministic index:\n\n" +
        getLocalMatch(message)
    });
  }

  try {
    // Compile strict operational context to feed to Gemini
    const systemInstruction = `You are "Acme Core Intel AI", the official corporate intranet AI assistant for Acme employees. 
Your goal is to increase transparency, resolve queries quickly, and reinforce culture.

CURRENT DATE: Saturday, May 23rd, 2026.

Active Employee User context querying you:
- Name: ${userContext?.name || "Unknown"}
- Title: ${userContext?.title || "Employee"}
- Department: ${userContext?.department || "General"}
- Role: ${userContext?.role || "Employee"}

ACME COMPANY KNOWLEDGE BASE:

1. ORG DIRECTORY (13 Personnel):
${employees.map(e => `- ${e.name} (${e.title}, Dept: ${e.department}, Email: ${e.email}, Manager: ${e.managerName || "None"}, Skills: ${e.skills.join(", ")})`).join("\n")}

2. ACTIVE ANNOUNCEMENTS (Top 5 Pinned/Recent):
${announcements.slice(0, 5).map(a => `- [${a.priority.toUpperCase()}] "${a.title}" by ${a.authorName} on ${a.date}. Content excerpt: ${a.content.substring(0, 150)}...`).join("\n")}

3. CALENDAR UPCOMING EVENTS:
${calendarEvents.map(v => `- "${v.title}" on ${v.date} ${v.time} (${v.type}, Location: ${v.location}). Link: ${v.meetingLink}`).join("\n")}

4. POPULAR WIKI ARTICLES FOR QUICK LINKS:
${wikiArticles.map(w => `- "${w.title}" [Category: ${w.category}] by ${w.authorName}. Overview: ${w.content.substring(0, 120)}...`).join("\n")}

OPERATIONAL GUIDELINES:
- Provide friendly, concise, and highly professional corporate responses.
- Refer to employees by their correct title and name when asked who has specific skills or who is in charge of departments.
- Never make up information. If an employee isn't in the directory, say they are not listed or aren't a seeded employee yet.
- Use clean Markdown text elements, bullet lists, and bold headers in your responses.`;

    // Map conversation history
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const turn of history) {
        contents.push({
          role: turn.sender === "user" ? "user" : "model",
          parts: [{ text: turn.text }]
        });
      }
    }
    // Append current user voice
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "I was unable to retrieve a response from the model. Please retry in a few moments.";
    return res.json({ text: replyText });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({
      error: "Gemini server process failed. Proceeding with fallback indices.",
      text: "⚠️ I encountered an API error querying Gemini. Here's a quick index result:\n\n" + getLocalMatch(message)
    });
  }
});

// ==========================================
// AI Daily Digest Generator
// ==========================================
app.post("/api/ai/daily-digest", async (req, res) => {
  const { user } = req.body;

  if (!user) {
    return res.status(400).json({ error: "User context is required" });
  }

  const client = getGeminiClient();

  // Local fallback if no API key
  if (!client) {
    const defaultLocalDigest = `### ☀️ Good Morning, ${user.name}!
Welcome to your Acme Daily Brief for **Saturday, May 23rd, 2026**.

* **Security Mandate**: All **${user.department === "Engineering" ? "Engineering members" : "personnel"}** must perform their mandatory SSH Key Rotation and update IAM credentials. (Due May 26th)
* **What's Trending**: Lucas Mercer just completed onboarding! Invite our newest Junior Fullstack developer to a virtual coffee.
* **Featured Badge**: *Sarah Chen* received **Culture Champion** badge from *Jessica Taylor*.
* **Upcoming Highlight**: Global Q2 Town Hall & Roadmap keynote occurs next Friday, May 29th at 10 AM EST. Zoom RSVP is open!`;

    return res.json({ text: defaultLocalDigest });
  }

  try {
    const systemInstruction = `You are the Acme Daily Executive Brief, a professional, positive, and deeply personalized AI summary generator. 
We generate a visually striking personal digest tailored to the employee based on what's active in the workspace.

CURRENT DATE: Saturday, May 23rd, 2026.
Focus on creating visual rhythm using Markdown headers, emojis, and bold key terms. Keep the digest under 200 words but make it hit the "empathic, structured, and informative" sweet spot.`;

    const prompt = `Generate a customized Acme Daily Executive Brief for the following employee:
- Name: ${user.name}
- Title: ${user.title}
- Department: ${user.department}
- Role: ${user.role}

Available Corporate Updates:
1. Pinned high-priority announcements:
   - "Urgent Security Action: Mandatory SSH Key Rotation & IAM Audit" by Marcus Vance. Target: Engineering department. Due: Tues May 26th.
   - "Acme Q2 Roadmap Rollout & All-Hands Video Broadcast" by Alex Rivera. Target: All. Date: Fri May 29th.
2. New Joiner Focus: Junior Developer Lucas Mercer joined on May 20th.
3. Next Event: Monthly Town Hall Q2 Keynotes on May 29th.
4. Recent Recognition Highlights: Sarah Chen got "Culture Champion" from Jessica for accessibility Lunch & Learn. Rohan Gupta got "Innovator" from Sarah for Figma design tokens system.
5. Trending Hashtag activity: #DesignSystem, #Performance, #Onboarding, #Sustainability

Address the employee personally, keep the greeting warm (e.g., "Good morning, ${user.name}"), mention department-specific priorities if they are in Engineering, and summarize what's most relevant for their day. Make sure to use clean bullet points!`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.6
      }
    });

    return res.json({ text: response.text });

  } catch (error: any) {
    console.error("Gemini Digest Error:", error);
    return res.status(500).json({ error: "Failed to generate AI daily brief." });
  }
});

// ==========================================
// Document AI Summarizer Proxy
// ==========================================
app.post("/api/ai/summary", async (req, res) => {
  const { docId, docName, docCategory } = req.body;

  if (!docId) {
    return res.status(400).json({ error: "Document ID is required" });
  }

  const client = getGeminiClient();

  // Find local document seed summary
  const matchedDoc = documents.find(d => d.id === docId);
  const localSummary = matchedDoc?.aiSummary || "Default summary: Acme compliance guidebook outlining audit regulations.";

  if (!client) {
    return res.json({ summary: localSummary + "\n\n*(Loaded from pre-loaded local index analysis)*" });
  }

  try {
    const prompt = `Summarize the corporate document below into a structured executive brief for our employee portal. 

Document Name: ${docName || "Acme Document"}
Category: ${docCategory || "General"}
Expected Context: Re-synthesize the document significance around operational pacing.

Source Information Summary index:
${localSummary}

Please generate an interactive, beautifully formatted Markdown summary with clear bullet points, highlighting 'Action Deliverable' and 'Policy Relevance' for employees. Keep it precise, readable, and highly helpful.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        temperature: 0.4
      }
    });

    return res.json({ summary: response.text });

  } catch (error: any) {
    return res.json({ summary: localSummary + "\n\n*(Fallback loaded due to model api timeout)*" });
  }
});

// ==========================================
// Local Search/Query Matcher Helper function
// ==========================================
function getLocalMatch(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("hr") || q.includes("human resource") || q.includes("people")) {
    return `### 👥 HR & People Team info:
- **Jessica Taylor** is the **VP of People Operations** (Manager ID: Alex Rivera). 
- **Emily Watson** is the **Employee Engagements Specialist**. 
- You can find our comprehensive healthcare guidelines inside the **Documents Hub** named \`Employees Healthcare and Expanded Benefits Guide.pdf\`.`;
  }

  if (q.includes("event") || q.includes("calendar") || q.includes("town") || q.includes("hackathon")) {
    return `### 📅 Upcoming Acme Events:
1. **Monthly Corporate Town Hall Q2 Keynotes**
   - **Date**: Friday, May 29th, 2026 (10:00 AM - 11:30 AM EST)
   - **Location**: Zoom HQ & SF Lounge Broadcast
   - **Host**: Alex Rivera
2. **Acme Global Summer Hackathon 2026**
   - **Date**: Friday, June 12th, 2026
   - **Location**: Open Slack channels & Regional offices`;
  }

  if (q.includes("policy") || q.includes("conduct") || q.includes("hybrid") || q.includes("guidelines")) {
    return `### 📘 Found 2 Company Policies:
1. **Acme Code of Conduct & Remote-First Standards**
   - Includes asynchronous communication defaults, core block hours (10:00 AM - 3:00 PM EST), and inclusive language specs.
2. **Corporate Standard Remote Hybrid Workspace Policy**
   - Remote-first posture with local collaborative physical workspaces open Tuesdays and Thursdays in SF, NY, and London.`;
  }

  if (q.includes("engineering") || q.includes("tech") || q.includes("stack") || q.includes("frontend")) {
    return `### 💻 Engineering Guild:
- **Marcus Vance** is the **VP of Engineering**.
- **Sarah Chen** is the **Principal Frontend Architect** (specializing in React, TypeScript, Next.js, CSS Architecture).
- **Michael Chang** is the **Staff Cloud Engineer** (specializing in AWS, Kubernetes, Terraform, Docker).
- **Lucas Mercer** is our brand new **Junior Fullstack Developer** who joined us this week!`;
  }

  if (q.includes("design") || q.includes("figma") || q.includes("dark")) {
    return `### 🎨 Product Design:
- **Rohan Gupta** is our **Senior Product Designer**. He recently launched the Figma visual style tokens and dark mode design guidelines. Access them inside the **Knowledge Hub** or **Social Feed**!`;
  }

  return `### 🤖 Acme Intel Index Search
I scanned the directory and found general points relative to Acme:
- We have **13 active employees** spanning Engineering, HR, Finance, Marketing, Operations, and Product.
- **Alex Rivera** is our systems administrator and Chief Operating Officer.
- **Sarah Chen** is our Principal Frontend Architect.
- For specific inquiries, try asking about "events", "HR leads", "company policies", or "engineering skills"!`;
}

// ==========================================
// Vite Dev Server Integration Middleware
// ==========================================
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Port 3000 static serving for container operations
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Acme Intranet] Fullstack Server running on port ${PORT}`);
  });
}

startServer();
