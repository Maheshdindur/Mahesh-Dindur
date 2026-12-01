export const portfolioData = {
  personal: {
    name: "Mahesh Dindur",
    title: "CS · AI/ML Engineer",
    badgeStatus: "OPEN TO SOFTWARE · AI ROLES",
    location: "KARNATAKA, INDIA",
    shortBio: "I build intelligent, human-first systems — from agentic AI microservices to mobile apps and quality assurance.",
    fullBio: "I'm a recent Computer Science graduate from KLE Technological University, actively seeking opportunities in AI Engineering, Software Development, and QA. With hands-on experience at Scaler AI Labs auditing LLM training data for enterprise clients, building open-source AI microservices, and shipping Flutter apps, I build reliable software that scales.",
    email: "maheshdindur9740@gmail.com",
    github: "https://github.com/Maheshdindur",
    githubHandle: "@MaheshDindur",
    linkedin: "https://www.linkedin.com/in/mahesh-dindur-20725724a/",
    linkedinHandle: "mahesh-dindur-20725724a",
    versionTag: "V2026",
    photoUrl: "/profile_card.jpeg"
  },
  stats: [
    { value: "5+", label: "YEARS CODING" },
    { value: "11+", label: "PROJECTS SHIPPED" },
    { value: "250k+", label: "users", sublabel: "OSS MERGED" },
    { value: "10+", label: "TECH TOOLS", sublabel: "MASTERED" }
  ],
  aboutHighlights: [
    { label: "FOCUS", value: "AI Agents · Voice AI · QA" },
    { label: "LOCATION", value: "Karnataka, IN" },
    { label: "AVAILABILITY", value: "Full-time" },
    { label: "STACK", value: "Python · TypeScript · FastAPI" }
  ],
  marqueeTech: [
    "LiveKit WebRTC", "Voice AI", "Groq Whisper", "LLM Evals", "RAG", "LangGraph", "TypeScript", "Fastify",
    "WhatsApp Cloud API", "Gemini Vision", "Supabase", "QA Testing", "Scaler AI Labs", "Flutter", "FastAPI", "Python", "React", "Docker"
  ],
  skills: [
    {
      id: "01",
      total: "03",
      category: "Languages & Backend",
      skills: ["Python", "TypeScript", "Node.js", "Fastify", "FastAPI", "Flutter", "Dart", "SQL (PostgreSQL / SQLite)", "C++", "C", "JavaScript"]
    },
    {
      id: "02",
      total: "03",
      category: "AI / ML, Voice & QA",
      skills: ["LiveKit WebRTC", "Voice AI & Silero VAD", "LLM Evals", "RAG", "LangGraph", "Gemini Vision", "Groq AI & Whisper", "Cartesia Sonic-3", "QA Testing", "Dataset Quality Auditing", "TensorFlow", "PyTorch", "OpenCV"]
    },
    {
      id: "03",
      total: "03",
      category: "Product, Cloud & Ops",
      skills: ["0-to-1 Product Engineering", "WhatsApp Cloud API", "Supabase", "Docker", "Vercel Serverless", "Data QA Workflows", "Client & Ops Strategy", "Git & GitHub"]
    }
  ],
  experience: [
    {
      id: 0,
      role: "Building & Product Engineer",
      company: "Masterji — WhatsApp AI Tutor for Class 10 Boards",
      period: "Oct 2026 – Present",
      location: "KARNATAKA, IN",
      intro: "Building a 24/7 Socratic AI tutor on WhatsApp for Indian Class 10 (CBSE & Karnataka SSLC) students—designed to replace answer-dumping bots with step-by-step coaching and daily parent progress digests.",
      points: [
        "Led 0-to-1 product discovery and architecture: Identified why Class 10 students abandon traditional EdTech apps and misuse ChatGPT for homework, and shipped a zero-install WhatsApp-native tutor backed by a board-aligned curriculum engine.",
        "Designed an exam-focused pedagogical engine: Built a tri-modal tutoring flow (LEARN, PRACTICE, EVALUATE) with a 2-strike hint escape hatch and clarifying-doubt handling so students aren't penalized for asking follow-up questions mid-problem.",
        "Engineered cost & latency optimizations for scale: Replaced monolithic prompts with domain-specific micro-agents (Maths Sir, Science Teacher), capped response verbosity at 240 words, applied a 4-turn sliding history window, and batched multi-page notebook photos into a single Gemini Vision call.",
        "Drove live pilot testing & rapid iteration: Onboarded 4 pilot students and their parents to stress-test the product in real study sessions; uncovered a critical persona mismatch (\"talking like a 3rd grader\") within 5 minutes and rebuilt the tutor's tone into a concise, exam-sharp senior mentor.",
        "Built the parent accountability loop: Designed an automated 8:00 PM WhatsApp parent digest summarizing topics practiced, concepts struggled with, and independent solves without exposing private student chats."
      ],
      linkText: "Read Engineering Story",
      linkUrl: "https://dev.to/cosmostechy/how-i-over-engineered-an-ai-tutor-on-whatsapp-and-why-4-tenth-graders-humbled-me-10g7"
    },
    {
      id: 1,
      role: "QA Intern",
      company: "Scaler AI Labs",
      period: "March 2026 – June 2026",
      location: "BENGALURU, KARNATAKA (ONSITE)",
      points: [
        "Audited and validated high-stakes AI training datasets from vendors used for large-scale model development for tier-1 AI companies.",
        "Performed rigorous quality analysis on AI-generated outputs and model responses to ensure accuracy, consistency, and adherence to evaluation guidelines.",
        "Worked closely with Strategy & Ops teams to identify edge cases, report dataset inconsistencies, and streamline scalable annotation workflows.",
        "Engaged in client operations by participating in strategy discussions, conducting client calls, and coordinating key stakeholder meetings."
      ],
      linkText: null,
      linkUrl: null
    },
    {
      id: 2,
      role: "Open Source Contributor",
      company: "Ed Donner · Agentic AI Repository",
      period: "2025",
      location: "REMOTE",
      points: [
        "Engineered a production-ready AI chatbot microservice merged into a repo used by 250k+ students.",
        "Built FastAPI backend for personalized career discussions and recruiter contact extraction.",
        "Deployed zero-cost real-time notifications with ntfy on GCP Cloud Run (serverless)."
      ],
      linkText: "View PR #485",
      linkUrl: "https://github.com/ed-donner/agents/pull/485"
    },
    {
      id: 3,
      role: "Freelance Flutter Developer",
      company: "Client Project · Dairy Mitra (Cattle Management App)",
      period: "2024 - 2025",
      location: "KARNATAKA, IN",
      points: [
        "Architected & built a custom cross-platform Flutter mobile application for a private client to digitize cattle & dairy farm management.",
        "Implemented offline-first SQLite database for logging milk yields, animal health records, vaccination schedules, and breeding timelines.",
        "Designed clean mobile UI/UX customized for farm operators with real-time reporting dashboards and offline data synchronization."
      ],
      isPrivateNDA: true,
      linkText: "Client NDA / Private Mobile App",
      linkUrl: null
    }
  ],
  projects: [
    {
      id: "masterji",
      title: "Masterji — Autonomous Socratic AI Tutor on WhatsApp",
      featured: true,
      year: "2026",
      category: "Agentic AI & ML",
      shortDesc: "A multi-agent WhatsApp study companion that guides Class 10 students step-by-step instead of spoon-feeding answers.",
      fullDesc: "Standard LLMs act like answer vending machines—students paste homework and copy the output without learning. Masterji delivers Socratic coaching directly inside WhatsApp across text, regional voice notes (Hinglish/Kanglish), and handwritten notebook photos, grounded in CBSE and Karnataka SSLC board marking rubrics.",
      tags: ["TYPESCRIPT", "NODE.JS", "FASTIFY", "SUPABASE", "GROQ AI", "GEMINI VISION", "WHATSAPP API"],
      isPrivateRepo: true,
      githubUrl: null,
      liveUrl: "https://wa.me/917829857220",
      liveLabel: "Try on WhatsApp",
      articleUrl: "https://dev.to/cosmostechy/how-i-over-engineered-an-ai-tutor-on-whatsapp-and-why-4-tenth-graders-humbled-me-10g7",
      articleLabel: "Read Engineering Story",
      highlights: [
        "Concurrent Webhook Serialization: Built an in-process per-phone FIFO mutex queue in Fastify (queue.ts) to serialize rapid multi-message WhatsApp bursts, eliminating Supabase state overwrites and split-brain responses.",
        "Single-Source-of-Truth Supervisor Routing: Eliminated dual-classifier drift by centralizing topic switching, enrolled-subject isolation, and CLARIFYING_DOUBT vs. ANSWERING classification inside one supervisor router backed by L1 RAM + L2 PostgreSQL persistence.",
        "Multimodal Homework & Voice Pipeline: Added an image-debounce buffer that batches multi-page notebook photos into a single Gemini Vision rubric evaluation, plus Groq Whisper transcription for code-switched voice doubts.",
        "Token & Platform Constraints: Kept inference fast and lean using specialized micro-agents with a 4-turn sliding context window (history.slice(-4)), active-thread pinning to skip redundant routing turns, and prioritized 10-item WhatsApp interactive chapter pickers with text search fallbacks."
      ]
    },
    {
      id: "maya",
      title: "Maya — Real-Time Voice AI Clinic Receptionist",
      featured: true,
      year: "2026",
      category: "Agentic AI & ML",
      shortDesc: "Full-duplex WebRTC voice AI receptionist that checks doctor schedules, books/reschedules/cancels appointments in SQLite, and enforces clinical safety guardrails in real time.",
      fullDesc: "Full-duplex WebRTC voice AI receptionist engineered with LiveKit Agents, on-device Silero VAD, Groq Whisper, Groq LLM, and Cartesia Sonic-3 (en-IN voice), achieving 0.89s–1.81s turn latency with atomic SQLite scheduling and deterministic <3ms clinical safety guardrails.",
      tags: ["PYTHON", "LIVEKIT WEBRTC", "GROQ AI", "CARTESIA SONIC-3", "SILERO VAD", "SQLITE", "REACT", "VITE", "VERCEL", "DOCKER"],
      githubUrl: null,
      liveUrl: "https://maya-ai-voice-receptionist.vercel.app/",
      liveLabel: "Try Live Voice Demo",
      articleUrl: "https://dev.to/cosmostechy/how-i-built-maya-a-real-time-voice-ai-clinic-receptionist-45m",
      articleLabel: "Read Engineering Story",
      highlights: [
        "Full-Duplex Real-Time Voice Pipeline: Engineered a live WebRTC voice agent using LiveKit Agents, on-device Silero VAD (250ms speech threshold, 0.6 noise activation filter), Groq Whisper (whisper-large-v3-turbo), Groq LLM (openai/gpt-oss-120b), and Cartesia sonic-3 (en-IN voice), achieving 0.89s–1.81s end-to-end LLM/tool turn latency.",
        "Autonomous Scheduling & Business-Rule Engine: Built 5 async LLM function tools backed by SQLite, enforcing 14-day advance booking limits, 60-minute same-day cutoffs, 2-hour cancellation/rescheduling windows, 10-digit Indian phone validation, and atomic double-booking prevention.",
        "Multi-Layer Runtime Guardrails (<3ms Interception): Implemented deterministic pre-LLM triage for medical emergencies (112 escalation) and prompt-injection defense in 1.8ms–2.7ms (0 LLM tokens), a two-phase caller-confirmation gate blocking unconfirmed DB writes, and streaming TTS sanitization for 100% (10/10) markdown-free spoken output.",
        "Automated Evaluation & Test Harness (100% Pass Rate): Built a 10-scenario live multi-turn LLM + SQLite eval harness (10/10 pass rate, 10/10 spoken cleanliness) alongside 26 deterministic unit tests (26/26 passing in 0.90s) covering scheduling edge cases and safety policies.",
        "Production Cloud Deployment & Token Efficiency: Compressed prompt context by 73% to operate smoothly within Groq's 8,000 TPM tier, and deployed a React + Vite frontend with serverless JWT token signing on Vercel paired with a containerized worker on LiveKit Cloud (ap-south)."
      ]
    },
    {
      id: "dairy-mitra",
      title: "Dairy Mitra — Cattle Management Mobile App",
      featured: true,
      year: "2026",
      category: "Full Stack & Web",
      shortDesc: "Custom Flutter mobile app built for a private client to digitize animal husbandry, milk yield analytics, vaccination alerts, and breeding logs.",
      fullDesc: "Dairy Mitra is a dedicated Flutter cross-platform mobile application engineered for a private client. It allows dairy farm managers to log individual cattle health records, track daily milk yield trends, optimize feed schedules, and manage breeding calendars in an offline-first SQLite architecture.",
      tags: ["FLUTTER", "DART", "SQLITE", "MOBILE APP", "CLIENT NDA"],
      isPrivateNDA: true,
      githubUrl: null,
      liveUrl: null,
      highlights: ["Cross-platform Flutter mobile app", "Milk yield analytics & health tracking", "Offline-first SQLite architecture"]
    },
    {
      id: "careerwise",
      title: "CareerWise · Gemini Notify Module",
      featured: true,
      year: "2026",
      category: "Agentic AI & ML",
      shortDesc: "Production AI chatbot microservice merged into Ed Donner's Agentic AI repo (250k+ users). Personalized career conversations, recruiter extraction and serverless notifications.",
      fullDesc: "CareerWise is an intelligent agent microservice designed for seamless career guidance and automated recruiter notification pipelines. Integrated with Gemini API and deployed on GCP Cloud Run serverless infrastructure.",
      tags: ["PYTHON", "GEMINI", "FASTAPI", "GCP", "NTFY"],
      githubUrl: "https://github.com/ed-donner/agents/pull/485",
      liveUrl: "https://github.com/ed-donner/agents/pull/485",
      highlights: ["Merged into 250k+ student codebase (PR #485)", "Zero-cost serverless setup", "Real-time ntfy notification hooks"]
    },
    {
      id: "argus",
      title: "Argus — Serverless Code Guardian",
      featured: false,
      year: "2026",
      category: "Agentic AI & ML",
      shortDesc: "AI security bot inside GitHub Actions. Audits PRs for secrets and logic bugs and autonomously blocks risky merges. Zero-maintenance ephemeral runners.",
      fullDesc: "Argus functions as an automated AI reviewer embedded directly in CI/CD workflows via GitHub Actions. Powered by Gemini 2.5 Flash, it analyzes code diffs for secret leakage and logical bugs.",
      tags: ["GITHUB ACTIONS", "GEMINI 2.5", "PYTHON"],
      githubUrl: "https://github.com/Maheshdindur/Argus-The-Serverless-Code-Guardian",
      liveUrl: "https://github.com/Maheshdindur/Argus-The-Serverless-Code-Guardian",
      highlights: ["Automated PR blocking", "Zero maintenance overhead", "Sub-5-second execution speed"]
    },
    {
      id: "story-generator",
      title: "Automated Story Generator · Fine-tuned LLM",
      featured: false,
      year: "2025",
      category: "Agentic AI & ML",
      shortDesc: "Multimodal storytelling platform — fine-tuned Gemma 3B on TinyStories, 10-page illustrated stories with FastAPI + Gemini image synthesis.",
      fullDesc: "An end-to-end AI story authoring ecosystem. Gemma 3B was fine-tuned with 4-bit QLoRA on the TinyStories dataset to generate rich children's stories.",
      tags: ["PYTHON", "GEMMA 3B", "FASTAPI", "FLUTTER"],
      githubUrl: "https://github.com/Maheshdindur/AI-Story-Generator-Fine-Tuned-Small-Language-Model",
      liveUrl: "https://github.com/Maheshdindur/AI-Story-Generator-Fine-Tuned-Small-Language-Model",
      highlights: ["4-bit PEFT quantization", "Multimodal text-to-image pipeline", "Cross-platform Flutter frontend"]
    },
    {
      id: "face-auth",
      title: "Face Auth with Liveness Detection",
      featured: false,
      year: "2025",
      category: "Computer Vision",
      shortDesc: "Anti-spoof facial auth combining 128-D FaceNet embeddings with a lightweight CNN liveness detection model for secure authentication.",
      fullDesc: "A high-security biometric login system designed to prevent photo and video replay attacks.",
      tags: ["PYTHON", "FACENET", "OPENCV", "CNN"],
      githubUrl: "https://github.com/Maheshdindur/Face-Authentication-using-Face-Liveness-Detection",
      liveUrl: "https://github.com/Maheshdindur/Face-Authentication-using-Face-Liveness-Detection",
      highlights: ["128-D face embedding vector space", "Anti-spoofing CNN liveness check", "Real-time 30 FPS processing"]
    },
    {
      id: "anpr",
      title: "Vehicle Number Plate Detection",
      featured: false,
      year: "2023",
      category: "Computer Vision",
      shortDesc: "End-to-end CNN + OCR pipeline for automatic license plate recognition — toll, parking and traffic use-cases.",
      fullDesc: "Automated license plate recognition system tailored for Indian traffic environments.",
      tags: ["PYTHON", "OPENCV", "CNN", "TESSERACT OCR"],
      githubUrl: "https://github.com/Maheshdindur/Vehicle-Number-Plate-Detection",
      liveUrl: "https://github.com/Maheshdindur/Vehicle-Number-Plate-Detection",
      highlights: ["Custom CNN plate localization", "Tesseract OCR post-processing", "Robust under varying lighting"]
    },
    {
      id: "firearm",
      title: "Firearm Case Classification",
      featured: false,
      year: "2023",
      category: "Computer Vision",
      shortDesc: "Forensic image classifier for bullet cartridge cases — region-based feature extraction + SVM classifier with evaluation dashboards.",
      fullDesc: "Forensic analysis software assisting ballistics investigations by categorizing firing pin impressions.",
      tags: ["OPENCV", "SVM", "SCIKIT-LEARN"],
      githubUrl: null,
      liveUrl: null,
      highlights: ["High-precision feature extraction", "Support Vector Classifier", "Forensic accuracy metrics"]
    },
    {
      id: "invigilator",
      title: "Invigilator Allocation System",
      featured: false,
      year: "2023",
      category: "Full Stack & Web",
      shortDesc: "Full-stack MERN app that auto-schedules exam invigilators based on faculty availability and subject expertise.",
      fullDesc: "An automated scheduling portal for academic departments that eliminates manual invigilation conflicts.",
      tags: ["MONGODB", "EXPRESS", "REACT", "NODE", "JWT"],
      githubUrl: null,
      liveUrl: null,
      highlights: ["Constraint satisfaction engine", "JWT multi-role auth", "Automated roster export"]
    },
    {
      id: "menstrual-tracker",
      title: "Menstrual Cycle Tracking System",
      featured: false,
      year: "2023",
      category: "Full Stack & Web",
      shortDesc: "Privacy-first web app for cycle & symptom logging with rule-based predictions for cycles and fertile windows.",
      fullDesc: "A private, zero-tracking web application allowing users to log health metrics locally on device. Calculates predictive cycle calendars and ovulation windows using standard clinical algorithms.",
      tags: ["HTML", "CSS", "JAVASCRIPT", "LOCALSTORAGE"],
      githubUrl: null,
      liveUrl: null,
      highlights: ["100% client-side privacy", "Fertility window calculations", "Offline-first LocalStorage"]
    }
  ],
  education: [
    {
      id: 1,
      institution: "KLE Technological University",
      location: "Belagavi",
      period: "2021 - 2025",
      degree: "B.E. Computer Science Engineering",
      score: "7.95 CGPA",
      details: "Focused on AI/ML, Data Structures, Computer Architecture, Object Oriented Programming, and Database Systems."
    },
    {
      id: 2,
      institution: "Vagdevi PU Science College",
      location: "Bagalkot",
      period: "2019 - 2021",
      degree: "PUC II Science",
      score: "100%",
      details: "Completed Pre-University course in Physics, Chemistry, Mathematics, and Computer Science with a perfect 100% score."
    },
    {
      id: 3,
      institution: "New Little Flower High School",
      location: "Ron",
      period: "2019",
      degree: "Class X",
      score: "96.8%",
      details: "Secondary education completed with 96.8% distinction."
    }
  ],
  certifications: [
    {
      id: 1,
      title: "Agentic AI & Microservices Development",
      issuer: "Ed Donner Repository",
      year: "2024",
      skills: ["FastAPI", "GCP Cloud Run", "ntfy", "Gemini AI"],
      imageUrl: "/certificates/Agentic Ai 1.png"
    },
    {
      id: 2,
      title: "AI Agents & Model Context Protocol (MCP)",
      issuer: "Agentic AI Labs",
      year: "2024",
      skills: ["MCP", "Agentic Workflows", "LangChain", "Python"],
      imageUrl: "/certificates/ai-agent-mcp.png"
    },
    {
      id: 3,
      title: "Cisco Networking & Cybersecurity Essentials",
      issuer: "Cisco Networking Academy",
      year: "2023",
      skills: ["Networking", "Cybersecurity", "Network Architecture"],
      imageUrl: "/certificates/cisco-certificate.png"
    },
    {
      id: 4,
      title: "Cyber Security Fundamentals",
      issuer: "Professional Certification",
      year: "2023",
      skills: ["Information Security", "Threat Auditing", "Encryption"],
      imageUrl: "/certificates/cyber_security_certificate.png"
    },
    {
      id: 5,
      title: "Kubernetes & Cloud Infrastructure",
      issuer: "Cloud Native Computing",
      year: "2023",
      skills: ["Kubernetes", "Docker", "Containers", "DevOps"],
      imageUrl: "/certificates/kubernetes.png"
    },
    {
      id: 6,
      title: "Python Programming & Data Structures",
      issuer: "HackerRank / Python Institute",
      year: "2023",
      skills: ["Python", "OOP", "Data Structures", "Algorithms"],
      imageUrl: "/certificates/python-basics.png"
    }
  ],
  offHours: [
    { label: "Cinema", icon: "🎬" },
    { label: "Sports", icon: "⚽" },
    { label: "Travelling", icon: "✈" },
    { label: "Coding", icon: "</>" }
  ]
};
