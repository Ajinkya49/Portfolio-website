export type ProjectCategory = 'all' | 'data' | 'fullstack' | 'ai';
export type RecruiterRoleTrackId = 'data' | 'ai' | 'fullstack';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface DiagramNodeInfo {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  figureNumber: string;
  title: string;
  tagline: string;
  stack: string[];
  categories: Exclude<ProjectCategory, 'all'>[];
  dateLabel: string;
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  hasInteractivePreview?: boolean;
  figureCaption: string;
  problem: string;
  whatIBuilt: string[];
  decisionTitle: string;
  decisionBody: string;
  outcomeSummary: string;
  metrics: ProjectMetric[];
  diagramType: 'uber-etl' | 'zerodeposit' | 'promptive-mv3' | 'civic-ai' | 'agri-ai';
  nodes: DiagramNodeInfo[];
}

export interface RoomDefinition {
  id: string;
  label: string;
  shortLabel: string;
  navVisible?: boolean;
}

export interface RecruiterRoleTrack {
  id: RecruiterRoleTrackId;
  label: string;
  headline: string;
  coreStack: string;
  highlights: string[];
  featuredProjectIds: string[];
}

export interface CapabilityItem {
  title: string;
  description: string;
  proof: string;
  href?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  badgeText: string;
  highlights: string[];
  linkLabel?: string;
  linkUrl?: string;
  secondaryLinkLabel?: string;
  secondaryLinkUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  scale: string;
  description: string;
  tag: string;
  proofLabel?: string;
  proofUrl?: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  period: string;
  detail: string;
  proofLabel?: string;
  proofUrl?: string;
}

export interface ChronologyYear {
  year: string;
  entries: {
    title: string;
    subtitle?: string;
  }[];
}

export const PROFILE = {
  fullName: 'Ajinkya Babasaheb Kamble',
  shortName: 'Ajinkya Kamble',
  firstName: 'Ajinkya',
  lastName: 'Kamble',
  role: 'Data, Full Stack & AI Systems Engineer',
  subline: 'Mumbai · University of Mumbai, B.E. Computer Science & Engineering',
  heroBio:
    'I build scalable data pipelines, full-stack platforms, and applied AI tools at the intersection of engineering rigor and real-world impact.',
  email: 'ajinkyakamble601@gmail.com',
  phone: '+91-7977762623',
  githubUrl: 'https://github.com/Ajinkya49',
  githubHandle: 'Ajinkya49',
  linkedinUrl: 'https://www.linkedin.com/in/ajinkya-kamble-7b86b3208/',
  linkedinLabel: 'LinkedIn',
  leetcodeLabel: 'LeetCode',
  leetcodeUrl: 'https://leetcode.com/u/ajinkya_only/',
  leetcodeHandle: 'ajinkya_only',
  leetcodeSolved: '100+ questions solved',
  resumeUrl: '/assets/aistudio/AJINKYA_3b0f1b70.pdf',
  statementLead:
    'The work I keep returning to is turning messy, real-world constraints into clean, observable systems.',
  statementParagraphs: [
    'Whether orchestrating millions of NYC taxi records through PySpark and a normalized Star Schema on Azure Data Lake, architecting ZeroDeposit with an Express + FastAPI risk-scoring backend, engineering a persistent Chrome Manifest V3 side panel across AI workspaces, or piloting a Gemini Vision crop-disease assistant across farms in India, the standard is the same: clear data contracts, measurable accuracy, and resilient execution.',
    'I am pursuing my B.E. in Computer Science and Engineering at the University of Mumbai (CGPA 8.0) following a Diploma in Electronics and Telecommunication (87.47%). Beyond coursework, I lead community initiatives for CSI at Terna Engineering College and build across Python, SQL, TypeScript, and modern cloud data stacks.'
  ]
};

