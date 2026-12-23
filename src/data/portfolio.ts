import type {
  CareerFocus,
  Certificate,
  EducationItem,
  ExperienceItem,
  NavItem,
  Project,
  SocialLink,
} from "@/types/portfolio";
import { gameProjects } from "@/data/game-projects";
import { existingUniversityCases } from "@/data/university";

export const siteConfig = {
  name: "Muntasir Hasan",
  url: "https://muntasir-portfolio-eight.vercel.app",
  location: "Melbourne, Victoria, Australia",
  shortLocation: "Melbourne, Australia",
  studioRole: "Founder, Greeneyed Studios",
  studioUrl: "https://greeneyedstudios.com/",
  studioSummary: "I design and build software, wearable experiences and games, from early prototypes to hands-on testing.",
  email: "muntasirprof@gmail.com",
  githubUrl: "https://github.com/themontyboi",
  linkedinUrl: "https://www.linkedin.com/in/muntasir-hasan-026511315",
  professionalDirection: [
    "Entry-level IT Support",
    "Service Desk",
    "Junior Cybersecurity",
    "SOC Analyst Level 1",
    "Technical Support",
    "Junior Security Operations",
  ],
};

export const navItems: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Apps", href: "/apps" },
  { label: "Games", href: "/games" },
  { label: "Case files", href: "/cybersecurity" },
  { label: "About", href: "#about" },
  { label: "Résumé", action: "resume" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "LinkedIn", href: siteConfig.linkedinUrl },
  { label: "GitHub", href: siteConfig.githubUrl },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];

export const careerFocus: CareerFocus[] = [
  {
    title: "Applied AI & Software Engineering",
    icon: "code",
    description:
      "Local AI applications, backend/frontend integration, APIs, software reliability and system development.",
  },
  {
    title: "Cybersecurity & Security Operations",
    icon: "shield",
    description:
      "Security analysis, network investigation, digital forensics, vulnerability assessment and defensive security.",
  },
  {
    title: "IT Systems & Technical Support",
    icon: "headphones",
    description:
      "Troubleshooting, technical communication, Windows/Linux fundamentals and systematic problem solving.",
  },
];

const stickyWallSource = "https://github.com/themontyboi/live-sticky-wall";

