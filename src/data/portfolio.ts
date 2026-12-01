// ============================================================
// PORTFOLIO DATA — SINGLE SOURCE OF TRUTH (AUTHENTIC RESUME DATA)
// Updated: November 2026 from latest resume
// ============================================================

export const personalInfo = {
  name: "Shivprasad Pravin Dongapure",
  shortName: "Shivprasad",
  initials: "SD",
  title: "Software Development Engineer | Full-Stack & AI/ML",
  taglines: [
    "Software Development Engineer",
    "Full-Stack Developer",
    "AI & ML Engineer",
    "React & Node.js Specialist",
    "Computer Engineering Student",
  ],
  bio: "Software Development Engineer with hands-on experience building full-stack applications, scalable REST APIs, and database-driven systems using JavaScript, Python, Node.js, React.js, MySQL, and MongoDB. Strong foundation in DSA, OOP, and core computer science with 200+ LeetCode problems solved and 1st place in a national-level hackathon.",
  about: `I'm a B.Tech Computer Engineering student at Government College of Engineering, Jalgaon (CGPA: 8.14/10) with a strong foundation in full-stack web development, AI/ML systems, and software engineering.

I have completed software engineering internships at ModelSuite.ai and NTS Nihon Global. My work spans building MERN-stack talent portals, crowdsourced civic management applications with geo-spatial mapping, real-time computer vision traffic control systems using YOLOv8 and FastAPI, and real-time chat & video applications.

I maintain a daily practice routine solving 200+ DSA problems on LeetCode and continuously building production-grade full-stack & AI projects. I hold NPTEL Elite+Gold certification in Machine Learning & Deep Learning, won 1st Place at a National 36-Hour Hackathon, and actively leverage AI-assisted development tools to improve coding and problem-solving efficiency.`,
  location: "Jalgaon, Maharashtra, India",
  email: "prasaddongapure7660@gmail.com",
  phone: "+91-8956657409",
  resumeUrl: "/Shivprasad_Dongapure.pdf",
  avatar: "/dev.webp",
  socials: {
    github: "https://github.com/Shivprasadpravindongapure",
    linkedin: "https://www.linkedin.com/in/shivprasad-dongapure-35760a290",
    leetcode: "https://leetcode.com/u/ShivprasadPravinDongapure/",
    email: "mailto:prasaddongapure7660@gmail.com",
  },
  stats: [
    { label: "LeetCode Solved", value: 200, suffix: "+" },
    { label: "Current CGPA", value: 8, suffix: ".14" },
    { label: "Diploma Score", value: 80, suffix: ".81%" },
    { label: "GitHub Repos", value: 21, suffix: "+" },
  ],
};

// ============================================================
// SKILLS (ACCURATE FROM LATEST RESUME — NOVEMBER 2026)
// ============================================================

export const skills = [
  {
    category: "Languages",
    emoji: "💻",
    items: [
      { name: "JavaScript", icon: "🟨", level: 92 },
      { name: "Python", icon: "🐍", level: 88 },
      { name: "SQL", icon: "🗄️", level: 85 },
      { name: "Java", icon: "☕", level: 82 },
      { name: "C++", icon: "⚙️", level: 80 },
    ],
  },
  {
    category: "Web Development",
    emoji: "🌐",
    items: [
      { name: "React.js", icon: "⚛️", level: 92 },
      { name: "Node.js", icon: "🟢", level: 88 },
      { name: "Express.js", icon: "🚂", level: 88 },
      { name: "HTML & CSS", icon: "🎨", level: 95 },
      { name: "FastAPI", icon: "⚡", level: 80 },
      { name: "REST APIs & JWT", icon: "🔒", level: 92 },
      { name: "WebSockets / Socket.IO", icon: "🔌", level: 82 },
    ],
  },
  {
    category: "Databases",
    emoji: "🗃️",
    items: [
      { name: "PostgreSQL (pgvector)", icon: "🐘", level: 86 },
      { name: "MongoDB (Mongoose)", icon: "🍃", level: 88 },
      { name: "MySQL (Schema Design)", icon: "🐬", level: 85 },
    ],
  },
  {
    category: "AI & Tools",
    emoji: "🤖",
    items: [
      { name: "RAG & Vector Search", icon: "🔍", level: 88 },
      { name: "LLM APIs (OpenAI, Gemini, Groq)", icon: "🧠", level: 88 },
      { name: "LangChain", icon: "🔗", level: 75 },
      { name: "Prompt Design", icon: "✍️", level: 85 },
      { name: "Git & GitHub", icon: "🐙", level: 92 },
      { name: "Docker", icon: "🐳", level: 75 },
      { name: "Linux", icon: "🐧", level: 78 },
      { name: "AWS (EC2, S3, Lambda)", icon: "☁️", level: 75 },
      { name: "Postman", icon: "🚀", level: 90 },
      { name: "Cursor & Claude Code", icon: "🤖", level: 88 },
    ],
  },
  {
    category: "Core CS",
    emoji: "📚",
    items: [
      { name: "Data Structures & Algorithms", icon: "🔢", level: 88 },
      { name: "Object-Oriented Programming", icon: "🧱", level: 85 },
      { name: "DBMS", icon: "📊", level: 82 },
      { name: "System Design", icon: "🏗️", level: 75 },
    ],
  },
];

