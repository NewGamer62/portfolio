import type { GymStationId } from '@/acid-fit/types/gym'
import type { ProfileInfo, ProjectItem, TimelineEntry } from '@/types/portfolio'

export const profileEn: Partial<ProfileInfo> = {
  role: 'Fullstack & AI Integration Software Engineer',
  tagline: 'Typed APIs, polyglot persistence and pragmatic AI tooling.',
  location: 'Calais, France',
  education: 'B.Sc. Computer Science (Year 3 / BUT 3) - IUT de Calais',
  availability: 'Final-year internship (14 to 16 weeks) starting March 2027',
  bio: '3rd-year Computer Science student (BUT 3) at IUT de Calais, focused on software engineering, distributed architectures and local AI integration (Ollama LLMs, Text-to-SQL, MCP servers). I build web apps, typed APIs and CLI tools with a strong focus on reliability, automated testing and continuous delivery.',
  cvPdfUrl: 'https://github.com/NewGamer62/CV-as-Code/releases/latest/download/cv_en.pdf',
}

export const projectsEn: Record<
  string,
  Pick<ProjectItem, 'title' | 'subtitle' | 'context' | 'summary' | 'architecture' | 'highlights'>
> = {
  natursql: {
    title: 'NaturSQL',
    subtitle: 'Sovereign local AI assistant translating natural language to SQL',
    context: 'AI & Database Capstone (SAE) - Year 3 CS (team of 4)',
    summary:
      'Web application allowing non-technical users to query MariaDB databases in natural language through a local LLM (Ollama), with zero data leaving the network to third-party cloud APIs.',
    architecture:
      'Gradio SPA connected to a Python pipeline, schema-aware prompt builder feeding Ollama, strict read-only SQL guardrails and containerized MariaDB.',
    highlights: [
      'Read-only MariaDB account (GRANT SELECT) with syntactic blocking of destructive statements, automatic LIMIT 50 and 3-second query timeout.',
      'Full GDPR compliance: tracked consent, JSON data portability export (Art. 20), account deletion and processing register (Art. 30).',
      '203 unit and adversarial tests passing under pytest, with technical documentation published on GitHub Pages.',
    ],
  },
  pixelhub: {
    title: 'PixelHub',
    subtitle: 'Multi-paradigm gaming platform with polyglot persistence',
    context: 'Advanced Databases Module (R5.A.10) - Year 3 CS',
    summary:
      '.NET 10 API orchestrating four specialized database engines (PostgreSQL, MongoDB, Redis, Neo4j) based on each data workload instead of forcing everything into one DBMS.',
    architecture:
      'C# 13 Minimal API using Dependency Inversion (DIP), Decorator pattern (CachedGameCatalog) and 60s TTL Cache-Aside on Redis in front of MongoDB, orchestrated with Docker Compose.',
    highlights: [
      'PostgreSQL (ACID) for accounts and transactions, MongoDB for polymorphic game catalogs, Redis (Sorted Sets) for leaderboards and presence, Neo4j for social graph and recommendations.',
      'Cross-engine transactional orchestration in ShopService with graceful degradation and an /admin/resync reconciliation endpoint.',
      'MongoDB query optimization verified via explain (COLLSCAN to IXSCAN) and strict $jsonSchema validation.',
    ],
  },
  'devctl-mcp': {
    title: 'devctl-mcp',
    subtitle: 'Modular Model Context Protocol server for AI coding agents',
    context: 'Personal project - AI Tooling & Developer Productivity',
    summary:
      'Local server implementing the open MCP standard (JSON-RPC 2.0 over stdio) to connect AI agents (Antigravity, Cursor, Claude Code) to Windows system ports, Git repos and Obsidian.',
    architecture:
      'Node.js 24 / TypeScript 5.7 ESM server built on @modelcontextprotocol/sdk with 11 Zod-typed tools split across 3 modules (Obsidian Brain, System/Ports, Workflow & Privacy).',
    highlights: [
      'Strict anti-traversal sandbox for Obsidian reads/writes and hardware-safe guard preventing termination of critical Windows processes.',
      'Built-in PII leak scanner detecting local machine paths, phone numbers and secrets before commit or push.',
      '27/27 native node:test unit tests passing in ~1.4s and rated 100/100 by my Go Git auditor Repo-Doctor.',
    ],
  },
  'repo-doctor': {
    title: 'Repo-Doctor',
    subtitle: 'High-performance Git health and security CLI auditor written in Go',
    context: 'Personal project - DevOps & Software Quality',
    summary:
      'Standalone native CLI binary (zero external dependencies) that audits a local Git repository for hygiene, secrets and conventions in under 50 ms.',
    architecture:
      'Modular Go 1.27+ architecture (mockable Git inspector, 5 weighted rule engines, 0-100 / A+ to F scorer, ANSI terminal and JSON reporters).',
    highlights: [
      '5-pillar audit: security & secrets (30%), working tree & stashes (20%), Conventional Commits (20%), repo bloat (15%) and branches (15%).',
      'Respects .gitignore natively via git ls-files to avoid false positives on local environments.',
      'Supports --ci (--min-score) to gate non-compliant pipelines and --json for script or AI agent integration.',
    ],
  },
  'project206-saas': {
    title: 'Project206 SaaS',
    subtitle: 'AI-powered vertical video editing automation SaaS',
    context: 'Year 2 CS Internship (April - June 2026) - Private commercial delivery',
    summary:
      'Commercial SaaS converting raw footage (facecam + gameplay) into edited, subtitled and paced 9:16 vertical videos using AI, cutting manual editing time by 80%.',
    architecture:
      'Decoupled monorepo: Next.js 14 frontend (App Router, Tailwind CSS) and asynchronous Node.js + FFmpeg worker on VPS, backed by PostgreSQL, Google OAuth and Stripe.',
    highlights: [
      'Frequency-based AutoCut algorithm removing silences automatically with a configurable dB threshold.',
      'AI pipeline combining Whisper (subtitles), Mistral AI (scripts/translation) and ElevenLabs / Edge-TTS (voiceover).',
      'Recurring subscriptions and credit packs via Stripe, with 30-day GDPR media retention.',
    ],
  },
  footnow: {
    title: 'FootNow - World Cup 2026',
    subtitle: 'Containerized microservices analytics and predictions platform',
    context: 'Distributed Architecture Capstone - Computer Science',
    summary:
      'Containerized fullstack platform dedicated to World Cup 2026 match analytics and predictions, exposing a typed and documented REST API.',
    architecture:
      'Distributed Docker Compose stack pairing a TypeScript/Express REST API documented in OpenAPI 3.0, PostgreSQL via Prisma ORM and a dedicated web interface.',
    highlights: [
      'Interactive Swagger / OpenAPI 3.0 documentation and automated Prisma migrations and seeds.',
      'Over 90% unit and integration test coverage under Vitest.',
      'Reproducible containerized deployment with clean separation between API, database and frontend.',
    ],
  },
  'heat-trainer': {
    title: 'HeatTrainer',
    subtitle: 'Mobile workout tracker with real-time anatomical muscle heatmap',
    context: 'Personal project - Mobile & Biomechanics',
    summary:
      'iOS/Android mobile app computing muscle load and recovery to generate an interactive real-time body heatmap.',
    architecture:
      'React Native (Expo) mobile client with interactive SVG anatomy connected to a JWT-secured Node.js API and PostgreSQL via Prisma ORM.',
    highlights: [
      'Fatigue and supercompensation scoring model per muscle group.',
      'Interactive anatomical SVG component updating dynamically from logged workouts.',
      'Relational persistence on PostgreSQL/Prisma with JWT authentication.',
    ],
  },
  astrophoto: {
    title: 'AstroPhoto FITS Processor',
    subtitle: 'Deep-sky astronomical FITS image processing desktop tool',
    context: 'Academic project - Scientific Image Processing',
    summary:
      'Python desktop application helping astrophotographers reduce star diameter on high-dynamic-range FITS images without degrading surrounding nebulae.',
    architecture:
      'Float64 matrix pipeline in Python combining Astropy (FITS I/O and DAOStarFinder), OpenCV (mathematical morphology) and a Tkinter/Matplotlib UI.',
    highlights: [
      'Accurate Gaussian star detection via DAOStarFinder and selective morphological masks.',
      'Real-time blink comparator and before/after differential preview.',
      'GitHub Actions CI pipeline validated on real scientific FITS datasets.',
    ],
  },
  'supermarket-pathfinding': {
    title: 'Store Layout & Path Optimizer',
    subtitle: '2D spatial grid modeling and weighted-graph shortest path solver',
    context: 'Year 1 CS Capstone (S2) - Algorithms & Python GUI',
    summary:
      'MVC PyQt5 desktop suite to design a 2D matrix floorplan of a store and compute the optimal collection route for any shopping list.',
    architecture:
      'Strict MVC architecture separating the 2D matrix editor, weighted graph model and shortest-path algorithms.',
    highlights: [
      'Interactive editing of aisles, checkouts, obstacles and product inventory.',
      'Automatic shortest-path routing across selected collection points.',
    ],
  },
  'sabre-olympique': {
    title: 'Olympic Sabre - Paris 2024',
    subtitle: 'Responsive showcase website about French fencing at the 2024 Olympics',
    context: 'Year 1 Web Capstone - Agile team project',
    summary:
      'Responsive showcase website dedicated to French sabre fencing for the Paris 2024 Olympics, built with agile methodology and clean native CSS.',
    architecture:
      'Semantic HTML5 and pure CSS3 (Flexbox, CSS Grid, lightweight animations) deployed to production with zero external dependencies.',
    highlights: [
      'Adaptive desktop and mobile layout with subtle CSS animations.',
      'Delivered to production in an agile team workflow.',
    ],
  },
  'alto-messenger': {
    title: 'Alto Messenger',
    subtitle: 'End-to-end encrypted mobile messaging (RSA) with QR code pairing',
    context: 'Year 2 CS (S4) - Android Mobility',
    summary:
      'Flutter / Dart mobile messaging app focused on privacy: messages are encrypted locally using asymmetric RSA-OAEP keys with no private key stored on the network.',
    architecture:
      'Layered architecture (crypto, services, screens) using PointyCastle for RSA-OAEP, mobile_scanner for out-of-band QR code pairing and an HTTP relay with offline echo simulator.',
    highlights: [
      'Out-of-band QR code key exchange preventing passive Man-in-the-Middle attacks.',
      'Offline demo mode with automated cryptographic echo for standalone evaluation.',
    ],
  },
  'cpp-erp-system': {
    title: 'CPP-ERP-System',
    subtitle: 'Cross-platform client connected to Wavesoft ERP CGI webservices',
    context: 'ERP Module R4-091 - Year 2 CS (S4)',
    summary:
      'Interactive storefront and gateway connecting a cross-platform client (Windows, Web, Android) to C++ CGI webservices of a Wavesoft / Polyèdre ERP.',
    architecture:
      'Wavesoft CGI backend (C++) exposing JSON supplier and catalog endpoints consumed by a Flutter/Dart client using Provider (ChangeNotifier).',
    highlights: [
      'Dynamic supplier selection and real-time catalog loading.',
      'Reactive shopping cart via Provider with automatic tax calculation and zero analyzer warnings.',
    ],
  },
}