export const practice = [
  {
    title: "Web & offline apps",
    tools: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Firebase Firestore",
      "IndexedDB",
      "Service workers",
    ],
    examples: [
      {
        slug: "live-sticky-wall",
        name: "Live Sticky Wall",
        github: stickyWallSource,
        work: "Synced typed and hand-drawn notes from participants’ phones to a shared screen in real time.",
      },
      {
        slug: "fieldbook",
        name: "Fieldbook",
        work: "Built an offline inspection flow with signed PDF exports, corrective actions and reinspections.",
      },
    ],
  },
  {
    title: "Local AI & media",
    tools: [
      "Python",
      "FastAPI",
      "Ollama",
      "Embeddings",
      "Speech recognition",
      "FFmpeg",
      "SQLite",
    ],
    examples: [
      {
        slug: "desk-ai-tutor",
        name: "Desk AI Tutor",
        work: "Connected textbook retrieval to a local language model and added voice input, spoken answers and saved study sessions.",
      },
      {
        slug: "neoncut",
        name: "NEONCUT",
        work: "Built a local video pipeline for editing captions, reviewing clips and recovering interrupted renders.",
      },
    ],
  },
  {
    title: "Android & wearables",
    tools: [
      "Android Studio",
      "Java",
      "Wear OS",
      "Touch gestures",
      "Watch faces",
      "Offline storage",
    ],
    examples: [
      {
        slug: "on-the-wrist",
        name: "On the Wrist",
        work: "Designed for a round display and tested a portfolio and gesture-controlled companion on my Galaxy Watch5.",
      },
      {
        slug: "study-trail",
        name: "Study Trail",
        work: "Added offline study and progress recovery, then checked the Android build in an emulator.",
      },
    ],
  },
  {
    title: "Games & 3D",
    tools: [
      "Unity",
      "C#",
      "Photon Fusion",
      "Roblox Studio",
      "Luau",
      "Blender",
      "Three.js",
    ],
    examples: [
      {
        slug: "tidemark",
        name: "Tidemark",
        work: "Built a local co-op camera that switches between a shared view and split screen.",
      },
      {
        slug: "fuze-frenzy",
        name: "Fuze Frenzy",
        work: "Built a timed Roblox obstacle course where two players coordinate moving platforms and pass a ticking core.",
      },
      {
        slug: "fuze-designer",
        name: "Fuze Frenzy Level Designer",
        work: "Created a 3D editor to check obstacle timing and handoff windows before Roblox playtests.",
      },
      {
        slug: "survive-mamagaga",
        name: "Survive Mamagaga",
        work: "Isolated character abilities in test scenes and checked multiplayer behaviour on one machine.",
      },
      {
        slug: "abyss-bond",
        name: "Abyss Bond",
        work: "Tested third-person movement, camera tracking, combat and companion behaviour in a Unity arena.",
      },
    ],
  },
  {
    title: "Security & forensics",
    tools: [
      "Wireshark",
      "Autopsy",
      "FTK Imager",
      "Nmap",
      "Burp Suite",
      "OWASP ZAP",
      "Log correlation",
      "Evidence handling",
    ],
    examples: [
      {
        slug: "tracepoint",
        name: "Tracepoint",
        work: "Linked findings across log sources back to the original records so an analyst can review each step.",
      },
      {
        slug: "network-forensics",
        name: "Network forensics",
        work: "Correlated packet captures and logs in an academic investigation using synthetic evidence.",
      },
      {
        slug: "computer-forensics-investigation",
        name: "Computer forensics",
        work: "Contributed evidence acquisition and integrity checks to a group investigation of a supplied disk image.",
      },
      {
        slug: "ethical-hacking-security-lab",
        name: "Web application assessment",
        work: "Explained the methodology and presented the conclusions from a group security assessment in an isolated lab.",
      },
    ],
  },
  {
    title: "Infrastructure & testing",
    tools: [
      "Docker",
      "Kubernetes",
      "Helm",
      "Prometheus",
      "Grafana",
      "Azure networking",
      "JUnit",
      "Git",
    ],
    examples: [
      {
        slug: "streamfast-devsecops-monitoring-lab",
        name: "StreamFast",
        work: "Deployed three application replicas, configured health checks and autoscaling, and monitored the lab with Prometheus and Grafana.",
      },
      {
        slug: "codeqa",
        name: "CodeQA",
        work: "Implemented Java validation and wrote JUnit tests as part of a university software design project.",
      },
    ],
  },
];

export const skills = {
  "Languages & scripting": [
    "Python",
    "C#",
    "Java",
    "TypeScript",
    "JavaScript",
    "Luau",
    "SQL",
    "PowerShell",
  ],
  "Development tools": [
    "Android Studio",
    "Visual Studio Code",
    "Docker Desktop",
    "Git",
    "GitHub",
    "npm",
    "Gradle",
    "Vercel",
  ],
  "Web interfaces": [
    "HTML",
    "CSS",
    "React",
    "Next.js",
    "Vite",
    "Tailwind CSS",
    "React Router",
    "Framer Motion",
    "Service workers",
  ],
  "APIs & data": [
    "Node.js",
    "FastAPI",
    "Uvicorn",
    "REST",
    "Supabase",
    "PostgreSQL",
    "SQLite",
    "Firebase Firestore",
    "IndexedDB",
  ],
  "Mobile & wearables": [
    "Android SDK",
    "Wear OS",
    "Android Emulator",
    "Watch Face Format",
    "Touch gestures",
    "Offline storage",
    "APK signing",
  ],
  "Local AI & voice": [
    "Ollama",
    "Qwen3",
    "Embeddings",
    "Document retrieval",
    "faster-whisper",
    "Kokoro",
    "eSpeak NG",
    "NumPy",
    "pypdf",
  ],
  "Games & 3D": [
    "Unity 6",
    "URP",
    "New Input System",
    "Photon Fusion",
    "Roblox Studio",
    "Blender",
    "Three.js",
    "WebGL",
    "glTF",
  ],
  "Media & interaction": [
    "FFmpeg",
    "NVIDIA NVENC",
    "MediaPipe",
    "Canvas",
    "WebAssembly",
    "Pillow",
    "QR codes",
    "PDF-LIB",
  ],
  "Testing & design": [
    "JUnit 5",
    "pytest",
    "Playwright",
    "ESLint",
    "Ruff",
    "UML",
    "Responsive layouts",
    "Keyboard accessibility",
  ],
  "Systems & deployment": [
    "Linux",
    "Windows",
    "Docker",
    "Kubernetes",
    "kind",
    "Helm",
    "Prometheus",
    "Grafana",
    "YAML",
  ],
  "Cloud & security labs": [
    "Azure Virtual Network",
    "VPN Gateway",
    "Azure Blob Storage",
    "VirtualBox",
    "Kali Linux",
    "DVWA",
    "Nmap",
    "Burp Suite",
    "OWASP ZAP",
    "STRIDE",
  ],
  "Forensics & monitoring labs": [
    "Wireshark",
    "TShark",
    "Capinfos",
    "Zeek",
    "Suricata",
    "Wazuh",
    "Autopsy",
    "FTK Imager",
    "Evidence integrity",
    "Timeline analysis",
  ],
};

