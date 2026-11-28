export interface BuiltItem {
  number: string;
  title: string;
  detail: string;
}

export interface TechRole {
  name: string;
  role: string;
}

export type ProjectStatus = "recognition" | "personal" | "private";

export type ProjectKind = "flagship" | "showcase" | "private";

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface ProjectStorySection {
  title: string;
  body: string;
}

export interface CaseStudyContent {
  role: string;
  targetUsers: string;
  problemStatement: string;
  objective: string;
  features: string[];
  researchAndObservations: string;
  userFlows: string[];
  informationArchitecture: string[];
  wireframesNote: string;
  designDecisions: { title: string; detail: string }[];
  implementationDetails: { title: string; detail: string }[];
  challengesAndLearnings: string[];
  futureConcepts?: string[];
  releaseStatusNote: string;
}

export interface ProjectData {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  overview: string;
  technologies: string[];
  techStack: TechRole[];
  statusType: ProjectStatus;
  statusLabel: string;
  kind: ProjectKind;
  public: boolean;
  featured?: boolean;
  logo?: string;
  logoAlt?: string;
  logoShape?: "circle" | "rounded";
  image?: string;
  imageAlt?: string;
  screenshots?: ProjectScreenshot[];
  galleryTitle?: string;
  galleryIntro?: string;
  story?: ProjectStorySection[];
  url?: string;
  builtItems: BuiltItem[];
  caseStudy: CaseStudyContent;
  accentColor: string;
}