export const stackEn: Record<
  string,
  {
    title: string
    description: string
    items: Record<string, { level: string; usage: string }>
  }
> = {
  backend: {
    title: 'Backend & Languages',
    description: 'Typed APIs, low-level system tooling and automation scripts.',
    items: {
      'TypeScript / Node.js 24': {
        level: 'Daily',
        usage: 'Express/Fastify APIs, MCP servers, async workers',
      },
      'Python 3.12': {
        level: 'Daily',
        usage: 'Local AI, image processing, CLIs & scripts',
      },
      'C# / .NET 10': {
        level: 'Advanced',
        usage: 'Minimal APIs, EF Core, multi-database architectures',
      },
      'Go (Golang)': {
        level: 'Advanced',
        usage: 'Standalone CLI binaries, high-speed Git auditing',
      },
      'Dart / C / C++': {
        level: 'Intermediate',
        usage: 'Flutter mobile apps, low-level system algorithms',
      },
    },
  },
  databases: {
    title: 'Persistence & Data',
    description: 'Strict relational modeling and polyglot NoSQL architectures.',
    items: {
      PostgreSQL: { level: 'Daily', usage: 'ACID transactions, Prisma ORM, EF Core' },
      'MariaDB / MySQL': {
        level: 'Advanced',
        usage: 'Read-only isolation, relational schemas',
      },
      MongoDB: {
        level: 'Advanced',
        usage: 'Polymorphic catalogs, aggregation pipelines, $jsonSchema',
      },
      Redis: {
        level: 'Advanced',
        usage: 'Cache-Aside, Sorted Sets (leaderboards), presence',
      },
      Neo4j: {
        level: 'Intermediate',
        usage: 'Social graphs and Cypher recommendation engines',
      },
    },
  },
  frontend: {
    title: 'Frontend & Mobile',
    description: 'Reactive, accessible interfaces and cross-platform apps.',
    items: {
      'Vue 3 (Composition API)': {
        level: 'Daily',
        usage: 'TypeScript SPAs, reactive state, Vite',
      },
      'Tailwind CSS v4': {
        level: 'Daily',
        usage: 'Dark/light design systems, responsive layouts',
      },
      'Next.js 14 / React': {
        level: 'Advanced',
        usage: 'SaaS App Router applications, dashboards',
      },
      'React Native (Expo)': {
        level: 'Advanced',
        usage: 'Mobile apps with dynamic SVG charts',
      },
      Flutter: {
        level: 'Advanced',
        usage: 'Cross-platform Windows/Android clients, Riverpod',
      },
    },
  },
  ai: {
    title: 'AI & Data Processing',
    description: 'Sovereign local models, MCP agents and scientific computer vision.',
    items: {
      'Ollama (LLMs locaux)': {
        level: 'Advanced',
        usage: 'Sovereign local inference and guarded Text-to-SQL',
      },
      'Model Context Protocol (MCP)': {
        level: 'Advanced',
        usage: 'Zod-typed stdio servers for AI coding agents',
      },
      'OpenCV / Astropy': {
        level: 'Advanced',
        usage: 'Mathematical morphology and float64 FITS imaging',
      },
      'Whisper / Mistral API / FFmpeg': {
        level: 'Advanced',
        usage: 'Automated video pipeline and transcription',
      },
      Gradio: { level: 'Intermediate', usage: 'Rapid AI interface prototyping' },
    },
  },
  devops: {
    title: 'DevOps, Quality & Tooling',
    description: 'Containerization, automated pipelines, testing and living docs.',
    items: {
      'Docker & Docker Compose': {
        level: 'Daily',
        usage: 'Isolated, reproducible multi-service stacks',
      },
      'Git & GitHub Actions': {
        level: 'Daily',
        usage: 'CI/CD, GitHub Pages, automated releases',
      },
      'Vitest & Pytest': {
        level: 'Daily',
        usage: 'Unit, integration and adversarial test suites',
      },
      'Kubernetes (Minikube)': {
        level: 'Intermediate',
        usage: 'Multi-tier Nginx/App/DB deployments',
      },
      'Typst & MkDocs Material': {
        level: 'Advanced',
        usage: 'ATS-compliant CV-as-Code and versioned docs',
      },
    },
  },
}