export const RECRUITER_TRACKS: RecruiterRoleTrack[] = [
  {
    id: 'data',
    label: 'Data Engineer',
    headline: 'Distributed PySpark ETL, Azure Data Lake Gen2, and normalized Star Schema warehousing.',
    coreStack: 'Python · PySpark · Databricks · Azure Data Lake Gen2 · SQL · PostgreSQL',
    highlights: [
      'Ingested millions of NYC TLC Uber trip rows into Azure Data Lake Gen2 with multi-stage PySpark quality validation.',
      'Designed a normalized Star Schema (fact_trips + dim_datetime, dim_location, dim_payment) for peak demand & fare SQL analytics.',
      'Microsoft Certified SQL AI Developer Associate, Oracle Data Platform Associate (2025), and IIT Kharagpur NPTEL DBMS.'
    ],
    featuredProjectIds: ['uber-pipeline', 'civic-ai']
  },
  {
    id: 'ai',
    label: 'AI Engineer',
    headline: 'Multimodal Gemini Vision workflows, FastAPI scoring microservices, and Scikit-learn pipelines.',
    coreStack: 'Google Gemini Vision · Scikit-learn · Python · FastAPI · Prompt Engineering',
    highlights: [
      'Built AgriAI (1M1B Green AI Intern) with Google Gemini Vision, achieving 78% accuracy across 20+ real farm leaf scans in India.',
      'Trained a Mental Fitness Prediction model (IBM SkillsBuild) reaching 94%+ accuracy via iterative feature engineering.',
      'Selected for Anthropic’s Claude for College Builders (Mumbai, from 2,000+ applicants) and shipped ZeroDeposit FastAPI risk scoring.'
    ],
    featuredProjectIds: ['agri-ai', 'zerodeposit', 'promptive-sentry']
  },
  {
    id: 'fullstack',
    label: 'Full-Stack Engineer',
    headline: 'Production TypeScript + React 19 apps, Express/Supabase backends, Clerk auth, and Chrome MV3.',
    coreStack: 'React 19 · TypeScript · Express · FastAPI · Supabase · Clerk · Chrome MV3',
    highlights: [
      'Shipped ZeroDeposit (live on Vercel): deposit-free renting platform combining Clerk Auth, Express, Supabase, and FastAPI scoring.',
      'Built Promptive Sentry: multi-entry Chrome Manifest V3 side panel across ChatGPT, Claude, and Gemini with IndexedDB + Zustand.',
      'Launched Civic AI for Mumbai with Google Maps API and PL/pgSQL backend, capturing 30+ live community reports.'
    ],
    featuredProjectIds: ['zerodeposit', 'promptive-sentry', 'civic-ai']
  }
];