// ============================================================
// EXPERIENCE (STRICTLY FROM LATEST RESUME — NOVEMBER 2026)
// ============================================================

export const experience = [
  {
    id: 1,
    company: "ModelSuite.ai",
    role: "MERN Full Stack Intern",
    type: "Internship",
    duration: "July 2026 – Sep 2026",
    location: "Remote",
    description:
      "Worked on the Talent Portal (MERN stack) and FrameX projects, solving issues and bugs across the frontend and backend.",
    achievements: [
      "Worked on the Talent Portal (MERN stack), solving issues and bugs across the frontend and backend",
      "Fixed bugs and merged pull requests on GitHub using Git, with code review, over one month",
      "Worked on FrameX: added content and Python-related work, including a prompt engine",
    ],
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Git", "Python"],
    logo: "🧠",
    color: "#8b5cf6",
  },
  {
    id: 2,
    company: "NTS Nihon Global",
    role: "Software Developer Intern",
    type: "Internship",
    duration: "Jun 2025 – Jul 2025",
    location: "Remote",
    description:
      "Built and integrated REST APIs with JWT authentication and input validation, optimized data flow and reporting in a React and Node.js codebase.",
    achievements: [
      "Built and integrated REST APIs with JWT authentication and input validation, debugging issues across the stack for reliable data exchange",
      "Optimized data flow and reporting in a React and Node.js codebase; worked in an Agile/Scrum team using Git",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "REST API", "Git"],
    logo: "🏢",
    color: "#6366f1",
  },
];

// ============================================================
// PROJECTS (FROM LATEST RESUME + EXISTING PORTFOLIO PROJECTS)
// ============================================================