const legacyAcademicSlugs: Record<string, string> = {
  "web-assessment": "ethical-hacking-security-lab",
  "computer-forensics": "computer-forensics-investigation",
  streamfast: "streamfast-devsecops-monitoring-lab",
};

export const projects: Project[] = [
  {
    title: "Desk AI Tutor Lab Alpha",
    slug: "desk-ai-tutor",
    category: "Flagship · Local AI Engineering",
    description:
      "A local-first AI tutoring Alpha combining a Next.js interface, FastAPI backend, local language generation, speech recognition, speech synthesis, document retrieval and durable study sessions.",
    longDescription:
      "Desk AI Tutor Lab Alpha explores how local language models and deterministic application logic can work together in a reliable study environment. The system integrates Ollama/Qwen, faster-whisper, Kokoro, document preparation and bounded retrieval, while the application retains control over session ownership, conversation history, cancellation and source readiness. This is an experimental Windows PC-based Alpha, not a finished consumer product.",
    technologies: [
      "Next.js", "React", "TypeScript", "Python", "FastAPI", "Ollama", "Qwen3 4B",
      "faster-whisper", "Kokoro", "eSpeak NG", "Local embeddings", "Document retrieval",
    ],
    status: "Experimental Alpha — Working Local Prototype",
    detailsUrl: "/projects/desk-ai-tutor",
    image: null,
    imageFallback: "Desk AI Tutor screenshots",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    flagship: true,
    comingSoon: false,
    cardTechnologySummary: "Next.js · TypeScript · FastAPI · Ollama",
    features: [
      "Local-first AI tutor workflow",
      "Conversational study interaction",
      "Document-grounded study support",
      "Persistent study sessions",
      "Speech input and speech output",
      "Retrieval-based learning flow",
      "Ongoing engineering and architecture refinement",
    ],
    implementationHighlights: [
      "Next.js interface and FastAPI orchestration with locally running Ollama/Qwen models",
      "Local faster-whisper recognition and Kokoro speech synthesis",
      "Material preparation for PDF, PowerPoint, EPUB, DOCX, TXT and Markdown",
      "Deterministic session ownership and immutable conversation history",
      "Cancellation, barge-in and sequential audio playback",
      "Bounded retrieval with explicit source-readiness warnings",
    ],
    engineeringFocus:
      "My main focus in this project is the practical engineering around local AI systems: coordinating UI, backend logic, study state, retrieval, speech interaction and structured user flow in a way that feels useful and reliable. Application code owns session state, source readiness and cancellation; the model generates explanations.",
    developmentNote:
      "This project is currently in active experimental development. My ongoing work includes improving study flows, refining the tutoring logic, strengthening the user experience and continuing to evolve the system architecture.",
    limitationsNote:
      "A working Alpha for controlled personal testing. Local speech latency, recognition accuracy, physical-audio reliability and response consistency remain areas for improvement. It does not claim validated learner mastery or production readiness.",
  },
  {
    title: "NEONCUT",
    slug: "neoncut",
    category: "Local Video Editing and Render Tooling",
    description: "A local video workspace for turning long recordings into captioned clips, reviewing batches and preparing exports.",
    longDescription: "NEONCUT combines a browser editing workspace with a local FastAPI job queue and an FFmpeg rendering pipeline. It adapts the Clips Kitty engine for ordered batch processing, caption and boundary edits, render recovery, and versioned exports for manual review. One local QA run rendered and decode-checked all 19 parts of a 37-minute practice recording.",
    technologies: ["Python", "FastAPI", "FFmpeg", "SQLite", "JavaScript", "NVIDIA NVENC"],
    status: "Working local prototype / Active development",
    image: "/personal/neon.jpg",
    recording: { src: "/personal/neon.mp4", poster: "/personal/neon.jpg", caption: "Studio dashboard, captions and rendered vertical clips." },
    previewAlt: "NEONCUT Fast Batch workspace with source selection, clip ranges and rendering presets",
    imageFallback: "NEONCUT Fast Batch workspace",
    githubUrl: null,
    liveUrl: null,
    featured: true,
    comingSoon: false,
    developmentNote: "The render pipeline and interruption recovery were exercised locally. Captions and clip boundaries still go through human review before export for manual upload.",
    detailsGallery: [
      {
        src: "/projects/neoncut/fast-batch.jpg",
        title: "Batch setup",
        alt: "NEONCUT Fast Batch form showing part selection, presets and caption options",
        caption: "Choose which parts to render while retaining the complete source plan.",
      },
      {
        src: "/projects/neoncut/batch-review.png",
        title: "Render review",
        alt: "NEONCUT review panel showing 19 technical outputs with filters and separate export controls",
        caption: "Filter rendered parts, retry unfinished work and export reviewed clips separately from review copies.",
      },
      {
        src: "/projects/neoncut/caption-correction.png",
        title: "Caption correction",
        alt: "NEONCUT previews exact caption replacements before asking the editor to confirm them",
        caption: "Preview text replacements before applying the edit and sending the affected clip back for render and review.",
      },
    ],
  },
  {
    title: "Live Sticky Wall - Real-Time Audience Feedback",
    slug: "live-sticky-wall",
    category: "Real-Time Collaborative Web Application",
    description:
      "A real-time audience feedback web app where participants scan a QR code, submit typed or hand-drawn notes from their phones and see them appear live on a shared digital wall.",
    longDescription:
      "Live Sticky Wall is an interactive feedback application designed for classrooms, workshops, events and collaborative sessions. A facilitator displays a session wall containing a QR code. Participants scan the code from their phones, choose a feedback category and submit either typed or hand-drawn notes. Notes are synchronised through Firebase and displayed on the shared wall. An administration dashboard provides session statistics, filtering and note-management controls.",
    technologies: [
      "React", "Vite", "Firebase Firestore", "Tailwind CSS", "Framer Motion",
      "React Router", "QR code integration",
    ],
    status: "Working prototype / Active development",
    image: "/personal/wall.png",
    recording: { src: "/personal/wall.mp4", poster: "/personal/wall.png", caption: "Local demonstration of participant input and the shared wall." },
    imageFallback: "Audience feedback app preview",
    githubUrl: stickyWallSource,
    liveUrl: null,
    featured: true,
    comingSoon: false,
    cardTitleLabel: "Live Sticky Wall",
    cardCategoryLabel: "Real-Time Web Application",
    cardTechnologySummary: "React • Firebase • Tailwind CSS",
    cardStatusLabel: "Working Prototype",
    features: [
      "QR-based session access",
      "Typed and hand-drawn notes",
      "Firebase real-time updates",
      "Admin dashboard with filtering, statistics and note management",
      "Categorised feedback",
      "Mobile-first interaction",
      "Animated note presentation",
    ],
    detailsGallery: [
      {
        src: "/projects/live-sticky-wall/wall.jpg",
        title: "Shared Live Wall",
        alt: "Shared Live Wall showing categorised participant feedback and QR session access",
        caption:
          "Real-time wall displaying categorised participant feedback with QR-based session access.",
      },
      {
        src: "/projects/live-sticky-wall/drawing-good.jpg",
        title: "Mobile Drawing Interface",
        alt: "Mobile Drawing Interface for submitting hand-drawn feedback",
        caption: "Participants can submit hand-drawn feedback directly from a mobile device.",
      },
      {
        src: "/projects/live-sticky-wall/admin-dashboard.jpg",
        title: "Administration Dashboard",
        alt: "Administration Dashboard with session statistics and note management controls",
        caption:
          "Session overview with category statistics, filtering and note-management controls.",
      },
      {
        src: "/projects/live-sticky-wall/drawing-idea.jpg",
        title: "Feedback Categories",
        alt: "Feedback Categories screen for Good, Improve, Idea and Question notes",
        caption:
          "Participants choose between Good, Improve, Idea and Question before creating a note.",
      },
    ],
  },
  ...gameProjects,
  ...existingUniversityCases.map((entry): Project => ({
    title: entry.title,
    slug: legacyAcademicSlugs[entry.slug],
    category: entry.category,
    description: entry.description,
    longDescription: entry.description,
    technologies: entry.technologies,
    status: entry.status,
    image: entry.image,
    previewAlt: entry.gallery.find((figure) => figure.src === entry.image)?.alt,
    imageFallback: entry.title,
    githubUrl: null,
    liveUrl: null,
    featured: true,
    comingSoon: false,
    evidenceLabel: "View Evidence",
    evidenceImages: entry.gallery,
    contributionNote: entry.details[0],
    implementationHighlights: entry.details.slice(1),
    limitationsNote: entry.limitations,
  })),
];