export const ROOMS: RoomDefinition[] = [
  { id: 'hall', label: 'Entrance hall', shortLabel: 'Hall', navVisible: false },
  { id: 'work', label: 'Projects', shortLabel: 'Projects', navVisible: true },
  { id: 'engineering', label: 'Engineering', shortLabel: 'Engineering', navVisible: true },
  { id: 'experience', label: 'Experience', shortLabel: 'Experience', navVisible: true },
  { id: 'achievements', label: 'Recognition', shortLabel: 'Recognition', navVisible: false },
  { id: 'chronology', label: 'Chronology', shortLabel: 'Chronology', navVisible: false },
  { id: 'about', label: 'About', shortLabel: 'About', navVisible: true },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact', navVisible: true }
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'uber-pipeline',
    figureNumber: 'Fig. 1',
    title: 'Uber Data Engineering Pipeline',
    tagline:
      'End-to-end distributed ETL ingesting millions of NYC TLC trip records into an Azure Data Lake Star Schema.',
    stack: ['Python', 'PySpark', 'Databricks', 'Azure Data Lake Gen2', 'SQL'],
    categories: ['data'],
    dateLabel: 'May 2026',
    githubUrl: 'https://github.com/Ajinkya49/uber-data-engineer-project-',
    figureCaption:
      'Fig. 1 — Ingestion from NYC TLC raw records into Azure Data Lake Gen2, distributed PySpark transformations on Databricks, and normalized Star Schema modeling.',
    problem:
      'Raw urban mobility datasets span millions of unnormalized trip records with inconsistent timestamps, missing payment codes, and high scan overhead when queried directly.',
    whatIBuilt: [
      'Scalable batch ETL pipeline ingesting NYC TLC Uber trip records into Azure Data Lake Gen2.',
      'Distributed transformations orchestrated via PySpark on Databricks with null-handling and schema validation checks at each stage.',
      'Normalized Star Schema data warehouse linking fact_trips with dim_datetime, dim_location, and dim_payment.',
      'Analytical SQL query suite surfacing peak demand windows, top pickup/dropoff zones, and fare distributions.'
    ],
    decisionTitle: 'Validate at every stage before loading the warehouse.',
    decisionBody:
      'Rather than cleaning only at query time, explicit null-handling and schema validation gates run between raw ingestion and dimensional modeling so downstream SQL metrics remain trustworthy and repeatable.',
    outcomeSummary:
      'Documented schemas, data lineage flows, and transformation notebooks published on GitHub for reproducible warehouse builds.',
    metrics: [
      { value: 'Millions', label: 'NYC TLC trip records processed' },
      { value: '4 Tables', label: 'Normalized Star Schema (1 fact + 3 dims)' },
      { value: 'Multi-Stage', label: 'Automated PySpark null & quality checks' }
    ],
    diagramType: 'uber-etl',
    nodes: [
      {
        id: 'raw',
        label: 'NYC TLC Records',
        sublabel: 'millions of rows',
        detail: 'Raw trip logs containing timestamps, pickup/dropoff location IDs, passenger counts, and fare breakdowns.'
      },
      {
        id: 'adls',
        label: 'Azure Data Lake Gen2',
        sublabel: 'cloud object store',
        detail: 'Partitioned landing zone storing raw parquet/CSV extracts and curated intermediate layers.'
      },
      {
        id: 'pyspark',
        label: 'Databricks · PySpark',
        sublabel: 'distributed ETL',
        detail: 'Distributed DataFrame transformations enforcing null-handling, type casting, and row-level data quality assertions.'
      },
      {
        id: 'star',
        label: 'Star Schema Warehouse',
        sublabel: 'fact_trips + 3 dims',
        detail: 'Central fact_trips table joined to dim_datetime, dim_location, and dim_payment for fast analytical slicing.'
      },
      {
        id: 'sql',
        label: 'Analytical SQL',
        sublabel: 'demand & fare insights',
        detail: 'Queries uncovering peak demand windows, high-volume borough zones, and payment/tip patterns.'
      }
    ]
  },
  {
    id: 'zerodeposit',
    figureNumber: 'Fig. 2',
    title: 'ZeroDeposit',
    tagline:
      'Deposit-free renting platform for India replacing 2–10 month cash security deposits with NBFC-backed rental guarantees, state-wise e-stamping, and timestamped move-in checklists.',
    stack: ['React 19', 'TypeScript', 'Express', 'Python FastAPI', 'Supabase', 'Clerk Auth', 'Gemini API'],
    categories: ['fullstack', 'ai'],
    dateLabel: 'December 2026',
    githubUrl: 'https://github.com/Ajinkya49/zerodeposit',
    liveUrl: 'https://zerodeposit.vercel.app',
    liveLabel: 'Live App',
    figureCaption:
      'Fig. 2 — ZeroDeposit architecture linking Clerk-authenticated tenant onboarding, Express API orchestration, FastAPI risk scoring, and Supabase state-wise e-stamp & move-in ledgers.',
    problem:
      'Indian urban renters routinely lock away 2–10 months of rent in illiquid cash deposits while landlords still face disputed move-out damage claims and fragmented paper agreements.',
    whatIBuilt: [
      'Full-stack React 19 + TypeScript + Express application with Clerk authentication and Supabase relational persistence.',
      'Dedicated Python FastAPI risk-scoring microservice (services/scoring_fastapi) evaluating tenant guarantee eligibility.',
      'State-wise rental e-stamping calculator and AI-assisted timestamped move-in inspection checklist flow.',
      'Automated integration test suites across backend scoring and API routes, deployed live on Vercel.'
    ],
    decisionTitle: 'Decouple tenant risk scoring into an isolated FastAPI service.',
    decisionBody:
      'Separating risk scoring from the Express transactional server keeps underwriting deterministic, independently testable, and cleanly versioned while Clerk + Supabase enforce tenant and landlord authorization.',
    outcomeSummary:
      'Deployed live at zerodeposit.vercel.app with end-to-end onboarding, state e-stamping logic, and microservice tests.',
    metrics: [
      { value: '2–10 Mo', label: 'Cash security deposit replaced with guarantee' },
      { value: 'FastAPI + TS', label: 'Polyglot Express API + Python scoring service' },
      { value: 'Live', label: 'Deployed production build on Vercel' }
    ],
    diagramType: 'zerodeposit',
    nodes: [
      {
        id: 'tenant',
        label: 'Tenant & Landlord UI',
        sublabel: 'React 19 + Clerk Auth',
        detail: 'Verified onboarding for renters and property owners with role-scoped dashboards.'
      },
      {
        id: 'express',
        label: 'Express Orchestrator',
        sublabel: 'server.ts + API routes',
        detail: 'Handles rental guarantee workflows, state-wise e-stamping logic, and checklist evidence.'
      },
      {
        id: 'fastapi',
        label: 'FastAPI Risk Scorer',
        sublabel: 'services/scoring_fastapi',
        detail: 'Python microservice computing underwriting risk tiers and NBFC guarantee eligibility.'
      },
      {
        id: 'supabase',
        label: 'Supabase + Gemini',
        sublabel: 'ledger & checklists',
        detail: 'Persists timestamped move-in inspection evidence and rental bond states.'
      }
    ]
  },
  {
    id: 'promptive-sentry',
    figureNumber: 'Fig. 3',
    title: 'Promptive Sentry',
    tagline:
      'Production Chrome Extension (Manifest V3) injecting a persistent AI side panel across ChatGPT, Claude, and Gemini.',
    stack: ['React 19', 'TypeScript', 'Chrome MV3', 'Zustand', 'IndexedDB', 'CRXJS + Vite'],
    categories: ['fullstack', 'ai'],
    dateLabel: 'January 2026',
    githubUrl: 'https://github.com/Ajinkya49/Prompt-enhancer',
    hasInteractivePreview: true,
    figureCaption:
      'Fig. 3 — Multi-entry Chrome MV3 extension bridging ChatGPT, Claude, and Gemini tabs with a shared React 19 side panel and IndexedDB memory.',
    problem:
      'Prompt libraries and reusable context fragments break down across separate LLM tabs—forcing repetitive copy-pasting and losing structured prompt history across sessions.',
    whatIBuilt: [
      'Multi-entry Manifest V3 extension architecture (content scripts, background service worker, side panel) bundled with CRXJS + Vite.',
      'Unified side panel in React 19 and TypeScript working across ChatGPT, Claude, and Gemini without platform switching.',
      'Universal prompt memory, instant prompt rewriting, and structured context injection directly into active chat inputs.',
      'Persistent cross-session local storage backed by IndexedDB and synchronized through Zustand state stores.'
    ],
    decisionTitle: 'Local-first IndexedDB memory over fragile cloud sync.',
    decisionBody:
      'Storing prompt templates and context fragments directly in IndexedDB behind a Zustand store keeps injection instantaneous across tabs and respects user privacy with zero external latency.',
    outcomeSummary:
      'Production-ready MV3 bundle with isolated content script bridges and deterministic state persistence across browser restarts.',
    metrics: [
      { value: '3 LLMs', label: 'Unified across ChatGPT, Claude & Gemini' },
      { value: 'MV3', label: 'Service worker + content script + side panel' },
      { value: 'IndexedDB', label: 'Zero-latency cross-session persistence' }
    ],
    diagramType: 'promptive-mv3',
    nodes: [
      {
        id: 'hosts',
        label: 'AI Host Tabs',
        sublabel: 'ChatGPT · Claude · Gemini',
        detail: 'Active browser tabs detected via declarative host permissions with lightweight DOM adapters.'
      },
      {
        id: 'content',
        label: 'Content Scripts',
        sublabel: 'context injection',
        detail: 'Safely injects rewritten prompts and structured context blocks into each platform editor.'
      },
      {
        id: 'worker',
        label: 'MV3 Service Worker',
        sublabel: 'event router',
        detail: 'Coordinates active tab changes, message passing, and side-panel lifecycle events.'
      },
      {
        id: 'panel',
        label: 'Side Panel UI',
        sublabel: 'React 19 + Zustand',
        detail: 'Persistent workspace for searching saved prompts, rewriting drafts, and triggering one-click injection.'
      },
      {
        id: 'idb',
        label: 'IndexedDB Store',
        sublabel: 'cross-session memory',
        detail: 'Durable local persistence retaining prompt libraries, tags, and structured context across restarts.'
      }
    ]
  },
  {
    id: 'civic-ai',
    figureNumber: 'Fig. 4',
    title: 'Civic AI',
    tagline:
      'Map-driven civic issue reporting and ward-level transparency platform built for Mumbai residents.',
    stack: ['Python', 'TypeScript', 'Supabase', 'PostgreSQL', 'PL/pgSQL', 'Google Maps API'],
    categories: ['fullstack', 'data'],
    dateLabel: '2026',
    githubUrl: 'https://github.com/Ajinkya49',
    hasInteractivePreview: true,
    figureCaption:
      'Fig. 4 — Spatial reporting flow from geolocated citizen submission through Google Maps API into Supabase PostgreSQL and ward-level dashboards.',
    problem:
      'Urban civic complaints are often buried in unstructured forms with no spatial visibility or transparent status tracking across municipal wards.',
    whatIBuilt: [
      'Interactive map-based reporting interface powered by Google Maps API for precise Mumbai geolocation.',
      'Relational backend built on Supabase (PostgreSQL + PL/pgSQL stored procedures) for report routing and status updates.',
      'Real-time civic progress tracker and analytical dashboards summarizing ward-level resolution insights.'
    ],
    decisionTitle: 'Enforce geospatial and status integrity inside PL/pgSQL.',
    decisionBody:
      'Moving state transitions and ward aggregations into PostgreSQL and PL/pgSQL guarantees consistent audit trails and clean ward-level metrics regardless of client entry point.',
    outcomeSummary:
      'Attracted 30+ real community civic reports with live map pins and ward-level transparency dashboards.',
    metrics: [
      { value: '30+', label: 'Community civic reports tracked in Mumbai' },
      { value: 'PL/pgSQL', label: 'Database-level validation & ward rollups' },
      { value: 'Real-Time', label: 'Interactive map pinning & status progress' }
    ],
    diagramType: 'civic-ai',
    nodes: [
      {
        id: 'citizen',
        label: 'Citizen Report',
        sublabel: 'issue + photo + coordinates',
        detail: 'Structured intake capturing civic category, severity description, and exact street coordinates.'
      },
      {
        id: 'maps',
        label: 'Google Maps API',
        sublabel: 'spatial visualization',
        detail: 'Renders interactive cluster pins, geolocation snapping, and ward boundary overlays across Mumbai.'
      },
      {
        id: 'supabase',
        label: 'Supabase · PostgreSQL',
        sublabel: 'PL/pgSQL backend',
        detail: 'Handles transactional inserts, status transition triggers, and indexed geospatial queries.'
      },
      {
        id: 'dashboard',
        label: 'Ward Dashboard',
        sublabel: 'transparency & tracking',
        detail: 'Live progress feed and ward-level open/resolved breakdowns for community accountability.'
      }
    ]
  },
  {
    id: 'agri-ai',
    figureNumber: 'Fig. 5',
    title: 'AgriAI — Crop Diagnosis Assistant',
    tagline:
      'Multimodal crop-disease diagnosis chatbot using Google Gemini Vision, field-piloted across Indian farms.',
    stack: ['Python', 'Google Gemini Vision API', 'Applied AI', 'Climate Tech'],
    categories: ['ai'],
    dateLabel: 'Jun – Jul 2026',
    githubUrl: 'https://github.com/Ajinkya49/AgriAI',
    figureCaption:
      'Fig. 5 — Multimodal inference flow from field leaf capture to Gemini Vision symptom grounding and actionable farmer guidance.',
    problem:
      'Smallholder farmers often lose critical response time waiting for agronomist visits when leaf blight or fungal spots first appear.',
    whatIBuilt: [
      'Independently built AgriAI during the 1M1B Foundation Green AI internship using Google Gemini Vision.',
      'Designed structured multimodal prompt flows pairing leaf imagery with crop context for clear symptom explanations.',
      'Piloted directly with 2 farms in India across 20+ real leaf scans to benchmark diagnostic accuracy in field conditions.'
    ],
    decisionTitle: 'Benchmark against real field leaf scans, not clean lab images.',
    decisionBody:
      'Testing on 20+ real farm leaf captures exposed lighting variance and occlusion early, allowing prompt structure and diagnostic confidence cues to be tuned for practical agricultural use.',
    outcomeSummary:
      'Achieved 78% diagnostic accuracy across 20+ live leaf scans piloted with 2 Indian farms.',
    metrics: [
      { value: '78%', label: 'Diagnostic accuracy in live farm pilot' },
      { value: '20+', label: 'Real leaf scans evaluated' },
      { value: '2 Farms', label: 'Field-tested in India (1M1B Green AI)' }
    ],
    diagramType: 'agri-ai',
    nodes: [
      {
        id: 'leaf',
        label: 'Field Leaf Scan',
        sublabel: '20+ farm captures',
        detail: 'Smartphone leaf imagery collected directly across 2 pilot farms under natural outdoor lighting.'
      },
      {
        id: 'vision',
        label: 'Gemini Vision',
        sublabel: 'multimodal analysis',
        detail: 'Inspects lesion patterns, discoloration, and leaf morphology to classify probable crop diseases.'
      },
      {
        id: 'guidance',
        label: 'Diagnosis & Remedy',
        sublabel: '78% field accuracy',
        detail: 'Returns plain-language disease identification and practical mitigation steps in chat.'
      }
    ]
  }
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: 'Data Engineering & Warehousing',
    description:
      'PySpark, Apache Kafka, Databricks, ETL/ELT pipelines, Star Schema modeling, and data quality validation.',
    proof: 'Uber Data Engineering Pipeline',
    href: 'https://github.com/Ajinkya49/uber-data-engineer-project-'
  },
  {
    title: 'Cloud & Relational Backends',
    description:
      'Azure Data Lake Gen2, Azure Blob Storage, Supabase (PostgreSQL, PL/pgSQL), Express, FastAPI, and Clerk Auth.',
    proof: 'ZeroDeposit · Civic AI',
    href: 'https://github.com/Ajinkya49/zerodeposit'
  },
  {
    title: 'Applied AI & Machine Learning',
    description:
      'Google Gemini Vision API, Scikit-learn, iterative feature engineering, model selection, and validation pipelines.',
    proof: 'AgriAI (78%) · Mental Fitness (94%+)',
    href: 'https://github.com/Ajinkya49/AgriAI'
  },
  {
    title: 'Full Stack & Browser Extensions',
    description:
      'React 19, TypeScript, Chrome Manifest V3, Zustand, IndexedDB, CRXJS + Vite, and Google Maps API.',
    proof: 'Promptive Sentry · ZeroDeposit',
    href: 'https://github.com/Ajinkya49/Prompt-enhancer'
  },
  {
    title: 'Algorithms & Problem Solving',
    description:
      '100+ questions solved on LeetCode across data structures, algorithms, dynamic programming, and SQL.',
    proof: 'LeetCode · ajinkya_only',
    href: 'https://leetcode.com/u/ajinkya_only/'
  },
  {
    title: 'Data Validation & Schema Design',
    description:
      'Star Schema dimensional modeling, PL/pgSQL constraints, and multi-stage ETL null-handling verification.',
    proof: 'Uber Pipeline · NPTEL DBMS'
  },
  {
    title: 'Core Languages & Tooling',
    description:
      'Python, SQL, TypeScript, JavaScript, Git, Jupyter Notebook, Power BI, and open-source visualization.',
    proof: 'Everyday engineering stack'
  },
  {
    title: 'Certified Foundations',
    description:
      'Microsoft SQL AI Developer Associate, Oracle Data Platform Foundations Associate (2025), and IIT Kharagpur NPTEL DBMS.',
    proof: 'Microsoft Credential',
    href: 'https://learn.microsoft.com/en-us/users/ajinkyakamble-3735/credentials/5fdc3fc80386fbfe?ref=https%3A%2F%2Fwww.linkedin.com%2F'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: '1m1b',
    role: 'Green AI Intern',
    organization: '1M1B Foundation (1 Million for 1 Billion)',
    period: 'Jun 2026 – Jul 2026',
    location: 'Remote',
    badgeText: 'Certificate',
    highlights: [
      'Completed the Green Skills & Applied AI for Climate Action bootcamp, applying AI-driven problem-solving to sustainability challenges across energy, water, and waste management.',
      'Built data-driven climate intelligence solutions using Power BI and open-source visualization tools.',
      'Independently developed AgriAI, a crop-disease diagnosis chatbot using Google Gemini Vision, and piloted it with 2 farms across 20+ leaf scans in India, achieving 78% diagnostic accuracy.'
    ],
    linkLabel: 'AgriAI Repo',
    linkUrl: 'https://github.com/Ajinkya49/AgriAI',
    secondaryLinkLabel: 'Certificate (LinkedIn)',
    secondaryLinkUrl: 'https://www.linkedin.com/in/ajinkya-kamble-7b86b3208/'
  },
  {
    id: 'edunet',
    role: 'Student Intern – Artificial Intelligence',
    organization: 'Edunet Foundation – IBM SkillsBuild',
    period: 'May 2026 – Jun 2026',
    location: 'Remote',
    badgeText: '94%+ Accuracy',
    highlights: [
      'Designed and trained a Mental Fitness Prediction model using Scikit-learn and Python, achieving 94%+ classification accuracy through iterative feature engineering, model selection, and data validation pipelines.',
      'Collaborated across mentor-led sessions on Industry 4.0, AI, and Data Analytics under IBM SkillsBuild; translated analytical requirements into preprocessing workflows and documented data schemas and model evaluation results.'
    ],
    linkLabel: 'Offer Letter',
    linkUrl:
      'https://www.linkedin.com/in/ajinkya-kamble-7b86b3208/overlay/Position/2940514492/treasury/?profileId=ACoAADTI27wBGdkKHkhmXDNbZMWfOoENJ0uDhkw',
    secondaryLinkLabel: 'Certificate',
    secondaryLinkUrl:
      'https://www.linkedin.com/in/ajinkya-kamble-7b86b3208/overlay/Position/2960981594/treasury/?profileId=ACoAADTI27wBGdkKHkhmXDNbZMWfOoENJ0uDhkw'
  },
  {
    id: 'csi-lead',
    role: 'Community Team Lead',
    organization: 'CSI, Terna Engineering College',
    period: '2025 – Present',
    location: 'Mumbai',
    badgeText: 'Leadership',
    highlights: [
      'Led community initiatives, technical workshops, and student engagement activities for the Computer Society of India chapter.'
    ]
  }
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'flipkart-grid',
    title: 'Flipkart GRiD 8.0',
    scale: '165,000+ applicants · Round 3 Interview',
    description:
      'Selected from 165,000+ applicants nationwide for Flipkart’s national campus hiring challenge under Flipkart Early Careers; advanced to Round 3 (Interview Round) through a multi-stage evaluation process.',
    tag: 'National Challenge',
    proofLabel: 'Certificate Post',
    proofUrl:
      'https://www.linkedin.com/posts/ajinkya-kamble-7b86b3208_flipkartgrid-hackathon-campushiring-share-7486419001426960384-o8pN/?utm_source=share&utm_medium=member_desktop&rcm=ACoAADTI27wBGdkKHkhmXDNbZMWfOoENJ0uDhkw'
  },
  {
    id: 'mckinsey-forward',
    title: 'McKinsey Forward Program',
    scale: 'Global applicant pool',
    description:
      'Selected from a global applicant pool by McKinsey & Company for structured training in problem decomposition, executive communication, and leadership.',
    tag: 'Leadership Program',
    proofLabel: 'Certificate (LinkedIn)',
    proofUrl: 'https://www.linkedin.com/in/ajinkya-kamble-7b86b3208/'
  },
  {
    id: 'claude-builders',
    title: 'Claude for College Builders, Mumbai',
    scale: '2,000+ applicants',
    description:
      'Selected from 2,000+ applicants to join an exclusive Anthropic Claude community builder event in Mumbai, connecting with student developers building with AI.',
    tag: 'AI Builders'
  },
  {
    id: 'isro-hackathon',
    title: 'ISRO Bharatiya Antriksh Hackathon',
    scale: '500+ engineering teams nationwide',
    description:
      'Competed in India’s national space-tech challenge organized by ISRO, developing a technical solution alongside 500+ engineering teams across the country.',
    tag: 'Space-Tech Hackathon',
    proofLabel: 'Hackathon Post',
    proofUrl:
      'https://www.linkedin.com/posts/ajinkya-kamble-7b86b3208_isro-bharatiyaantarikshhackathon-spacetech-activity-7374495404765171712-W6so'
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ms-sql-ai',
    issuer: 'Microsoft',
    title: 'Microsoft Certified: SQL AI Developer Associate',
    period: 'Verified Certificate',
    detail: 'Relational SQL development and AI-integrated database workflows.',
    proofLabel: 'Verify Credential',
    proofUrl:
      'https://learn.microsoft.com/en-us/users/ajinkyakamble-3735/credentials/5fdc3fc80386fbfe?ref=https%3A%2F%2Fwww.linkedin.com%2F'
  },
  {
    id: 'oracle-data',
    issuer: 'Oracle',
    title: 'Oracle Data Platform Foundations Associate (2025)',
    period: '2025',
    detail: 'Cloud data platforms, warehousing concepts, and data governance.',
    proofLabel: 'Verify Badge',
    proofUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=DF92C0155D2E912BD7D870A2CB2F9BC356CCC86A934D01A40FB6C8A4C75225C8'
  },
  {
    id: 'nptel-dbms',
    issuer: 'NPTEL · IIT Kharagpur',
    title: 'Database Management System',
    period: 'Jan–Mar 2026 · 8-week course',
    detail: 'Score: 53% · 3 Credits · Relational algebra, indexing, and transactions.'
  }
];