export const projects = [
  {
    id: 0,
    title: "DocuMind AI — Document Intelligence & Agent Platform",
    description:
      "Multi-tenant RAG platform with dual workspaces: private Document Research & Audit (25 formats, hybrid HNSW + tsvector RRF search) and AI Agent Studio with embeddable widgets, REST API, and WhatsApp webhook.",
    longDescription:
      "Architected a multi-tenant, RAG-powered Document Intelligence & AI Agent platform with two independent user workspaces plus an Admin Monitor sharing a unified extraction, vector-indexing, and LLM orchestration engine. Document Workspace supports batch uploads (20 files, 100 MB/file, 25 formats including PDF with OCR fallback), hybrid semantic + full-text search (pgvector HNSW + GIN tsvector + Reciprocal Rank Fusion), Research Agent Mode, and Audit / Fact-Check Mode with page-level citations (100% Citation Correctness, 0.818 Recall@5/8, 0.758 MRR). AI Agent Workspace enables custom-branded assistants with isolated knowledge bases, Q&A/Profile/Document training, live Playground, and deployment via Public URL, iframe embed, floating widget.js, SHA-256 authenticated REST API, or WhatsApp webhook.",
    tech: [
      "React 19",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "PostgreSQL (pgvector)",
      "Groq LLM",
      "FastEmbed",
      "Docker",
      "Tailwind CSS",
      "Supabase / S3",
    ],
    github: "https://github.com/Shivprasadpravindongapure/document-ai",
    live: "https://doc-ai-shiv.vercel.app",
    featured: true,
    category: "AI & ML",
    image: "📄",
    color: "from-indigo-500/20 to-blue-500/20",
    highlights: [
      "Dual Workspaces + Admin Monitor",
      "Hybrid pgvector HNSW + tsvector RRF",
      "25 Formats & Page-Level Citations",
      "Multi-Channel Agent Deployment",
    ],
    deployments: [
      { label: "Frontend (Vercel)", url: "https://doc-ai-shiv.vercel.app" },
      { label: "Backend API (Render)", url: "https://documind-backend-otn5.onrender.com" },
      { label: "AI Service (HF Spaces)", url: "https://prasaddddon-documind-ai-service.hf.space" },
    ],
  },
  {
    id: 1,
    title: "AI Traffic Management System",
    description:
      "3-tier backend: FastAPI runs YOLOv8 detection across 4 live lanes, Express signal engine schedules green time, streamed to React dashboard via Socket.IO.",
    longDescription:
      "Built a 3-tier backend: a FastAPI service runs YOLOv8 detection across 4 live lanes, and an Express signal engine schedules green time from the detected counts, streamed to a React dashboard via Socket.IO. Implemented round-robin scheduling, a 10-frame sliding-window median for stable counts, anti-starvation after 60 seconds, and an emergency-vehicle priority queue, with REST endpoints for manual override and event history.",
    tech: ["Python", "FastAPI", "YOLOv8", "Node.js", "React.js", "Socket.IO"],
    github: "https://github.com/Shivprasadpravindongapure/AI-Based-Intelligent-Traffic-Managment-System",
    live: "",
    featured: true,
    category: "AI & ML",
    image: "🚦",
    color: "from-amber-500/20 to-orange-500/20",
    highlights: ["YOLOv8 Detection", "Round-Robin Scheduling", "Anti-Starvation Logic", "Emergency Priority Queue"],
  },
  {
    id: 2,
    title: "Crowdsourced Civic Issue Reporting System",
    description:
      "Role-based REST APIs for citizens, workers, and admins with JWT auth, GPS-based auto-assignment routing complaints to nearest worker within 5km.",
    longDescription:
      "Built role-based REST APIs for citizens, workers, and admins with JWT authentication and an issue lifecycle from submission to closure, requiring photo proof for each resolution, as a 4-member team. Implemented GPS-based auto-assignment that routes each complaint to the nearest worker within 5km, plus MongoDB analytics endpoints tracking resolution time and issue volume.",
    tech: ["Node.js", "MongoDB", "JWT", "Leaflet.js", "React.js", "Express.js"],
    github: "https://github.com/Shivprasadpravindongapure/smart-civic-reporting",
    live: "https://civic-app-seven.vercel.app",
    featured: true,
    category: "Full Stack",
    image: "🏙️",
    color: "from-emerald-500/20 to-teal-500/20",
    highlights: ["GPS Auto-Assignment", "Role-Based JWT Auth", "Photo Proof Resolution", "MongoDB Analytics"],
  },
  {
    id: 3,
    title: "LinkLoom: Real-Time Chat & Video App",
    description:
      "Full-stack Node.js/Express backend with JWT auth, friend-request workflow, and Stream API integration for real-time messaging and 1-on-1 video calls.",
    longDescription:
      "Built a full-stack Node.js and Express backend with JWT authentication, protected routes, and a friend-request workflow stored in MongoDB. Integrated the Stream API for real-time messaging and 1-on-1 video calls, provisioning chat tokens automatically on sign-in.",
    tech: ["Node.js", "Express.js", "MongoDB", "JWT", "Stream API", "React.js"],
    github: "https://github.com/Shivprasadpravindongapure/LinkLoom",
    live: "",
    featured: true,
    category: "Full Stack",
    image: "💬",
    color: "from-blue-500/20 to-cyan-500/20",
    highlights: ["Stream API Integration", "Real-Time Messaging", "1-on-1 Video Calls", "Friend Request Workflow"],
  },
  {
    id: 4,
    title: "AI App Compiler",
    description:
      "7-stage AI compilation pipeline converting natural language prompts into validated app code with an LLM repair engine.",
    longDescription:
      "Architected a 7-stage AI code generation pipeline with a React.js monitoring dashboard. Converts natural language prompts into validated web app configurations using a 10-rule validation engine, LLM self-repair loop, and SQLite metric logging.",
    tech: ["Python", "FastAPI", "React.js", "SQLite", "Gemini API", "OpenAI API"],
    github: "https://github.com/Shivprasadpravindongapure/AI-App-Compiler",
    live: "https://ai-app-compiler-liard.vercel.app",
    featured: false,
    category: "AI & ML",
    image: "🤖",
    color: "from-violet-500/20 to-purple-500/20",
    highlights: ["7-Stage Pipeline", "LLM Self-Repair Engine", "10-Rule Validation", "Live Vercel Preview"],
  },
  {
    id: 5,
    title: "Local Trade Street — Business CRM",
    description:
      "Full-stack mobile CRM application with Expo React Native, TypeScript, and Express/MongoDB backend across 8 core business modules.",
    longDescription:
      "Engineered a full-stack mobile CRM platform with Expo React Native + TypeScript frontend and Express/MongoDB backend. Includes 8 production-grade modules covering OTP authentication, business profiles, lead management, customer reviews, subscriptions, and real-time business analytics.",
    tech: ["React Native (Expo)", "TypeScript", "Express.js", "MongoDB", "Node.js"],
    github: "https://github.com/Shivprasadpravindongapure/LTS-Customer-app",
    live: "",
    featured: false,
    category: "Full Stack",
    image: "📱",
    color: "from-rose-500/20 to-pink-500/20",
    highlights: ["OTP Auth Module", "Lead Tracking", "Business Analytics", "8 Core Modules"],
  },
];