export const education: EducationItem[] = [
  {
    label: "Current",
    institution: "Australasian Academy of Higher Education",
    location: "Melbourne, Victoria",
    status: "Bachelor of Cybersecurity - In progress",
    details:
      "Relevant study includes ethical hacking, computer forensics, network security, secure applications and DevSecOps, cloud systems security, cryptology, machine learning for cybersecurity, policy, law, secure database design, cybersecurity management, resilience and embedded systems security.",
  },
  {
    label: "Previous study",
    institution: "RMIT University",
    location: "Melbourne, Victoria",
    status: "Prior study toward Bachelor of Software Engineering",
    details:
      "Completed prior tertiary study in software engineering before transferring into the Bachelor of Cybersecurity.",
  },
];

export const coursework = [
  "Ethical Hacking",
  "Computer Forensics",
  "Network Security",
  "Secure Applications and DevSecOps",
  "Cloud Systems Security",
  "Cryptology",
  "Machine Learning for Cybersecurity",
  "Cybersecurity Policy and Law",
  "Secure Database Design",
  "Cybersecurity Management",
  "Cybersecurity Resilience",
  "Embedded Systems and IoT Security",
];

export const academicHighlights = [
  "Ethical Hacking - High Distinction",
  "Cybersecurity Policy and Law - High Distinction",
  "Cybersecurity Management - High Distinction",
  "Secure Database Design - Distinction",
  "Secure Applications and DevSecOps - Distinction",
  "Computer Forensics - Distinction",
];

