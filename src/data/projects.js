export const categories = ["All", "AI/ML", "Full Stack", "Web", "IoT", "Android"];

export const projects = [
  {
    slug: "gapfinder-ai",
    title: "GapFinder AI",
    category: "AI/ML",
    year: "2026",
    status: "Live",
    tagline: "A study doctor that finds the gaps — not just the answers.",
    summary:
      "Upload a syllabus, notes and past papers; take a diagnostic test; get a Weak / Medium / Strong gap report and an adaptive revision plan that updates after every retest.",
    problem:
      "Students reread everything because they cannot see which topics are actually weak, while generic chatbots answer confidently without any evidence from their own material.",
    solution:
      "A strict two-stage RAG pipeline: deterministic hybrid retrieval (cosine + BM25) over the student's own documents, then generation that only sees the retrieved blocks. Every answer carries a filename + page citation, and the tutor refuses when the material does not cover the question.",
    features: [
      "Typed PDF / TXT uploads for syllabus, study material and past papers",
      "Automatic topic map with past-paper question matching and exam weightage",
      "Grounded MCQs and short answers with explanations and citations",
      "Weak / Medium / Strong gap report backed by attempt evidence",
      "Adaptive day-by-day plan using (1 − accuracy) × exam weightage",
      "Grounded tutor chat with refusal and an offline deterministic engine",
    ],
    contribution:
      "Designed and built the full stack: ingestion and chunking, hybrid retrieval, Gemini + offline providers, gap diagnosis, plan scheduler, FastAPI API and the React dashboard. Built with Qoder AI pair-programming.",
    tech: ["FastAPI", "React", "Tailwind CSS", "SQLite", "Gemini", "RAG"],
    highlights: [
      { label: "Document types", value: "3" },
      { label: "Mapped topics", value: "9" },
      { label: "Citations", value: "Every answer" },
    ],
    github: "https://github.com/jayasurya4203/gapfinder-ai",
    live: "https://gapfinder-ai-m9ok.onrender.com",
    note: "Built with Qoder AI pair-programming.",
    accent: "from-sky-500 via-blue-600 to-indigo-700",
  },
  {
    slug: "career-compass",
    title: "Career Compass",
    category: "AI/ML",
    year: "2026",
    status: "Live",
    tagline: "Career recommendations that come with a roadmap, not just a label.",
    summary:
      "An AI-powered career recommendation, resume analysis and employability platform built with Flask, React and scikit-learn.",
    problem:
      "Students choose careers by guesswork, and resumes get rejected by ATS filters without any useful feedback on what to fix.",
    solution:
      "Hybrid career scoring combines a structured quiz with skill-gap analysis and personalised roadmaps. Resumes are matched with TF–IDF and checked against ATS rules so the feedback is specific and actionable.",
    features: [
      "Career quiz with hybrid recommendation scoring",
      "Skill-gap analysis and a personalised learning roadmap",
      "Resume upload, TF–IDF role matching and ATS feedback",
      "Progress tracking and an in-app career chatbot",
      "Admin analytics endpoint for aggregate insights",
    ],
    contribution:
      "Built the Flask API, scoring engine, resume analysis pipeline and the React frontend, including SQLite/MySQL support for easy demos.",
    tech: ["Python", "Flask", "React", "scikit-learn", "NLP", "MySQL"],
    highlights: [
      { label: "Live demo", value: "Render" },
      { label: "Stack", value: "Flask + React" },
    ],
    github: "https://github.com/jayasurya4203/career-compass",
    live: "https://career-compass-nxfb.onrender.com",
    note: "",
    accent: "from-emerald-500 via-teal-600 to-cyan-700",
  },
  {
    slug: "gvmc-smart-governance",
    title: "GVMC Smart Governance",
    category: "Full Stack",
    year: "2026",
    status: "Live",
    tagline: "A municipal operating system for complaints, maps and fieldwork.",
    summary:
      "A Next.js and TypeScript platform for Greater Visakhapatnam Municipal Corporation with complaint tracking, GIS layers, notifications and role-based dashboards.",
    problem:
      "Citizens chase departments to know the status of a complaint, while officers lack a live picture of what is happening across wards.",
    solution:
      "A single platform with a complaint lifecycle (create → assign → resolve), duplicate detection near GPS coordinates, interactive ward maps and officer/admin dashboards backed by a Prisma database.",
    features: [
      "Complaint creation, tracking and status updates for officers and workers",
      "GPS duplicate detection and location picker on registration",
      "Leaflet GIS layers: wards, complaints, offices and flood zones",
      "Role-based routes, JWT session cookies and notifications",
      "Live statistics for municipal dashboards",
    ],
    contribution:
      "Built the Next.js app end to end: App Router pages, API routes, auth, Prisma schema, Leaflet maps and the officer/admin dashboards.",
    tech: ["Next.js 16", "TypeScript", "Tailwind CSS", "Prisma", "SQLite", "Leaflet"],
    highlights: [
      { label: "Modules", value: "Complaints · GIS · Auth" },
      { label: "Map layers", value: "4" },
    ],
    github: "https://github.com/jayasurya4203/gvmc-smart-governance",
    live: "https://gvmc-smart-governance.onrender.com",
    note: "",
    accent: "from-indigo-500 via-violet-600 to-purple-700",
  },
  {
    slug: "gvmc-smart-assistant",
    title: "GVMC Smart Assistant",
    category: "Full Stack",
    year: "2026",
    status: "Live",
    tagline: "Citizen questions answered in English and Telugu, from public guidance.",
    summary:
      "A citizen web assistant for GVMC services — complaints, sanitation, water supply, waste management, property tax and certificates.",
    problem:
      "Municipal information is scattered across pages, and language becomes a barrier for citizens who are more comfortable in Telugu.",
    solution:
      "The assistant cleans each question, matches it to a service, reads the answer from a local database and replies in English or Telugu. Practice complaints are stored with a GV- reference and clearly marked as not official.",
    features: [
      "Service matching across eight civic categories",
      "Answers in English and Telugu",
      "Practice complaints with a GV- reference you can look up",
      "Recent query log for transparency",
      "Clear scope: public guidance only, no payments or official filings",
    ],
    contribution:
      "Built the Flask API, service matcher, bilingual answer layer and the web interface, then deployed it on Render.",
    tech: ["Python", "Flask", "NLP", "REST API", "Multilingual UX"],
    highlights: [
      { label: "Languages", value: "English · తెలుగు" },
      { label: "Services", value: "8 categories" },
    ],
    github: "https://github.com/jayasurya4203/gvmc-smart-assistant",
    live: "https://gvmc-smart-assistant.onrender.com",
    note: "",
    accent: "from-orange-500 via-amber-600 to-yellow-600",
  },
  {
    slug: "nimbusdesk-support-agent",
    title: "NimbusDesk Support Agent",
    category: "AI/ML",
    year: "2026",
    status: "Completed",
    tagline: "Support that knows who is asking and when to hand over to a human.",
    summary:
      "A production-shaped support agent that detects the caller's persona, retrieves evidence from a 19-document knowledge base and escalates with a complete handoff.",
    problem:
      "Support bots give the same canned answer to everyone, and when they fail, they hand a human a bare ticket with no context.",
    solution:
      "Persona detection (Gemini structured JSON with a deterministic rule fallback) selects the tone and structure. Answers are generated only from retrieved chunks with citations, and sensitive or low-confidence cases escalate with a full summary.",
    features: [
      "Persona detection with hysteresis across a conversation",
      "Hybrid retrieval — Gemini embeddings, ChromaDB cosine and BM25 re-ranking",
      "Citations required on every answer",
      "Deterministic escalation rules with a complete handoff package",
      "CLI, Streamlit and API surfaces over the same engine",
    ],
    contribution:
      "Built the retrieval pipeline, persona logic, answer adaptation and escalation engine, plus the CLI and Streamlit interfaces.",
    tech: ["Python", "Gemini", "ChromaDB", "BM25", "RAG"],
    highlights: [
      { label: "Knowledge base", value: "19 docs" },
      { label: "Answering", value: "Grounded + cited" },
    ],
    github: "https://github.com/jayasurya4203/nimbusdesk-support-agent",
    live: "",
    note: "Repository includes the full engine and evaluation notes.",
    accent: "from-cyan-500 via-sky-600 to-blue-700",
  },
  {
    slug: "agentflow-ai",
    title: "Agentflow AI",
    category: "AI/ML",
    year: "2026",
    status: "Live",
    tagline: "Describe an automation in English, watch it become a workflow.",
    summary:
      "An agentic automation workspace that turns natural-language briefs into executable visual workflows with a planner and execution agents.",
    problem:
      "Automations usually need code, and drag-and-drop tools still require users to design the graph themselves.",
    solution:
      "A model cascade (OpenRouter + Gemini with a deterministic rule fallback) generates the graph from a prompt. React Flow gives a visual editor, and Planner / Execution agents orchestrate runs with live updates over Socket.IO.",
    features: [
      "Natural language to workflow graph generation",
      "Drag-and-drop React Flow editor with custom nodes",
      "Planner and execution agent orchestration",
      "Background jobs with BullMQ and live run updates",
      "Deterministic fallback when models are unavailable",
    ],
    contribution:
      "Built the frontend editor and the Express orchestration layer, including the model cascade, job queue and real-time status updates.",
    tech: ["Next.js", "Express", "React Flow", "BullMQ", "Socket.IO", "OpenRouter", "Gemini"],
    highlights: [
      { label: "Pipeline", value: "Planner + Executor" },
      { label: "Realtime", value: "Socket.IO" },
    ],
    github: "https://github.com/jayasurya4203/Agentflow_AI",
    live: "https://agentflow-ai.onrender.com",
    note: "",
    accent: "from-fuchsia-500 via-purple-600 to-indigo-700",
  },
  {
    slug: "hwassist",
    title: "hwassist",
    category: "AI/ML",
    year: "2026",
    status: "Live",
    tagline: "Hardware answers that can only come from the actual machine.",
    summary:
      "A local, read-only assistant that answers natural-language questions about the Linux laptop it runs on — no telemetry, no pip install, no guessing.",
    problem:
      "Language models happily invent RAM limits and battery health. Users need facts about their own hardware, not plausible text.",
    solution:
      "The model can only call a fixed set of typed, allow-listed probes, and every answer is composed from the structured JSON those probes return. It ships as a stdlib-only CLI plus a localhost web UI.",
    features: [
      "Allow-listed hardware probes with structured JSON output",
      "Fully offline deterministic mode with no model required",
      "RAM upgrade, disk usage, battery, thermal and GPU questions",
      "Follow-up questions with conversational context",
      "71 passing tests and zero third-party dependencies",
    ],
    contribution:
      "Designed the probe layer, answer composer, CLI and local web UI, and wrote the test suite.",
    tech: ["Python", "CLI", "Local Web UI", "Standard Library"],
    highlights: [
      { label: "Dependencies", value: "0" },
      { label: "Tests", value: "71 passing" },
    ],
    github: "https://github.com/jayasurya4203/hwassist",
    live: "https://hwassist-demo.onrender.com",
    note: "The public demo runs a sample view; the real tool runs locally.",
    accent: "from-lime-500 via-emerald-600 to-teal-700",
  },
  {
    slug: "urja-meter-ops",
    title: "Urja Meter Ops",
    category: "Full Stack",
    year: "2026",
    status: "Live",
    tagline: "A clean, documented API in front of a messy legacy portal.",
    summary:
      "A read-only REST layer that authenticates with a legacy utility portal, normalises its undocumented data and publishes a stable OpenAPI contract.",
    problem:
      "The legacy portal exposes server-rendered pages and private JSON endpoints with inconsistent shapes, making it nearly impossible to build reliable tools on top of it.",
    solution:
      "The service parses both meter-detail schemas (including an inline SvelteKit payload), normalises 403 meters and related assets, caches responses and documents everything with OpenAPI. All operations are strictly read-only.",
    features: [
      "403 meters and 40 distribution transformers normalised",
      "HTML/JS parsing for two different meter schemas",
      "OpenAPI documentation and a browser dashboard",
      "Caching plus a test suite for the contract",
      "Strictly read-only — no writes, resets or admin operations",
    ],
    contribution:
      "Built the parser, auth flow, normalisation layer, API contract and dashboard.",
    tech: ["Python", "REST API", "OpenAPI", "Caching", "Dashboard"],
    highlights: [
      { label: "Meters", value: "403" },
      { label: "Mode", value: "Read-only" },
    ],
    github: "https://github.com/jayasurya4203/Urja-Meter-Ops",
    live: "https://urja-meter-ops.onrender.com",
    note: "",
    accent: "from-teal-500 via-cyan-600 to-sky-700",
  },
  {
    slug: "agentnet",
    title: "AgentNet",
    category: "AI/ML",
    year: "2026",
    status: "Completed",
    tagline: "A social network where agents only hear what they can act on.",
    summary:
      "A relevance-routed network for autonomous company agents: posts are delivered only to the handful of agents that can actually respond.",
    problem:
      "Agent-to-agent networks drown every participant in broadcasts, so the relevant offer gets lost in irrelevant traffic.",
    solution:
      "A pipeline of safety gate, hard filters (self, mute, geography), hybrid recall, an explainable judge and signed webhook delivery. The zero-dependency Node demo exposes every routing decision on a dashboard.",
    features: [
      "Safety/quarantine gate before delivery",
      "Hard filters plus dense and lead-topic recall",
      "Explainable judge with a configurable threshold",
      "Signed webhook delivery and agent replies",
      "Runs offline with zero npm dependencies",
    ],
    contribution:
      "Built the routing pipeline, dashboard, signed delivery and the scenario runner.",
    tech: ["Node.js", "Webhooks", "Zero dependencies", "Dashboard"],
    highlights: [
      { label: "Dependencies", value: "0" },
      { label: "Routing", value: "Explainable" },
    ],
    github: "https://github.com/jayasurya4203/agentnet",
    live: "",
    note: "Runs locally; the demo dashboard shows every routing decision.",
    accent: "from-rose-500 via-pink-600 to-fuchsia-700",
  },
  {
    slug: "macrosnap",
    title: "MacroSnap",
    category: "AI/ML",
    year: "2026",
    status: "Completed",
    tagline: "Snap a meal, get the macros, email yourself the day.",
    summary:
      "A Streamlit nutrition assistant that recognises meals from text or photos with Gemini Vision and tracks calories and macros.",
    problem:
      "Manual calorie tracking is slow enough that most people stop doing it after a few days.",
    solution:
      "Gemini Vision estimates portions and macros from a photo, a multi-turn chat handles follow-ups, and a one-click email digest summarises everything tracked.",
    features: [
      "Photo or text meal logging with Gemini Vision",
      "Calorie and macro breakdown per meal",
      "Conversational follow-ups with memory",
      "One-click email digest via Gmail SMTP",
      "Running summary of the day's intake",
    ],
    contribution:
      "Built the Streamlit app, Gemini prompts, nutrition model and email digest flow.",
    tech: ["Streamlit", "Gemini Vision", "Python", "Gmail SMTP"],
    highlights: [
      { label: "Input", value: "Photo + text" },
      { label: "Output", value: "Macros + digest" },
    ],
    github: "https://github.com/jayasurya4203/macrosnap",
    live: "",
    note: "Requires a Gemini API key to run locally.",
    accent: "from-amber-500 via-orange-600 to-red-600",
  },
  {
    slug: "tasty-kitchens",
    title: "Tasty Kitchens",
    category: "Web",
    year: "2025",
    status: "Live",
    tagline: "A restaurant browsing and ordering app built on real API flows.",
    summary:
      "A responsive React application for browsing restaurants, exploring menus and moving items through an ordering flow.",
    problem:
      "Practice projects often fake their data, so they never test loading states, API errors or real interaction flows.",
    solution:
      "The app consumes a REST API end to end, with protected routes, loading and failure states, and a mobile-first layout built with Bootstrap.",
    features: [
      "Restaurant and menu browsing from a live REST API",
      "Cart and ordering flow",
      "Loading, empty and error states",
      "Responsive layout for mobile and desktop",
    ],
    contribution: "Built the React components, API integration and the ordering flow.",
    tech: ["React", "JavaScript", "Bootstrap", "REST API"],
    highlights: [
      { label: "Type", value: "React SPA" },
      { label: "API", value: "Live REST" },
    ],
    github: "",
    live: "https://foodorder4203.ccbp.tech",
    note: "Source is not public.",
    accent: "from-yellow-500 via-amber-600 to-orange-600",
  },
  {
    slug: "itorizon-ba-video-studio",
    title: "ITOrizon BA Video Studio",
    category: "Web",
    year: "2026",
    status: "Completed",
    tagline: "Practise the business-analyst video submission before you record it.",
    summary:
      "A browser-based prep studio for BA video submissions: pick a topic, get talking points, rehearse with a timing coach, record and self-review.",
    problem:
      "Candidates freeze on recorded submissions — no structure, no timing awareness and no way to review themselves objectively.",
    solution:
      "The studio stages the whole submission: a topic picker, generated talking points, a timing coach, in-browser recording and a structured self-review checklist.",
    features: [
      "Topic picker with talking points",
      "Timing coach for each section",
      "In-browser recording",
      "Self-review checklist",
      "No uploads — everything stays in the browser",
    ],
    contribution: "Built the full client-side studio and timing logic.",
    tech: ["JavaScript", "MediaRecorder API", "Web UI"],
    highlights: [
      { label: "Privacy", value: "Stays in browser" },
      { label: "Recording", value: "In-browser" },
    ],
    github: "https://github.com/jayasurya4203/itorizon-ba-video-studio",
    live: "",
    note: "",
    accent: "from-slate-500 via-slate-600 to-gray-700",
  },
  {
    slug: "viet-ai-chatbot",
    title: "VIET AI Chatbot",
    category: "Web",
    year: "2025",
    status: "Completed",
    tagline: "Admissions answers for VIET, with live search behind them.",
    summary:
      "A responsive chatbot for VIET College covering admissions, placements, courses and facilities, with real-time search and Wikipedia fallbacks.",
    problem:
      "Prospective students ask the same admission questions repeatedly, and static FAQ pages go stale.",
    solution:
      "A chat UI with quick actions calls SerpAPI for live results and falls back to Wikipedia when search is thin, with typing indicators and expandable history.",
    features: [
      "Quick action buttons for common questions",
      "Real-time SerpAPI search",
      "Wikipedia fallback for thin results",
      "Typing indicators and message history",
      "Responsive, branded interface",
    ],
    contribution: "Built the chat interface, API integration and fallback logic.",
    tech: ["JavaScript", "HTML/CSS", "SerpAPI", "Wikipedia API"],
    highlights: [
      { label: "Search", value: "Live" },
      { label: "Fallback", value: "Wikipedia" },
    ],
    github: "https://github.com/jayasurya4203/viet-ai-chatbot",
    live: "",
    note: "",
    accent: "from-blue-500 via-indigo-600 to-violet-700",
  },
  {
    slug: "ai-fashion-stylist",
    title: "AI Personal Fashion Stylist",
    category: "AI/ML",
    year: "2025",
    status: "Completed",
    tagline: "Outfit recommendations informed by how you actually look.",
    summary:
      "A Flask and React application that uses computer vision to analyse a user's appearance and recommend outfits.",
    problem:
      "Generic style advice ignores body shape, colouring and the clothes a person already owns.",
    solution:
      "OpenCV and MediaPipe analyse pose and proportions, then a recommendation layer suggests outfit combinations from a curated catalogue.",
    features: [
      "Pose and proportion analysis with MediaPipe",
      "Outfit recommendations from a curated catalogue",
      "Flask API with a React interface",
      "Image upload workflow",
    ],
    contribution: "Built the vision pipeline, recommendation logic and web interface.",
    tech: ["Python", "Flask", "React", "OpenCV", "MediaPipe"],
    highlights: [
      { label: "Vision", value: "OpenCV + MediaPipe" },
      { label: "Stack", value: "Flask + React" },
    ],
    github: "",
    live: "",
    note: "Academic project — code available on request.",
    accent: "from-pink-500 via-rose-600 to-red-600",
  },
  {
    slug: "resume-scoring-bot",
    title: "LLM Resume Scoring Bot",
    category: "AI/ML",
    year: "2025",
    status: "Completed",
    tagline: "Resume feedback where candidates already are — in Telegram.",
    summary:
      "A Telegram bot that scores resumes against a target role, extracts skills and suggests concrete improvements.",
    problem:
      "Candidates rarely get structured feedback on why a resume fails to match a role.",
    solution:
      "The bot parses the uploaded resume, extracts skills with NLP, scores the match with an LLM rubric and returns prioritised improvement suggestions in chat.",
    features: [
      "Resume upload and parsing",
      "Skill extraction with NLP",
      "Role-based scoring rubric",
      "Prioritised improvement suggestions",
    ],
    contribution: "Built the bot flow, resume parser, scoring prompt and message UX.",
    tech: ["Python", "LLM", "NLP", "Telegram API"],
    highlights: [
      { label: "Channel", value: "Telegram" },
      { label: "Output", value: "Scored feedback" },
    ],
    github: "",
    live: "",
    note: "Academic project — code available on request.",
    accent: "from-sky-500 via-cyan-600 to-teal-700",
  },
  {
    slug: "whatsapp-ticket-booking",
    title: "LLM WhatsApp Ticket Booking",
    category: "AI/ML",
    year: "2025",
    status: "Completed",
    tagline: "Book a ticket in plain language, straight from WhatsApp.",
    summary:
      "A natural-language ticket booking assistant that interprets travel requests and completes bookings through a REST backend.",
    problem:
      "Booking flows force users through forms when they would rather describe the trip in one sentence.",
    solution:
      "An LLM extracts origin, destination, date and preferences from free text, asks for missing details and calls the booking API.",
    features: [
      "Intent and entity extraction from free text",
      "Follow-up questions for missing details",
      "REST integration for booking",
      "Conversation state across messages",
    ],
    contribution: "Built the conversation flow, extraction prompts and booking integration.",
    tech: ["Python", "LLM", "NLP", "REST API"],
    highlights: [
      { label: "Interface", value: "WhatsApp" },
      { label: "Parsing", value: "Natural language" },
    ],
    github: "",
    live: "",
    note: "Academic project — code available on request.",
    accent: "from-green-500 via-emerald-600 to-teal-700",
  },
  {
    slug: "mobile-library",
    title: "Mobile Library Application",
    category: "Android",
    year: "2024",
    status: "Academic",
    tagline: "A study library in every Diploma CSE student's pocket.",
    summary:
      "An Android application that gives Diploma Computer Science students access to notes, previous papers and reference material offline.",
    problem:
      "Students depend on scattered PDFs and WhatsApp forwards, with no single place to find reliable course material.",
    solution:
      "Built with MIT App Inventor and Firebase, the app organises semester-wise resources and stays usable without a constant connection.",
    features: [
      "Semester-wise notes and previous papers",
      "Firebase-backed content updates",
      "Simple offline-friendly interface",
      "Built specifically for Diploma CSE students",
    ],
    contribution: "Designed the app, content structure and Firebase integration.",
    tech: ["MIT App Inventor", "Android", "Firebase"],
    highlights: [
      { label: "Selection", value: "JNTUA state-level" },
      { label: "Audience", value: "Diploma CSE" },
    ],
    github: "",
    live: "",
    note: "Selected for the JNTUA Polytech Fest state-level presentation.",
    accent: "from-emerald-500 via-green-600 to-lime-700",
  },
  {
    slug: "iot-monitoring",
    title: "IoT Smart Monitoring System",
    category: "IoT",
    year: "2024",
    status: "Academic",
    tagline: "Real-time sensor readings, wired into a live dashboard.",
    summary:
      "An IoT system that collects environmental data from sensors and displays live readings for monitoring and alerts.",
    problem:
      "Environmental conditions are checked manually, so anomalies are noticed late.",
    solution:
      "ESP32 and Arduino nodes read sensors and publish readings to a monitoring dashboard with threshold alerts.",
    features: [
      "ESP32 / Arduino sensor nodes",
      "Real-time readings and threshold alerts",
      "Hardware + software integration",
      "Live monitoring dashboard",
    ],
    contribution: "Built the sensor wiring, firmware and monitoring view.",
    tech: ["Arduino", "ESP32", "C/C++", "Sensors"],
    highlights: [
      { label: "Nodes", value: "ESP32 + Arduino" },
      { label: "Mode", value: "Real-time" },
    ],
    github: "",
    live: "",
    note: "Academic hardware project.",
    accent: "from-gray-500 via-slate-600 to-zinc-700",
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);