export const CHRONOLOGY: ChronologyYear[] = [
  {
    year: '2023–25',
    entries: [
      {
        title: 'Diploma in Electronics & Telecommunication — MSBTE',
        subtitle: 'Jul 2023 – May 2025 · Percentage: 87.47%'
      }
    ]
  },
  {
    year: '2025',
    entries: [
      {
        title: 'B.E. Computer Science and Engineering — University of Mumbai',
        subtitle: 'Aug 2025 – Present · CGPA: 8.0'
      },
      {
        title: 'Community Team Lead, CSI — Terna Engineering College',
        subtitle: 'Coordinating student engineering initiatives and technical community events.'
      },
      {
        title: 'Oracle Data Platform Foundations Associate',
        subtitle: 'Oracle Certification (2025)'
      }
    ]
  },
  {
    year: '2026',
    entries: [
      {
        title: 'Promptive Sentry — Chrome Manifest V3 Extension',
        subtitle: 'January · Universal prompt memory & rewriting across ChatGPT, Claude, and Gemini.'
      },
      {
        title: 'Database Management System — NPTEL, IIT Kharagpur',
        subtitle: 'Jan–Mar · 8-week course, 3 Credits.'
      },
      {
        title: 'Uber Data Engineering Pipeline & IBM SkillsBuild AI Internship',
        subtitle: 'May · PySpark + Star Schema on Azure; 94%+ Mental Fitness Prediction model.'
      },
      {
        title: 'Green AI Intern — 1M1B Foundation (AgriAI)',
        subtitle: 'Jun–Jul · Gemini Vision crop diagnosis chatbot, 78% accuracy across 20+ farm scans.'
      },
      {
        title: 'ZeroDeposit — Deposit-Free Renting Platform for India',
        subtitle: 'React 19 + Express + FastAPI risk scoring + Clerk & Supabase, deployed live on Vercel.'
      },
      {
        title: 'Flipkart GRiD 8.0 (Round 3) · McKinsey Forward · Claude Builders Mumbai · ISRO Hackathon',
        subtitle: 'National & global cohorts plus Microsoft SQL AI Developer Associate.'
      }
    ]
  }
];