// ============================================================
// EDUCATION (FROM LATEST RESUME — NOVEMBER 2026)
// ============================================================

export const education = [
  {
    id: 1,
    school: "Government College of Engineering, Jalgaon",
    degree: "B.Tech in Computer Engineering (Direct Second Year)",
    duration: "Aug 2024 – Jun 2027",
    location: "Jalgaon, Maharashtra, India",
    description: "Current CGPA: 8.14 / 10.",
    achievements: [
      "CGPA: 8.14 / 10",
      "Specializing in Software Engineering, Full-Stack Architecture, and AI/ML Systems",
    ],
    logo: "🎓",
  },
  {
    id: 2,
    school: "ICRE, Gargoti",
    degree: "Diploma in Computer Engineering",
    duration: "Jun 2021 – May 2024",
    location: "Gargoti, Maharashtra, India",
    description: "Completed 3-year Diploma with First Class Distinction (80.81%).",
    achievements: [
      "Percentage: 80.81%",
      "Solid core foundation in Data Structures, Java, C/C++, and Web Technologies",
    ],
    logo: "📜",
  },
];

// ============================================================
// ACHIEVEMENTS & CERTIFICATIONS (FROM LATEST RESUME)
// ============================================================

export const achievements = [
  {
    id: 1,
    title: "1st Place — National 36-Hr Hackathon",
    description: "Awarded 1st Place at a National-Level 36-Hour Hackathon for developing an innovative AI / Computer Vision solution.",
    icon: "🥇",
    stat: "1st Place",
    color: "from-amber-500 to-yellow-500",
  },
  {
    id: 2,
    title: "2nd Prize — National Project Competition",
    description: "Secured 2nd Prize in a National-Level Project Competition.",
    icon: "🥈",
    stat: "2nd Prize",
    color: "from-slate-400 to-gray-500",
  },
  {
    id: 3,
    title: "200+ Solved on LeetCode",
    description: "Solved 200+ DSA problems on LeetCode focusing on Data Structures, Algorithms, and Problem Solving.",
    icon: "💡",
    stat: "200+",
    color: "from-orange-500 to-rose-500",
  },
  {
    id: 4,
    title: "NPTEL Elite + Gold (ML & DL)",
    description: "Certified NPTEL Elite+Gold in Machine Learning and Deep Learning by IIT/NPTEL.",
    icon: "🌟",
    stat: "Elite+Gold",
    color: "from-yellow-500 to-amber-600",
  },
];

export const certifications = [
  {
    id: 1,
    name: "NPTEL Elite + Gold: Machine Learning & Deep Learning",
    issuer: "IIT / NPTEL",
    date: "2025",
    link: "#",
    icon: "🏆",
  },
];



// ============================================================
// NAV LINKS
// ============================================================

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