export const projects: ProjectData[] = [
  {
    id: "b-easy",
    slug: "/projects/b-easy",
    number: "01",
    title: "B-Easy",
    subtitle: "Voice & Text Business Operations for Shopkeepers",
    summary:
      "An iOS application focused on helping shopkeepers manage business operations through voice and text-based interactions — unreleased and in active development.",
    overview:
      "B-Easy is an iOS application designed to help small retail shopkeepers record sales, track inventory, scan bills and barcodes, and review business analytics using quick voice and text-based interactions. Built around offline-first reliability and low-friction daily workflows, the application has not been publicly released.",
    technologies: ["Swift", "SwiftUI", "Core ML", "iOS"],
    techStack: [
      { name: "Swift", role: "Primary Application Language" },
      { name: "SwiftUI", role: "Declarative iOS Interface" },
      { name: "Core ML", role: "On-device intelligence & offline-first workflows" },
      { name: "iOS", role: "Native Mobile Platform" },
    ],
    statusType: "private",
    statusLabel: "In Development · Unreleased",
    kind: "flagship",
    public: true,
    featured: true,
    accentColor: "#00E5FF",
    story: [
      {
        title: "Speed over complex forms",
        body: "Shopkeepers working at a busy counter cannot afford multi-step data entry. Voice-based sales recording and concise text entry reduce friction during peak hours.",
      },
      {
        title: "Proactive stock awareness",
        body: "Stock management and low-stock reminders keep essential inventory visible before items run out unexpectedly.",
      },
      {
        title: "Practical capture & reporting",
        body: "Bill scanning, barcode scanning, and structured business reports bring daily billing and inventory records into one place.",
      },
    ],
    builtItems: [
      {
        number: "01",
        title: "VOICE & TEXT SALES ENTRY",
        detail:
          "Designed workflows for voice-based sales recording alongside fast text-based entry for counter use.",
      },
      {
        number: "02",
        title: "INVENTORY & SCANNING",
        detail:
          "Structured stock management, low-stock reminders, bill scanning, and barcode scanning flows.",
      },
      {
        number: "03",
        title: "BUSINESS REPORTS & ANALYTICS",
        detail:
          "Organized daily sales summaries and inventory insights into readable mobile reports.",
      },
    ],
    caseStudy: {
      role: "iOS Developer & Product Designer (Apple & Infosys iOS Development Centre)",
      targetUsers: "Small retail shopkeepers and local store owners managing daily sales and stock.",
      problemStatement:
        "Small shopkeepers often rely on manual registers or fragmented tools that slow down billing during busy hours, making it difficult to track stock levels, capture supplier bills, and review business performance.",
      objective:
        "Design and build an intuitive, offline-first iOS application that lets shopkeepers log sales via voice or text, manage stock with timely reminders, scan bills and barcodes, and view clear business analytics.",
      features: [
        "Voice-based sales recording",
        "Text-based entry",
        "Stock management",
        "Low-stock reminders",
        "Bill scanning",
        "Barcode scanning",
        "Business reports and analytics",
      ],
      researchAndObservations:
        "Formal user research transcripts and quantitative usability metrics are not yet published in this portfolio (missing content item — not fabricated). Product direction is grounded in practical retail counter workflows explored during the Apple & Infosys iOS Development Centre program.",
      userFlows: [
        "Counter Sale Flow: Open quick entry -> Record sale via voice or text -> Confirm items & total -> Automatically update stock count.",
        "Inventory Replenishment Flow: Receive low-stock reminder -> Scan supplier bill or product barcode -> Update stock quantities.",
        "Daily Review Flow: Open Reports -> Inspect daily sales summary and low-stock items.",
      ],
      informationArchitecture: [
        "Quick Entry (Voice & Text Sales Recording)",
        "Inventory (Stock List, Barcode Scan, Low-Stock Alerts)",
        "Bills (Bill Scanning & Purchase Records)",
        "Analytics (Business Reports & Daily Summaries)",
      ],
      wireframesNote:
        "Early wireframes and interface screenshots for B-Easy are not publicly attached yet because the application is unreleased.",
      designDecisions: [
        {
          title: "Dual-mode input (Voice + Text)",
          detail:
            "Providing both voice-based recording and text-based entry ensures shopkeepers can log transactions hands-free during rush hours or quietly via text when needed.",
        },
        {
          title: "Offline-first reliability",
          detail:
            "Prioritizing local/on-device responsiveness with Swift and Core ML so core billing and inventory tasks do not stall on unreliable connectivity.",
        },
      ],
      implementationDetails: [
        {
          title: "Native iOS Architecture",
          detail:
            "Built with Swift, SwiftUI, and Core ML, structuring views and state cleanly around sales, inventory, and scanning workflows.",
        },
        {
          title: "Release Status",
          detail:
            "B-Easy is an in-progress, unreleased application. No public App Store release or external production metrics are claimed.",
        },
      ],
      challengesAndLearnings: [
        "Balancing speed of voice/text capture with clear confirmation steps so accidental billing errors are easy to catch.",
        "Designing scannable business reports on a compact mobile screen without overwhelming shopkeepers with dense tables.",
      ],
      releaseStatusNote: "Unreleased — in active development (not publicly released).",
    },
  },
  {
    id: "safeher",
    slug: "/projects/safeher",
    number: "02",
    title: "SafeHer",
    subtitle: "Context-Aware Interactive Safety Playground",
    summary:
      "A safety-focused interactive iOS playground project built for the Apple Swift Student Challenge 2026 — featuring a safety awareness quiz, daily challenges, breathing exercise, personal safety planning, and safety tips.",
    overview:
      "SafeHer is an interactive iOS Swift playground experience created for the Apple Swift Student Challenge (2026). It focuses on practical personal safety awareness, calm grounding during stressful moments, and structured safety preparation — combining an interactive quiz, daily challenges, a guided breathing exercise, personal safety planning, and curated safety tips.",
    technologies: ["Swift", "SwiftUI", "iOS"],
    techStack: [
      { name: "Swift", role: "Primary Language" },
      { name: "SwiftUI", role: "Declarative UI & Interactive Playground" },
      { name: "iOS", role: "Target Mobile Platform" },
    ],
    statusType: "recognition",
    statusLabel: "Apple Swift Student Challenge — 2026",
    kind: "showcase",
    public: true,
    featured: true,
    accentColor: "#FF4FD8",
    logo: "/assets/projects/safeher/safeher-logo.png",
    logoAlt: "SafeHer app logo",
    logoShape: "rounded",
    image: "/assets/projects/safeher/safeher-01.png",
    imageAlt: "SafeHer iOS app interface",
    screenshots: [
      { src: "/assets/projects/safeher/safeher-01.png", alt: "SafeHer safety dashboard screen" },
      { src: "/assets/projects/safeher/safeher-02.png", alt: "SafeHer Emergency SOS screen" },
      { src: "/assets/projects/safeher/safeher-03.png", alt: "SafeHer Emergency Information screen" },
      { src: "/assets/projects/safeher/safeher-04.png", alt: "SafeHer Nearby Help screen" },
      { src: "/assets/projects/safeher/safeher-05.png", alt: "SafeHer Active Journey screen" },
      { src: "/assets/projects/safeher/safeher-06.png", alt: "SafeHer Safety Tools screen" },
    ],
    galleryTitle: "Selected screens",
    galleryIntro:
      "Completed SafeHer screens from the portfolio archive, showing the interface hierarchy and safety tool concepts.",
    story: [
      {
        title: "Calm, readable hierarchy",
        body: "The interface organizes safety essentials, grounding exercises, and awareness material into a clear hierarchy intended to remain readable under stress.",
      },
      {
        title: "Interactive learning & preparation",
        body: "The playground combines a safety awareness quiz, daily challenges, and personal safety planning so users can practice preparedness proactively.",
      },
      {
        title: "Playground scope vs. future concepts",
        body: "Implemented playground features run locally in SwiftUI without external backend services; broader connected features remain clearly separated as future product concepts.",
      },
    ],
    builtItems: [
      {
        number: "01",
        title: "CHALLENGE SUBMISSION",
        detail:
          "Conceptualized and developed the interactive playground for the Apple Swift Student Challenge 2026.",
      },
      {
        number: "02",
        title: "IMPLEMENTED PLAYGROUND FEATURES",
        detail:
          "Built the safety awareness quiz, daily challenges, breathing exercise, personal safety planning, and safety tips in Swift and SwiftUI.",
      },
      {
        number: "03",
        title: "ACCESSIBLE SAFETY HIERARCHY",
        detail:
          "Designed calm, high-contrast SwiftUI views focused on clarity, accessibility, and low-friction navigation.",
      },
    ],
    caseStudy: {
      role: "Solo Developer & UI/UX Designer (Apple Swift Student Challenge 2026)",
      targetUsers: "Women and individuals seeking practical safety preparedness, awareness, and calm grounding tools.",
      problemStatement:
        "In stressful or unfamiliar situations, people often lack a calm, structured space to review safety preparedness, practice situational awareness, or access grounding techniques quickly.",
      objective:
        "Create an interactive, self-contained SwiftUI playground experience that builds safety awareness through quizzes, daily challenges, a guided breathing exercise, personal safety planning, and practical safety tips.",
      features: [
        "Safety awareness quiz (implemented in playground)",
        "Daily challenges (implemented in playground)",
        "Breathing exercise (implemented in playground)",
        "Personal safety planning (implemented in playground)",
        "Safety tips (implemented in playground)",
      ],
      researchAndObservations:
        "Formal field study data or user testing metrics are not documented in this portfolio (missing content item — not fabricated). Design choices focus on reducing cognitive load and keeping typography and actions clear.",
      userFlows: [
        "Awareness Flow: Launch Dashboard -> Take Safety Awareness Quiz -> Review practical Safety Tips.",
        "Daily Habit Flow: Open Daily Challenges -> Complete preparedness prompt -> Update Personal Safety Plan.",
        "Grounding Flow: Open Breathing Exercise -> Follow paced visual breathing cue.",
      ],
      informationArchitecture: [
        "Safety Dashboard (Overview & Quick Access)",
        "Interactive Awareness (Quiz & Daily Challenges)",
        "Preparedness (Personal Safety Planning & Safety Tips)",
        "Calm Support (Guided Breathing Exercise)",
        "Future Concept Screens (Emergency SOS, Nearby Help, Active Journey)",
      ],
      wireframesNote:
        "Separate low-fidelity wireframes are not archived; completed high-fidelity iOS screens are shown in the Selected Screens gallery above.",
      designDecisions: [
        {
          title: "Calm visual pacing",
          detail:
            "Used clear spacing, legible typography, and a composed color hierarchy so the app feels supportive rather than alarmist.",
        },
        {
          title: "Honest scope separation",
          detail:
            "Clearly distinguished self-contained Swift playground interactions from connected emergency concepts that would require external backend or location services.",
        },
      ],
      implementationDetails: [
        {
          title: "Self-contained SwiftUI Playground",
          detail:
            "Implemented locally using Swift and SwiftUI with no fabricated backend or external API claims.",
        },
        {
          title: "Future Product Concepts (Not Backend-Implemented)",
          detail:
            "Screens exploring live Emergency SOS dispatch, real-time Active Journey sharing, and live Nearby Help lookup represent UI/product concepts for a full connected app rather than live backend services in the playground.",
        },
      ],
      challengesAndLearnings: [
        "Designing an interactive experience within Swift Student Challenge playground constraints while keeping every interaction meaningful.",
        "Structuring multi-screen safety flows so both proactive learning and quick-access support feel cohesive.",
      ],
      futureConcepts: [
        "Live backend-connected Emergency SOS alerts and contact notification",
        "Real-time Active Journey location sharing",
        "Live external map/service integration for Nearby Help",
      ],
      releaseStatusNote:
        "Apple Swift Student Challenge 2026 interactive iOS playground project (local SwiftUI implementation).",
    },
  },
  {
    id: "lumacare",
    slug: "/projects/lumacare",
    number: "03",
    title: "LumaCare",
    subtitle:
      "A personal wellbeing product for calm check-ins, guided pauses, therapy sessions, and personal progress.",
    summary:
      "A personal wellbeing product built around calm check-ins, guided pauses, session preparation, and personal progress — designed, built and refined with Swift, SwiftUI, UIKit and MVVM.",
    overview:
      "LumaCare is a personal wellbeing product focused on creating a polished, accessible and user-friendly digital experience. The app organizes daily check-ins, guided pauses, therapy-session preparation and reflection, and personal preferences across Home, Explore, Sessions, and Profile. I worked across the product experience and interface, with a strong focus on UI/UX, visual hierarchy, responsive layouts, interaction design and overall usability.",
    technologies: ["Swift", "SwiftUI", "UIKit", "MVVM"],
    techStack: [
      { name: "Swift", role: "Primary Language" },
      { name: "SwiftUI", role: "Declarative UI Framework" },
      { name: "UIKit", role: "UI Framework" },
      { name: "MVVM", role: "Architecture Pattern" },
    ],
    statusType: "personal",
    statusLabel: "Personal project",
    kind: "showcase",
    public: false,
    featured: false,
    accentColor: "#10B981",
    logo: "/assets/projects/lumacare/lumacare-logo.png",
    logoAlt: "LumaCare app logo",
    logoShape: "circle",
    screenshots: [
      { src: "/assets/projects/lumacare/lumacare-01.png", alt: "LumaCare Home screen with daily check-in and session summary" },
      { src: "/assets/projects/lumacare/lumacare-02.png", alt: "LumaCare Explore screen with guided resets and therapist recommendations" },
      { src: "/assets/projects/lumacare/lumacare-03.png", alt: "LumaCare Sessions screen with appointment preparation and saved note" },
      { src: "/assets/projects/lumacare/lumacare-04.png", alt: "LumaCare Profile screen with progress, preferences, and support" },
      { src: "/assets/projects/lumacare/lumacare-05.png", alt: "LumaCare guided breathing exercise screen" },
    ],
    galleryTitle: "Selected screens",
    galleryIntro:
      "Completed LumaCare app screens included in the portfolio.",
    story: [
      {
        title: "Calm, guided structure",
        body: "Home, Explore, Sessions, and Profile share persistent navigation and a consistent section hierarchy, so each area feels like part of one product.",
      },
      {
        title: "Support without pressure",
        body: "Check-ins, short pauses, preparation notes, and preferences emphasize gentle pacing and user control throughout the experience.",
      },
      {
        title: "Readable daily use",
        body: "Large headings, grouped sections, and clear controls keep appointments, exercises, and settings easy to scan and use.",
      },
    ],
    builtItems: [
      {
        number: "01",
        title: "PRODUCT EXPERIENCE — UI/UX",
        detail:
          "Designed the product experience with strong focus on visual hierarchy, responsive layouts and overall usability.",
      },
      {
        number: "02",
        title: "INTERACTION & ACCESSIBILITY",
        detail:
          "Refined interaction design and accessibility so the product feels inclusive and effortless to use.",
      },
      {
        number: "03",
        title: "SWIFTUI + MVVM ENGINEERING",
        detail:
          "Built and refined the experience using Swift, SwiftUI, UIKit and MVVM across the interface.",
      },
    ],
    caseStudy: {
      role: "iOS Developer & UI/UX Designer (Personal Project)",
      targetUsers: "Individuals seeking a calm daily space for emotional check-ins, guided pauses, and therapy session preparation.",
      problemStatement:
        "Many wellbeing apps feel cluttered or demanding, making daily check-ins and session reflection feel like another chore.",
      objective:
        "Build a cohesive, gentle iOS experience organizing check-ins, guided breathing resets, session notes, and personal preferences.",
      features: [
        "Daily check-in and session summary",
        "Guided pauses and breathing exercise",
        "Therapy session preparation and saved notes",
        "Explore library and personal preferences",
      ],
      researchAndObservations:
        "Formal user study metrics are not documented in this portfolio (missing content item — not fabricated).",
      userFlows: [
        "Daily Check-in Flow: Home -> Log daily check-in -> Launch guided breathing pause.",
        "Session Prep Flow: Sessions -> Review upcoming appointment -> Add or review preparation notes.",
      ],
      informationArchitecture: [
        "Home (Daily Check-in & Summary)",
        "Explore (Guided Resets & Recommendations)",
        "Sessions (Appointment Prep & Saved Notes)",
        "Profile (Progress, Preferences & Support)",
      ],
      wireframesNote:
        "Completed high-fidelity iOS screens are presented in the Selected Screens gallery above.",
      designDecisions: [
        {
          title: "Persistent four-tab architecture",
          detail: "Separates daily reflection, exploration, session logistics, and personal settings cleanly.",
        },
      ],
      implementationDetails: [
        {
          title: "SwiftUI, UIKit & MVVM",
          detail: "Structured with MVVM separation of concerns across views and state.",
        },
      ],
      challengesAndLearnings: [
        "Maintaining consistent visual calm and spacing across diverse content types (check-ins, breathing timers, and notes).",
      ],
      releaseStatusNote: "Personal project — no public App Store link available.",
    },
  },
];