export const timelineEn: Record<
  string,
  Pick<TimelineEntry, 'period' | 'title' | 'organization' | 'location' | 'summary' | 'highlights'>
> = {
  'stage-2027-search': {
    period: 'March 2027 (Target)',
    title: 'Seeking Final-Year Internship (14 to 16 weeks)',
    organization: 'Fullstack, Backend / Architecture & AI Integration',
    location: 'France / International mobility',
    summary:
      'Available starting March 2027 for a final-year CS internship, with openness to follow-up work-study or full-time opportunities.',
    highlights: [
      'Able to design typed end-to-end APIs, containerize the stack and set up CI test gates.',
      'Hands-on experience integrating local LLMs (Ollama, Mistral), MCP servers and polyglot databases.',
    ],
  },
  'but-3-calais': {
    period: '2024 - 2027',
    title: 'B.Sc. Computer Science (BUT 3)',
    organization: "IUT du Littoral Côte d'Opale - Calais",
    location: 'Calais, France',
    summary:
      'Application Engineering track (Design, Development, Validation) focused on software architecture, advanced databases and distributed systems.',
    highlights: [
      'Flagship capstones: NaturSQL (sovereign Ollama Text-to-SQL + 203 tests), FootNow (microservices > 90% coverage), PixelHub (4-engine polyglot persistence).',
      'Agile workflow, code reviews, application security and GDPR compliance.',
    ],
  },
  'stage-but2-project206': {
    period: 'April - June 2026',
    title: 'Fullstack SaaS Developer (Year 2 Internship)',
    organization: 'Project206 SaaS',
    location: 'Calais / Remote',
    summary:
      'End-to-end design and delivery of an AI-automated vertical video editing SaaS powered by FFmpeg workers.',
    highlights: [
      'Monorepo architecture (Next.js 14 + Node.js/FFmpeg worker) cutting manual editing time by 80%.',
      'Integrated Whisper, Mistral AI, ElevenLabs, Google OAuth and Stripe recurring billing.',
    ],
  },
  'open-source-tooling-2026': {
    period: '2026',
    title: 'Developer Tooling & AI Agent Ecosystem',
    organization: 'Open-Source Projects (NewGamer62)',
    location: 'GitHub',
    summary: 'Built focused tools for code quality, automation and AI coding agent workflows.',
    highlights: [
      'devctl-mcp: modular TypeScript/Zod MCP server with 11 tools and built-in PII leak guard.',
      'Repo-Doctor: pure Go Git auditor CLI (< 50 ms) with CI/CD gating and JSON output.',
      'CV-as-Code: YAML -> Python -> Typst -> GitHub Actions pipeline generating bilingual ATS-ready resumes.',
    ],
  },
}

