export interface Project {
  id: string;
  num: string;
  title: string;
  category: 'mern' | 'laravel' | 'mobile' | 'enterprise' | 'design';
  categoryLabel: string;
  initials: string;
  gradient: string;
  badgeColor: string;
  problem: string;
  solution: string;
  tags: string[];
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  figmaUrl?: string;
  results: string[];
}

export interface Service {
  num: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const PERSONAL_INFO = {
  name: "Samiha Khan",
  shortName: "Samiha",
  role: "Full-Stack Developer & Digital Solutions Engineer",
  tagline: "I design and develop modern websites, web applications, mobile experiences, and custom business systems—from concept to deployment.",
  email: "samihakhan569@gmail.com",
  github: "https://github.com/Samiha-png",
  linkedin: "https://linkedin.com/in/samiha-khan-b606a12ba",
  location: "Karachi, Pakistan (PKT)",
  status: "Available for Projects & Opportunities",
};

export const EMAILJS_CONFIG = {
  serviceId: "service_dv927fr",
  templateId: "template_8xy2pbg",
  publicKey: "jG7HLD--Roq0pm_D4",
};

export const SERVICES: Service[] = [
  {
    num: "01",
    title: "Full-Stack Web Development",
    description: "End-to-end web applications and high-performance websites built with modern React, Node.js, Express, and MongoDB. Engineered for speed, responsive beauty, and long-term maintainability.",
    deliverables: ["Single-Page Applications", "Full MERN Implementations", "Responsive UI/UX", "Database Schemas & Auth"],
  },
  {
    num: "02",
    title: "Custom Business Applications",
    description: "Tailored web solutions addressing specific commercial challenges—from booking workflows and customer portals to dynamic inventory management and administrative control suites.",
    deliverables: ["Custom Admin Panels", "Booking & Reservation Systems", "Multi-Role Portals", "Workflow Automation"],
  },
  {
    num: "03",
    title: "ERP & Management Dashboards",
    description: "Enterprise management systems, operational dashboards, and database-intensive backends powered by Laravel, PHP, and .NET Core with structured SQL Server and MySQL architectures.",
    deliverables: ["Relational DB Optimization", "CRUD Management Engines", "Audit Logs & Security", "Executive Analytics"],
  },
  {
    num: "04",
    title: "Mobile App Development",
    description: "Cross-platform mobile applications for iOS and Android utilizing Flutter and Dart. Integrated with Firebase Firestore, real-time location services, and offline-capable cloud storage.",
    deliverables: ["Cross-Platform Flutter Apps", "Real-Time Cloud Sync", "Push Alerts & Geolocation", "Clean MVVM Architecture"],
  },
  {
    num: "05",
    title: "API Integration & Deployment",
    description: "Robust RESTful API design, third-party service connections, payment and email gateways, and turnkey deployment to cloud hosting with continuous performance optimization.",
    deliverables: ["Secure RESTful Endpoints", "JWT Authentication", "Postman Documentation", "CI/CD & Cloud Deployment"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "ai-study",
    num: "01",
    title: "AI Study Web Platform",
    category: "mern",
    categoryLabel: "Full-Stack MERN",
    initials: "AI",
    gradient: "from-cyan-600/25 via-blue-600/15 to-dark-950",
    badgeColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
    problem: "Students struggle with unstructured learning materials, scattered revision notes, and the absence of an integrated, intelligent revision aid.",
    solution: "Engineered a full-stack MERN application featuring protected dashboard routes, subject organization, AI-assisted study tools, and responsive interface.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT Auth", "Tailwind"],
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Modular MERN architecture with clean separation of concerns",
      "Secure JWT authentication and protected routing",
      "Subject management and intelligent study modules",
      "Optimized MongoDB data schemas for instant queries",
    ],
  },
  {
    id: "luxury-hotel",
    num: "02",
    title: "Luxury Stay Hotel Management",
    category: "mern",
    categoryLabel: "Enterprise MERN & 3D",
    initials: "LS",
    gradient: "from-amber-600/25 via-orange-600/15 to-dark-950",
    badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    problem: "Hospitality operators face operational friction when managing guest check-ins, staff housekeeping, invoice generation, and interactive room reservations.",
    solution: "Engineered a dual-portal enterprise platform featuring an interactive 3D guest booking experience alongside an administrative staff hub for rooms, guests, bookings, and audit logs.",
    tags: ["React", "Three.js", "Node.js", "MongoDB", "Tailwind", "Lucide"],
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Dual portal architecture (Staff Hub + Guest Booking)",
      "Interactive 3D booking experience",
      "End-to-end invoice and housekeeping dispatch tracking",
      "Role-based staff authentication and audit history",
    ],
  },
  {
    id: "she-shield",
    num: "03",
    title: "She Shield — Women Safety App",
    category: "mobile",
    categoryLabel: "Mobile App — Flutter",
    initials: "SS",
    gradient: "from-rose-600/30 via-pink-600/15 to-dark-950",
    badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30",
    problem: "Urban women need an immediate, dependable safety mechanism with instant distress signaling, real-time location streaming, and route safety risk assessment.",
    solution: "Built a cross-platform Flutter mobile application integrated with Firebase, featuring one-tap SOS alerts, live GPS guardian tracking, and AI safety scoring across urban zones.",
    tags: ["Flutter", "Dart", "Firebase", "Google Maps API", "Geolocation"],
    liveUrl: "https://youtu.be/Cj9j3pWLVvo?si=JPwNh45dJN5pN3Ww",
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "One-tap emergency SOS alert dispatch",
      "Real-time GPS location sharing with verified guardians",
      "AI safety score index and risk heatmap analysis",
      "Fully functional cross-platform Android & iOS deployment",
    ],
  },
  {
    id: "bookstore",
    num: "04",
    title: "Bookstore App & Admin Portal",
    category: "mobile",
    categoryLabel: "Mobile & Web App",
    initials: "BS",
    gradient: "from-emerald-600/25 via-teal-600/15 to-dark-950",
    badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    problem: "Book retailers need seamless mobile catalog discovery with offline favorites support combined with a real-time web admin panel to monitor orders, revenue, and inventory.",
    solution: "Crafted a Flutter mobile catalog backed by MongoDB Atlas and PHP/MySQL admin panel, featuring search filtering, cart management, and executive revenue dashboards.",
    tags: ["Flutter", "Dart", "MongoDB Atlas", "PHP", "MySQL", "MVVM"],
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Fluid cross-platform mobile browsing and offline wishlist",
      "Real-time revenue metrics and order fulfillment dashboard",
      "Comprehensive CRUD book catalog with category filters",
      "Clean MVVM architecture ensuring maintainability",
    ],
  },
  {
    id: "mad-cheese",
    num: "05",
    title: "Mad Cheese Restaurant POS & Admin",
    category: "laravel",
    categoryLabel: "Management System",
    initials: "MC",
    gradient: "from-yellow-600/25 via-amber-600/15 to-dark-950",
    badgeColor: "text-yellow-400 bg-yellow-500/10 border-yellow-500/30",
    problem: "Fast-paced dining establishments experience severe order backlogs, delayed kitchen notifications, and manual menu updating hurdles.",
    solution: "Developed an end-to-end restaurant management system with real-time order tracking, comprehensive admin dashboard for live menu items, and order status workflows.",
    tags: ["Laravel", "PHP", "JavaScript", "SQL Server", "Bootstrap"],
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Real-time CRUD operations for menu and deals",
      "Live order dispatch and customer status tracking",
      "Robust input validation and database consistency",
      "Multi-terminal administrative visibility",
    ],
  },
  {
    id: "himaglow",
    num: "06",
    title: "HimaGlow Pink Salt Web App",
    category: "laravel",
    categoryLabel: "E-Commerce & Inventory",
    initials: "HG",
    gradient: "from-pink-600/25 via-rose-600/15 to-dark-950",
    badgeColor: "text-pink-400 bg-pink-500/10 border-pink-500/30",
    problem: "Distributors managing multi-tier organic salt inventory require complex database relationships and an intuitive administrative interface.",
    solution: "Built a dynamic Laravel application leveraging Eloquent 1:Many and Many:Many relationships, authenticated user accounts, and administrative inventory controls.",
    tags: ["Laravel", "MySQL", "Eloquent ORM", "PHP", "Auth"],
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Complex 1:M and M:M relational database modeling",
      "Custom role-based authentication and route middleware",
      "Optimized query performance with Eloquent ORM",
      "Responsive storefront and admin panel",
    ],
  },
  {
    id: "labsquad",
    num: "07",
    title: "LabSquad Laboratory Network",
    category: "laravel",
    categoryLabel: "Network & Management",
    initials: "NET",
    gradient: "from-indigo-600/25 via-blue-600/15 to-dark-950",
    badgeColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/30",
    problem: "Disconnected communication between university students, faculty, and IT network technicians causing excessive hardware issue downtime.",
    solution: "Engineered an automated communication and diagnostic bridge with IP-based machine tracking, custom middleware route protection, and real-time status monitoring.",
    tags: ["Laravel", "MySQL", "Custom Middleware", "IP Tracking", "PHP"],
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Automated IP-based lab terminal tracking",
      "Granular route security via custom Laravel middleware",
      "Real-time technical issue dispatch and resolution flow",
      "Normalized MySQL database schema",
    ],
  },
  {
    id: "techflex",
    num: "08",
    title: "TechFlex Manufacturing ERP Suite",
    category: "enterprise",
    categoryLabel: "Enterprise Systems",
    initials: "ERP",
    gradient: "from-purple-600/25 via-violet-600/15 to-dark-950",
    badgeColor: "text-purple-400 bg-purple-500/10 border-purple-500/30",
    problem: "Manufacturing plants require synchronized inventory, raw material chemical tracking, accounting, and agent dashboards.",
    solution: "Architected enterprise resource planning solutions utilizing .NET Core and SQL Server, featuring multi-tiered reporting, inventory controls, and financial reconciliation.",
    tags: [".NET Core", "C#", "SQL Server", "REST API", "Stored Procedures"],
    liveUrl: "https://techflexerp.vercel.app/",
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Enterprise relational architecture with SQL Server",
      "High-throughput transaction and inventory logging",
      "Multi-level permissions and audit workflows",
      "Financial reports and stock reconciliation",
    ],
  },
  {
    id: "pathseeker",
    num: "09",
    title: "Pathseeker Career Guidance",
    category: "laravel",
    categoryLabel: "EdTech Platform",
    initials: "PS",
    gradient: "from-sky-600/25 via-blue-600/15 to-dark-950",
    badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30",
    problem: "Students and young professionals often struggle to identify clear career milestones and lack customized skill-building roadmaps.",
    solution: "Built a Laravel-powered guidance platform featuring dynamic assessment questionnaires, personalized milestone roadmaps, and curated industry resource catalogs.",
    tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "MVC"],
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Dynamic career quiz scoring engine",
      "Interactive milestone roadmaps per career track",
      "Curated resource library with bookmarking",
      "Clean responsive interface with Tailwind CSS",
    ],
  },
  {
    id: "iqbal-bridal",
    num: "10",
    title: "Iqbal Bridal Studio",
    category: "laravel",
    categoryLabel: "Client Website — Bridal",
    initials: "IB",
    gradient: "from-rose-600/25 via-pink-600/15 to-dark-950",
    badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/30",
    problem: "Bridal studios need an elegant, mobile-first web presence to showcase collections, build trust, and drive appointment bookings.",
    solution: "Built and deployed a refined bridal studio showcase site with a curated gallery, service highlights, and a direct contact / booking flow.",
    tags: ["React", "Tailwind CSS", "Responsive UI", "Vercel"],
    liveUrl: "https://iqbals-bridal-studio.vercel.app/",
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Live production deployment on Vercel",
      "Elegant gallery and collection showcase",
      "Mobile-first responsive design",
      "Clear booking / contact conversion path",
    ],
  },
  {
    id: "hath-nigari",
    num: "11",
    title: "Haath Nigari — Henna Artistry",
    category: "laravel",
    categoryLabel: "Client Website — Henna Artist",
    initials: "HN",
    gradient: "from-orange-600/25 via-amber-600/15 to-dark-950",
    badgeColor: "text-orange-400 bg-orange-500/10 border-orange-500/30",
    problem: "Independent henna artists need a professional portfolio to display intricate designs and convert social traffic into bookings.",
    solution: "Designed and deployed a visually rich portfolio site featuring a mehndi design gallery, artist bio, and easy inquiry CTA.",
    tags: ["React", "Tailwind CSS", "Responsive UI", "Vercel"],
    liveUrl: "https://haath-nigari.vercel.app/",
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Live production deployment on Vercel",
      "High-impact visual gallery layout",
      "Fast load times and mobile optimization",
      "Direct inquiry and booking path",
    ],
  },
  {
    id: "tariq-bridal",
    num: "12",
    title: "Tariq Bridal Boutique",
    category: "laravel",
    categoryLabel: "Client Website — Bridal Boutique",
    initials: "TB",
    gradient: "from-fuchsia-600/25 via-purple-600/15 to-dark-950",
    badgeColor: "text-fuchsia-400 bg-fuchsia-500/10 border-fuchsia-500/30",
    problem: "Bridal boutiques require a premium online storefront that mirrors the in-store luxury experience and captures new client leads.",
    solution: "Built and shipped a boutique bridal website with a polished collection grid, brand storytelling, and booking conversion elements.",
    tags: ["React", "Tailwind CSS", "Responsive UI", "Vercel"],
    liveUrl: "https://tariq-bridal.vercel.app/",
    repoUrl: "https://github.com/Samiha-png",
    results: [
      "Live production deployment on Vercel",
      "Premium boutique visual identity",
      "Optimized mobile and desktop layouts",
      "Streamlined customer inquiry funnel",
    ],
  },
  {
    id: "figma-prototype",
    num: "13",
    title: "Figma Interactive UI Prototype",
    category: "design",
    categoryLabel: "UI/UX Design — Prototype",
    initials: "FG",
    gradient: "from-violet-600/25 via-purple-600/15 to-dark-950",
    badgeColor: "text-violet-400 bg-violet-500/10 border-violet-500/30",
    problem: "Stakeholders need an interactive, clickable preview of the interface to validate user flows and visual direction before development.",
    solution: "Designed a fully interactive Figma prototype covering core screens, transitions, and starting-point flows for stakeholder review and handoff.",
    tags: ["Figma", "Prototyping", "UX Flow", "Design System"],
    figmaUrl: "https://www.figma.com/proto/MslrxSD0HklWsmsJFEkEMt/Untitled?node-id=2-3&starting-point-node-id=2%3A3&t=0qgqkO4rvZKZ5af6-1",
    results: [
      "Clickable end-to-end interactive flows",
      "Stakeholder-ready design preview",
      "Reusable component and style patterns",
      "Ready for dev handoff and iteration",
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    title: "Frontend Engineering",
    icon: "Layout",
    skills: ["React.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 / CSS3", "Framer Motion", "Bootstrap", "Responsive UI"],
  },
  {
    title: "Backend & Systems",
    icon: "Server",
    skills: ["Node.js", "Express.js", "Laravel (PHP)", ".NET Core (C#)", "RESTful APIs", "JWT Auth", "MVC Architecture", "Middleware"],
  },
  {
    title: "Databases & Cloud",
    icon: "Database",
    skills: ["MongoDB & Atlas", "MySQL", "SQL Server", "Firebase Firestore", "Firebase Auth", "Postman", "Git & GitHub", "Vercel"],
  },
  {
    title: "Mobile Development",
    icon: "Smartphone",
    skills: ["Flutter", "Dart", "MVVM Pattern", "Google Maps API", "Geolocation", "State Management", "Cross-Platform iOS/Android"],
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discover",
    description: "Deep dive into project requirements, business goals, target user expectations, and technical feasibility.",
  },
  {
    num: "02",
    title: "Plan",
    description: "Architect data models, endpoint specifications, system design, UI wireframes, and delivery milestones.",
  },
  {
    num: "03",
    title: "Develop",
    description: "Build clean, modular, tested frontend components, backend APIs, and database structures with modern best practices.",
  },
  {
    num: "04",
    title: "Deploy",
    description: "Production testing, performance tuning, secure deployment to cloud hosting, and continuous post-launch support.",
  },
];