export const certificates: Certificate[] = [
  {
    title: "Python Programming Course",
    provider: "Udemy",
    issueDate: null,
    credentialUrl: null,
    image: null,
    note: "Professional development course.",
  },
  {
    title: "Complete C# Unity Game Developer 3D",
    provider: "Udemy",
    issueDate: "October 2021",
    courseLength: "30.5 hours",
    instructors: ["Ben Tristem", "Rick Davidson", "GameDev.tv Team"],
    credentialUrl: null,
    image: "/certificates/complete-csharp-unity-game-developer-3d.jpg",
    note: "Professional development course certificate.",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Site Services Assistant",
    employer: "Serco",
    location: "Melbourne, Victoria",
    supportingLabel: "Cleaning and Facilities Support",
    themes: [
      "Maintained assigned facilities according to scheduled site standards.",
      "Followed workplace safety, security and site-access procedures.",
      "Worked independently and completed tasks within fixed daily timeframes.",
      "Reported site issues or maintenance concerns to relevant personnel.",
      "Demonstrated reliability, consistency and attention to detail.",
    ],
  },
  {
    role: "Computer Teacher — Vacation Program",
    employer: "Kalindi Hospital",
    location: "New Delhi, India",
    dates: "Six-month contract",
    themes: [
      "Assisted learners with basic computer operation and software use.",
      "Explained technical concepts in accessible language.",
      "Supported troubleshooting of common computer issues.",
      "Helped users build confidence with technology.",
    ],
  },
];