export const gymStationsEn: Record<
  GymStationId,
  {
    shortLabel: string
    machineName: string
    skillTitle: string
    parallelHeadline: string
    parallelBody: string
    guidePrompt: string
  }
> = {
  welcome: {
    shortLabel: 'Home',
    machineName: 'Acid-Fit Entrance',
    skillTitle: 'Overview & Orientation',
    parallelHeadline: 'Warm-up and gym layout before the session',
    parallelBody:
      'Welcome to Acid-Fit. The gym is laid out by real training zones: cardio on the right, free weights on the left, guided machines on the right and the PR Wall at the back.',
    guidePrompt:
      "Hey, I'm Noa. Walk freely around the gym or pick a zone below and I'll take you there.",
  },
  devops: {
    shortLabel: 'DevOps',
    machineName: 'Cardio Zone',
    skillTitle: 'DevOps, Quality & Tooling',
    parallelHeadline: 'Endurance, steady cadence and zero breakage over time',
    parallelBody:
      'Cardio builds long-term consistency. Reproducible Docker stacks, automated test suites and CI/CD pipelines keep shipping reliable on every commit.',
    guidePrompt:
      'Starting at the cardio zone by the entrance: this is where endurance, Docker, tests and CI/CD live.',
  },
  ai: {
    shortLabel: 'AI & Data',
    machineName: 'Dumbbells & Bench',
    skillTitle: 'AI & Data Processing',
    parallelHeadline: 'Targeted power and technical control',
    parallelBody:
      'With free weights, form always beats brute force. In AI, I focus on controlled pipelines: sovereign local LLMs, strict guardrails and MCP servers.',
    guidePrompt:
      'Over in the free-weight area by the dumbbell rack: local AI, MCP agents and scientific vision.',
  },
  databases: {
    shortLabel: 'Data',
    machineName: 'Leg Press',
    skillTitle: 'Persistence & Data',
    parallelHeadline: 'Stability and ACID integrity under heavy load',
    parallelBody:
      'The leg press locks the track so you can push heavy safely. In databases, ACID guarantees and picking the right engine (SQL, document, cache, graph) keep data solid.',
    guidePrompt:
      'Next up, the leg press: this is where the name Acid-Fit earns its stripes with polyglot persistence.',
  },
  backend: {
    shortLabel: 'Backend',
    machineName: 'Squat Rack',
    skillTitle: 'Backend & Languages',
    parallelHeadline: 'Handle the load without bending',
    parallelBody:
      'The squat is the foundation that holds the whole session together. Same in engineering: typed APIs, fast CLIs and clean architectures built to carry load.',
    guidePrompt:
      'Stepping into the squat rack for backend foundations: TypeScript, Python, C#/.NET and Go.',
  },
  frontend: {
    shortLabel: 'Frontend',
    machineName: 'Cable Crossover',
    skillTitle: 'Frontend & Mobile',
    parallelHeadline: 'Precision movement, control and clean finish',
    parallelBody:
      'On cables, constant tension and clean execution make the difference. Same on web and mobile: responsive, accessible interfaces with zero clutter.',
    guidePrompt:
      'Heading to the cable crossover for web interfaces and cross-platform mobile apps.',
  },
  'pr-wall': {
    shortLabel: 'PR & CV',
    machineName: 'PR Wall & Exit',
    skillTitle: 'Projects, Timeline & Contact',
    parallelHeadline: 'Personal records board and direct contact',
    parallelBody:
      'Cool-down in front of the PR Wall: browse all case studies, my CS Year 3 / 2027 internship timeline and download my PDF resume in one click.',
    guidePrompt:
      'Final stop at the PR Wall: all my case studies, background and PDF resume are right here.',
  },
}

export const stackLevelEnMap: Record<string, string> = {
  Quotidien: 'Daily',
  Avancé: 'Advanced',
  Intermédiaire: 'Intermediate',
}

export const categoryLabelEnMap: Record<string, string> = {
  ia: 'AI',
  backend: 'Backend',
  fullstack: 'Fullstack',
  mobile: 'Mobile',
  tooling: 'Tooling',
  frontend: 'Frontend',
}

export const categoryLabelFrMap: Record<string, string> = {
  ia: 'IA',
  backend: 'Backend',
  fullstack: 'Fullstack',
  mobile: 'Mobile',
  tooling: 'Outillage',
  frontend: 'Frontend',
}
