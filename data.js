/* =====================================================================
   data.js: the content that changes most often lives here.
   To add a project: copy one object in PROJECTS, edit it, save. Done.
   cats: backend | fullstack | frontend | mobile | systems
   status: "Shipped" | "Live" | "In progress"
   ===================================================================== */

const PROJECTS = [
  {
    id: "audienceinsights",
    title: "AudienceInsights",
    tagline: "Creator analytics platform: microservices backend + mobile app",
    context: "CODEQUEST 2026 · Group 110",
    year: 2026,
    cats: ["backend", "mobile"],
    status: "Shipped",
    featured: true,
    role: "Built the authentication service",
    image: "assets/img/audienceinsights.webp",
    stack: ["Spring Boot", "PostgreSQL", "JWT", "Flyway", "Docker", "nginx", "React Native", "TypeScript"],
    highlights: [
      "Built the auth-service: registration, login and JWT issuance. Every other service delegates authentication to it.",
      "Three services (auth, analytics, notifications) sit behind a single nginx API gateway.",
      "Each service owns its own tables through versioned Flyway migrations on a shared Postgres.",
      "Secrets live in .env only, and the stack refuses to start if one is missing."
    ],
    repo: "https://github.com/Gabby-Css/AudienceInsights",
    live: ""
  },
  {
    id: "pulse",
    title: "Pulse: Fitness Tracker",
    tagline: "Log steps, water, sleep and workouts, then watch the weekly charts move",
    context: "Personal project",
    year: 2026,
    cats: ["fullstack", "backend"],
    status: "Shipped",
    featured: true,
    role: "Built it solo",
    icon: "pulse",
    gradient: "linear-gradient(135deg,#0ea5e9 0%,#1d4ed8 60%,#0b1430 100%)",
    stack: ["Node.js", "Express 5", "SQLite", "bcrypt", "Chart.js", "REST API"],
    highlights: [
      "Secure accounts: bcrypt-hashed passwords and httpOnly session cookies (secure in production).",
      "Today view with animated progress rings and one-tap quick-add buttons.",
      "7/14/30-day Chart.js dashboards with goal lines, streaks and averages.",
      "Clean, documented REST API, plus light/dark mode that works on phones."
    ],
    repo: "https://github.com/Gabby-Css/Fitness_tracker",
    live: ""
  },
  {
    id: "splitup",
    title: "SplitUp: Expense Splitter",
    tagline: "Add what everyone spent, and it works out exactly who owes whom",
    context: "Personal project",
    year: 2026,
    cats: ["fullstack", "backend"],
    status: "Shipped",
    featured: true,
    role: "Built it solo",
    icon: "split",
    gradient: "linear-gradient(135deg,#f59e0b 0%,#b45309 45%,#111827 100%)",
    stack: ["Node.js", "Express 5", "SQLite", "REST API", "Vanilla JS"],
    highlights: [
      "Auto-calculated balances reduced to a short list of 'A owes B' payments.",
      "Money stored in whole cents, with odd cents shared fairly (100.00 / 3 → 33.34, 33.33, 33.33).",
      "Nine currencies including GHS, NGN, KES and ZAR, with mark-as-paid settlements.",
      "No sign-up needed: a group lives behind a random, hard-to-guess share link."
    ],
    repo: "https://github.com/Gabby-Css/Expense_splitter",
    live: ""
  },
  {
    id: "booking",
    title: "Booking Scheduler",
    tagline: "Pick a day, pick a slot, confirm. The database makes double-booking impossible",
    context: "Personal project",
    year: 2026,
    cats: ["fullstack", "backend"],
    status: "Shipped",
    featured: true,
    role: "Built it solo",
    icon: "calendar",
    gradient: "linear-gradient(135deg,#22c55e 0%,#047857 50%,#0b1220 100%)",
    stack: ["Node.js", "Express 5", "SQLite", "iCalendar (.ics)", "REST API"],
    highlights: [
      "A unique constraint blocks double-booking: the API answers 409 if the slot was just taken.",
      "21-day view with free-slot badges; taken and past slots are greyed out.",
      "Booking codes, Add-to-calendar (.ics) export, and cancel or look up by code.",
      "Availability refreshes every 15 s and is time-zone aware (Africa/Accra)."
    ],
    repo: "https://github.com/Gabby-Css/Booking-app",
    live: ""
  },
  {
    id: "expense-api",
    title: "Expense Tracker API",
    tagline: "RESTful expense API with filtering, sorting, pagination and tests",
    context: "BeTechified Backend · Group 3A",
    year: 2026,
    cats: ["backend"],
    status: "Shipped",
    featured: true,
    role: "Team member, Group 3A",
    icon: "api",
    gradient: "linear-gradient(135deg,#6366f1 0%,#1e3a8a 55%,#0b1020 100%)",
    stack: ["Node.js", "Express", "Supertest", "node:test", "MVC"],
    highlights: [
      "Full CRUD on expenses (amount, date, category).",
      "Filter by category, date range, amount range and free-text search; sort and paginate.",
      "Category totals and summary statistics endpoints.",
      "Validation middleware, central 404/error handling and an automated test suite."
    ],
    repo: "https://github.com/Gabby-Css/Expense-Tracker-API---Group-3A",
    live: ""
  },
  {
    id: "recipehub",
    title: "RecipeHub",
    tagline: "Search meals, browse categories, follow the steps and save your favourites",
    context: "Frontend project",
    year: 2026,
    cats: ["frontend"],
    status: "Live",
    featured: true,
    role: "Built it solo",
    icon: "recipe",
    gradient: "linear-gradient(135deg,#ef4444 0%,#9f1239 50%,#120a12 100%)",
    stack: ["React 19", "Vite", "React Router", "Context API", "TheMealDB API"],
    highlights: [
      "Search by name with quick-search suggestions; browse and filter by category.",
      "Full ingredients, step-by-step instructions and cooking video links.",
      "Favourites shared through React Context and saved in localStorage.",
      "Proper loading, error and empty states, fully responsive."
    ],
    repo: "https://github.com/Gabby-Css/recipehub",
    live: "https://recipehub-kkzl52xvp-gabby-css.vercel.app/"
  },
  {
    id: "skillswap",
    title: "SkillSwap",
    tagline: "Peer-to-peer skill exchange for KNUST students: teach one skill, learn another",
    context: "Startup idea → app",
    year: 2026,
    cats: ["mobile", "backend"],
    status: "In progress",
    featured: false,
    role: "Founder & developer",
    image: "assets/img/skillswap.webp",
    stack: ["Flutter", "Riverpod", "go_router", "Firebase", "Cloud Functions (TS)", "Hive", "Paystack"],
    highlights: [
      "Core loop: list skills → server-side matching → request → chat → session → rate → points and badges.",
      "Firebase Auth, Firestore and Cloud Functions, with Hive for offline use.",
      "Free core; optional 'Plus' tier via MoMo or card through Paystack.",
      "Go-to-market plan: campus ambassadors, Swap Nights and short-form video."
    ],
    repo: "",
    live: ""
  },
  {
    id: "library",
    title: "Automated Library Management System",
    tagline: "Analysed, designed and built twice: Flask/SQLite and Spring Boot/PostgreSQL/React",
    context: "Systems Analysis & Design · Group 8",
    year: 2026,
    cats: ["backend", "fullstack"],
    status: "Shipped",
    featured: false,
    role: "Analysis, design and implementation",
    icon: "library",
    gradient: "linear-gradient(135deg,#a855f7 0%,#4c1d95 50%,#0c0a1a 100%)",
    stack: ["Spring Boot", "PostgreSQL", "React", "Flask", "SQLite", "JWT"],
    highlights: [
      "Full SAD workflow: use-case, DFD, ERD and architecture diagrams before any code.",
      "Built in two stacks to compare approaches: Flask + SQLite and Spring Boot + PostgreSQL + React.",
      "JWT-based authentication on the Spring Boot version.",
      "Documented in a 20-slide technical deck with all system diagrams."
    ],
    repo: "",
    live: ""
  },
  {
    id: "nolap-pay",
    title: "NOLAP Pay USSD Simulator",
    tagline: "A mobile-money *1145# USSD flow, simulated end to end in Python",
    context: "Code The Vacation with Mortoti · final project",
    year: 2025,
    cats: ["backend", "systems"],
    status: "Shipped",
    featured: false,
    role: "Solo",
    icon: "ussd",
    gradient: "linear-gradient(135deg,#1e40af 0%,#1e3a8a 45%,#020617 100%)",
    stack: ["Python", "CLI", "State machines"],
    highlights: [
      "Create accounts, log in and protect balance checks with a PIN.",
      "Transfers with dynamic fees, airtime, deposits and withdrawals.",
      "PIN change and a safe exit flow, mirroring real USSD menus.",
      "In-memory data model, kept deliberately simple for the bootcamp brief."
    ],
    repo: "https://github.com/Gabby-Css/Nolap_pay",
    live: ""
  },
  {
    id: "vending",
    title: "Snack Vending System (x86 Assembly)",
    tagline: "A complete vending machine written in NASM: inventory, admin panel and stats",
    context: "Assembly Language course",
    year: 2026,
    cats: ["systems"],
    status: "Shipped",
    featured: false,
    role: "Solo",
    icon: "chip",
    gradient: "linear-gradient(135deg,#64748b 0%,#334155 50%,#020617 100%)",
    stack: ["x86 Assembly", "NASM"],
    highlights: [
      "15 products with live inventory tracking.",
      "Admin panel for managing the machine.",
      "Session statistics tracked for every run.",
      "Built close to the metal: registers, memory and syscalls."
    ],
    repo: "",
    live: ""
  },
  {
    id: "fixora",
    title: "Fixora",
    tagline: "Campus facility issue reporting: report it, track it, get it fixed",
    context: "CSM 399 Web Dev Capstone · Group 46",
    year: 2026,
    cats: ["frontend"],
    status: "In progress",
    featured: false,
    role: "UI/UX designer",
    icon: "wrench",
    gradient: "linear-gradient(135deg,#1e40af 0%,#2563eb 40%,#0b1430 100%)",
    stack: ["Figma", "UI/UX", "Design system", "Web app"],
    highlights: [
      "Designing the admin and technician screens in Figma.",
      "Covers everything from a student's report to a technician's fix.",
      "One brand blue (#1E40AF) and shared components across every screen.",
      "Final presentation: January 2027."
    ],
    repo: "",
    live: ""
  }
];

/* Fallback list for the "Fresh from GitHub" strip if the GitHub API is rate-limited */
const GITHUB_FALLBACK = [
  { name: "Fitness_tracker", language: "JavaScript", description: "Pulse: log steps, water, sleep and workouts with weekly charts." },
  { name: "Expense_splitter", language: "JavaScript", description: "SplitUp: works out exactly who owes whom." },
  { name: "Booking-app", language: "JavaScript", description: "Booking scheduler where double-booking is impossible." },
  { name: "recipehub", language: "JavaScript", description: "Recipe finder: search, categories, favourites." },
  { name: "Expense-Tracker-API---Group-3A", language: "JavaScript", description: "RESTful expense API with filters, pagination and tests." },
  { name: "AudienceInsights", language: "TypeScript", description: "A cross-platform creator analytics dashboard." }
];
