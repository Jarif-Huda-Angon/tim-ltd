export type ProjectStatus =
  | 'Live in Production'
  | 'Published on Google Play'
  | 'Active SaaS'
  | 'In Development';

export type ProjectCategory =
  | 'Case Studies'
  | 'SaaS Products'
  | 'CRMs'
  | 'Websites';

export type FilterTab = 'All' | ProjectCategory;

export type MockupVariant =
  | 'nelaza-realestate'
  | 'counselpilot-crm'
  | 'sesula-hospitality'
  | 'burgerbox-fnb'
  | 'foodonline-b2b'
  | 'scholarbridge-ai'
  | 'project-baba-aim'
  | 'draw-gym'
  | 'gymflow-ironledger'
  | 'lifeline-corporate';

export interface ArchitectureLayer {
  layer: string;
  spec: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  industry: string;
  status: ProjectStatus;
  categories: ProjectCategory[];
  featuredInCaseStudies?: boolean;
  featuredInSaaS?: boolean;
  bentoSpan?: 'wide' | 'standard';
  domainDisplay: string;
  liveUrl?: string;
  secondaryLiveUrl?: string;
  secondaryLiveLabel?: string;
  githubUrl?: string;
  verticalBadge?: {
    label: string;
    url: string;
    domain: string;
  };
  summary: string;
  problem: string;
  solution: string;
  deliverables: string[];
  architecture: ArchitectureLayer[];
  techStack: string[];
  mockupVariant: MockupVariant;
}

export interface EcosystemNode {
  name: string;
  role: string;
  status: ProjectStatus;
  href: string;
  external?: boolean;
}

export interface CrmSystemBlueprint {
  id: string;
  index: string;
  title: string;
  tagline: string;
  summary: string;
  capabilities: string[];
  integrations: string[];
  referenceProjectId: string;
  referenceProjectLabel: string;
  pipelineStages: {
    stage: string;
    slaOrTrigger: string;
    automation: string;
  }[];
}

export interface ServiceOffering {
  index: string;
  title: string;
  outcome: string;
  deliverables: string[];
  targetAnchor: string;
}

export interface TechStackGroup {
  domain: string;
  technologies: string[];
}

export const FILTER_TABS: FilterTab[] = [
  'All',
  'Case Studies',
  'SaaS Products',
  'CRMs',
  'Websites',
];

export const ECOSYSTEM_STRIP: EcosystemNode[] = [
  {
    name: 'TIM Real Estate',
    role: 'Dedicated Property Tech Vertical',
    status: 'Live in Production',
    href: 'https://realestate.theitmechanics.com',
    external: true,
  },
  {
    name: 'ScholarBridge',
    role: 'Web & Google Play Academic CRM',
    status: 'Published on Google Play',
    href: '#saas-products',
  },
  {
    name: 'CounselPilot',
    role: 'Multi-Tenant Admissions CRM',
    status: 'Active SaaS',
    href: '#crm-systems',
  },
  {
    name: 'Project BaBa & AIM',
    role: 'AI Restaurant Reel & Web Engine',
    status: 'Live in Production',
    href: '#saas-products',
  },
  {
    name: 'D-Raw',
    role: 'Gym Floor Flow & Workout OS',
    status: 'In Development',
    href: '#saas-products',
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'nelaza-ltd',
    title: 'Nelaza Ltd',
    subtitle: 'Custom Real Estate & Property Development Engine',
    industry: 'Cyprus Real Estate & Property Development',
    status: 'Live in Production',
    categories: ['Case Studies', 'Websites'],
    featuredInCaseStudies: true,
    bentoSpan: 'wide',
    domainDisplay: 'nelazaltd.com',
    liveUrl: 'https://nelazaltd.com/',
    verticalBadge: {
      label: 'Engineered by TIM Real Estate Vertical',
      url: 'https://realestate.theitmechanics.com',
      domain: 'realestate.theitmechanics.com',
    },
    summary:
      'Bespoke property discovery and development showcase engineered from scratch for the Cyprus real estate market with instant multi-attribute filtering and buyer lead capture.',
    problem:
      'Off-the-shelf property themes created sluggish mobile load times, rigid listing schemas that could not separate off-plan developments from ready residences, and high drop-off on international buyer inquiries.',
    solution:
      'Engineered a custom structured property listing architecture with instant filtering across district, property type, bedroom configuration, and build stage—paired with direct inquiry routing and high-clarity floorplan presentation.',
    deliverables: [
      'Custom multi-parameter property search & dynamic taxonomy filtering',
      'Structured development & unit-level data schema built for rapid editorial updates',
      'Conversion-focused property detail views with direct buyer inquiry routing',
      'Mobile-first media optimization for high-resolution architectural galleries',
    ],
    architecture: [
      {
        layer: 'Listing Data Layer',
        spec: 'Custom structured property post types & relational metadata fields (district, specs, completion stage, pricing)',
      },
      {
        layer: 'Search & Filter Engine',
        spec: 'Zero-reload multi-faceted query filtering for residential, commercial, and off-plan inventory',
      },
      {
        layer: 'Conversion UX',
        spec: 'Contextual viewing-request capture embedded directly alongside property specifications',
      },
    ],
    techStack: [
      'Custom Web Architecture',
      'WordPress / ACF Pro',
      'JavaScript ES6+',
      'Tailwind / Custom CSS',
      'REST Filtering API',
    ],
    mockupVariant: 'nelaza-realestate',
  },
  {
    id: '4ueducation-crm',
    title: '4UEducation CRM',
    subtitle: 'Powered by the CounselPilot Multi-Tenant Admissions Engine',
    industry: 'International Education & Admissions',
    status: 'Live in Production',
    categories: ['Case Studies', 'CRMs'],
    featuredInCaseStudies: true,
    bentoSpan: 'standard',
    domainDisplay: 'counselpilot.vercel.app',
    liveUrl: 'https://counselpilot.vercel.app',
    githubUrl: 'https://github.com/Jarif-Huda-Angon/CounselPilot',
    summary:
      'End-to-end admissions operations CRM replacing fragmented spreadsheets and delayed WhatsApp threads with 11-second lead qualification, counselor SLA tracking, and Kanban workflows.',
    problem:
      'Study-abroad consultancies lose high-intent student applicants due to slow manual WhatsApp replies, unverified GPA and budget eligibility, and disconnected Excel trackers across counselors.',
    solution:
      'Deployed a multi-tenant CRM powered by TIM’s CounselPilot engine that embeds directly on agency intake points, qualifies student GPAs and USD budgets in 11 seconds, enforces 15-minute counselor SLAs, and maintains two-way Google Sheets sync.',
    deliverables: [
      '11-second automated student GPA & USD tuition budget qualification widget',
      '7-stage drag-and-drop admissions Kanban pipeline with document verification checklists',
      '15-minute counselor response SLA timers and automated lead assignment',
      'Bi-directional Google Sheets synchronization for executive reporting',
    ],
    architecture: [
      {
        layer: 'Intake & Qualification',
        spec: 'Embedded web intake engine scoring academic GPA, English proficiency, and financial budget in real time',
      },
      {
        layer: 'CRM Core & Pipeline',
        spec: 'Multi-tenant TypeScript + Express + PostgreSQL state machine with 7-stage drag-and-drop Kanban',
      },
      {
        layer: 'Sync & AI Layer',
        spec: 'LLM-assisted profile evaluation + bi-directional Google Sheets API synchronization',
      },
    ],
    techStack: [
      'React',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'LLM APIs',
      'Google Sheets Sync',
      'Tailwind CSS',
    ],
    mockupVariant: 'counselpilot-crm',
  },
  {
    id: 'sesula-kalamaki',
    title: 'Sesula Kalamaki',
    subtitle: 'Modern Mediterranean Restaurant & Hospitality Platform',
    industry: 'Hospitality & Restaurant (Cyprus)',
    status: 'Live in Production',
    categories: ['Case Studies', 'Websites'],
    featuredInCaseStudies: true,
    bentoSpan: 'standard',
    domainDisplay: 'sesula-kalamaki.com',
    liveUrl: 'https://sesula-kalamaki.com/',
    summary:
      'Digital flagship and mobile menu experience crafted for a Cyprus Mediterranean grill—combining fast mobile navigation, appetizing category browsing, and direct guest actions.',
    problem:
      'Diners browsing on mobile networks faced clunky PDF menus and buried location/contact details that slowed down dine-in visits and takeaway orders.',
    solution:
      'Built a fast, mobile-first hospitality web experience featuring structured digital menu categories, clear allergen and portion details, and frictionless reservation and directions access.',
    deliverables: [
      'Interactive mobile-first digital menu replacing static PDF downloads',
      'High-contrast culinary presentation engineered for instant readability outdoors or in-venue',
      'One-tap directions, phone ordering, and venue hours integration',
    ],
    architecture: [
      {
        layer: 'Frontend Experience',
        spec: 'Responsive restaurant web interface optimized for sub-second mobile interaction in Cyprus',
      },
      {
        layer: 'Menu Content Model',
        spec: 'Structured dish categories, pricing, and specials manageable without developer intervention',
      },
    ],
    techStack: [
      'Custom Web Platform',
      'Responsive UI/UX',
      'WordPress / Custom Theme',
      'Performance Optimization',
    ],
    mockupVariant: 'sesula-hospitality',
  },
  {
    id: 'burger-box-cyprus',
    title: 'Burger Box Cyprus',
    subtitle: 'High-Speed QSR & Food-Beverage Web Platform',
    industry: 'Food & Beverage (Cyprus)',
    status: 'Live in Production',
    categories: ['Case Studies', 'Websites'],
    featuredInCaseStudies: true,
    bentoSpan: 'standard',
    domainDisplay: 'burgerboxcy.com',
    liveUrl: 'https://www.burgerboxcy.com/',
    summary:
      'High-velocity restaurant web platform built for rapid menu exploration, combo discovery, and direct ordering conversion on mobile and desktop.',
    problem:
      'Quick-service restaurant visitors decide within seconds; heavy script bundles and confusing navigation create immediate bounce during peak meal hours.',
    solution:
      'Engineered a lightweight, high-impact brand and menu platform prioritizing rapid first paint, clear combo merchandising, and immediate call-to-order pathways.',
    deliverables: [
      'High-speed menu showcase with category quick-jump navigation',
      'Conversion-oriented visual hierarchy tailored for peak-hour mobile traffic',
      'Streamlined store locator, opening hours, and direct ordering CTAs',
    ],
    architecture: [
      {
        layer: 'Delivery & Performance',
        spec: 'Asset-optimized frontend pipeline tuned for mobile cellular connections',
      },
      {
        layer: 'Merchandising UX',
        spec: 'Modular combo, burger, and sides taxonomy with clear pricing hierarchy',
      },
    ],
    techStack: [
      'Custom Web Engineering',
      'JavaScript',
      'Responsive CSS Grid',
      'Conversion UX',
    ],
    mockupVariant: 'burgerbox-fnb',
  },
  {
    id: 'itfoodonline-allfoodonline',
    title: 'ITFoodOnline & AllFoodOnline',
    subtitle: 'B2B Food & Beverage Multi-Vendor Marketplace Portals',
    industry: 'Food & Beverage B2B Marketplaces',
    status: 'Live in Production',
    categories: ['Case Studies', 'Websites'],
    featuredInCaseStudies: true,
    bentoSpan: 'wide',
    domainDisplay: 'itfoodonline.com · allfoodonline.com',
    liveUrl: 'https://itfoodonline.com/',
    secondaryLiveUrl: 'https://allfoodonline.com/en/',
    secondaryLiveLabel: 'Visit AllFoodOnline',
    summary:
      'Dual B2B food-service marketplace portals connecting suppliers, distributors, and hospitality buyers through structured multi-vendor product catalogs and localized storefront routing.',
    problem:
      'Wholesale food suppliers and hospitality buyers struggled with fragmented supplier catalogs, lack of bilingual product discovery, and manual wholesale inquiry routing.',
    solution:
      'Architected scalable multi-vendor B2B catalog and marketplace portals supporting deep category hierarchies, vendor storefronts, English/localized routing, and structured buyer inquiry flows.',
    deliverables: [
      'Multi-vendor B2B product directory and supplier storefront architecture',
      'Deep food-service taxonomy filtering across wholesale categories',
      'Localized `/en/` multi-language catalog routing for international buyers',
      'Vendor onboarding and wholesale inquiry workflows',
    ],
    architecture: [
      {
        layer: 'Catalog & Taxonomy Engine',
        spec: 'Multi-level B2B SKU categorization across wholesale F&B suppliers',
      },
      {
        layer: 'Marketplace Layer',
        spec: 'WooCommerce / Multi-vendor portal architecture with supplier-scoped product management',
      },
      {
        layer: 'Localization',
        spec: 'Multilingual URL routing and localized buyer inquiry capture',
      },
    ],
    techStack: [
      'WordPress',
      'WooCommerce',
      'Multi-Vendor Architecture',
      'Custom PHP / JS',
      'Multilingual Routing',
    ],
    mockupVariant: 'foodonline-b2b',
  },
  {
    id: 'scholarbridge',
    title: 'ScholarBridge',
    subtitle: 'AI Scholarship Discovery & Professor-Matching Outreach CRM',
    industry: 'EdTech & Academic Research SaaS',
    status: 'Published on Google Play',
    categories: ['SaaS Products', 'CRMs'],
    featuredInSaaS: true,
    bentoSpan: 'wide',
    domainDisplay: 'scholarbridge.jaarif.com',
    liveUrl: 'https://scholarbridge.jaarif.com/',
    secondaryLiveUrl: 'https://sb-landing-page-one.vercel.app',
    secondaryLiveLabel: 'Product Landing Page',
    githubUrl: 'https://github.com/Jarif-Huda-Angon/scholarbridge',
    summary:
      'Live across Web and the Google Play Store—ScholarBridge pairs international students and researchers with university professors aligned to their thesis topics and drafts personalized academic outreach emails.',
    problem:
      'Graduate applicants spend hundreds of hours manually trawling university department pages and sending generic cold emails that professors ignore, with no structured CRM to track replies.',
    solution:
      'Built a cross-platform Web and Android SaaS platform combining professor research-interest discovery, LLM-powered personalized cold email synthesis, and an outreach tracking CRM.',
    deliverables: [
      'Cross-platform production release on Web and Google Play Store',
      'Professor discovery engine matching student research interests against faculty profiles',
      'Context-aware cold email generator grounded in each professor’s research area',
      'Student outreach CRM tracking drafted, sent, and replied faculty threads',
    ],
    architecture: [
      {
        layer: 'Client Surfaces',
        spec: 'React + Vite Web application & published Android package on Google Play',
      },
      {
        layer: 'Backend & Auth',
        spec: 'Node.js / Express API server backed by Firebase Auth and Firebase Admin / Firestore',
      },
      {
        layer: 'AI Synthesis',
        spec: 'Server-side LLM orchestration generating tailored academic outreach drafts',
      },
    ],
    techStack: [
      'React',
      'Express',
      'Firebase',
      'Firebase Admin',
      'LLM APIs',
      'Android / Google Play',
      'Tailwind CSS',
    ],
    mockupVariant: 'scholarbridge-ai',
  },
  {
    id: 'counselpilot',
    title: 'CounselPilot',
    subtitle: 'Multi-Tenant AI Education Consultancy & Admissions SaaS',
    industry: 'B2B SaaS · Education Consultancy CRM',
    status: 'Active SaaS',
    categories: ['SaaS Products', 'CRMs'],
    featuredInSaaS: true,
    bentoSpan: 'standard',
    domainDisplay: 'counselpilot.vercel.app',
    liveUrl: 'https://counselpilot.vercel.app',
    githubUrl: 'https://github.com/Jarif-Huda-Angon/CounselPilot',
    summary:
      'Proprietary B2B SaaS engine for study-abroad agencies featuring an embeddable 11-second GPA & USD budget qualifier, 15-minute counselor SLAs, 7-stage Kanban pipelines, and document verification.',
    problem:
      'Education agencies rely on fragmented WhatsApp chats and static spreadsheets, causing 40%+ lead leakage before a human counselor ever verifies basic academic or financial eligibility.',
    solution:
      'Productized TIM’s admissions architecture into CounselPilot: a multi-tenant SaaS CRM with instant student qualification, automated counselor routing, drag-and-drop admissions stages, and two-way Google Sheets sync.',
    deliverables: [
      'Embeddable agency lead widget qualifying GPA & tuition budget in 11 seconds',
      '7-stage drag-and-drop admissions pipeline (@hello-pangea/dnd) with document verification',
      '15-minute counselor SLA countdowns and automated escalation triggers',
      'Two-way Google Sheets synchronization so legacy agency ops never break',
    ],
    architecture: [
      {
        layer: 'Multi-Tenant Core',
        spec: 'TypeScript + React Router SPA coupled with Express REST API and PostgreSQL (`pg`)',
      },
      {
        layer: 'Pipeline & SLA Engine',
        spec: '7-stage admissions workflow tracking SLA timestamps and document verification states',
      },
      {
        layer: 'Bi-Directional Sync',
        spec: 'Automated two-way data bridge with Google Sheets plus AI profile triage',
      },
    ],
    techStack: [
      'TypeScript',
      'React',
      'Express',
      'PostgreSQL',
      'LLM APIs',
      'Google Sheets API',
      'Tailwind CSS',
    ],
    mockupVariant: 'counselpilot-crm',
  },
  {
    id: 'project-baba-aim',
    title: 'Project BaBa & AI-Mechanics (AIM)',
    subtitle: 'AI Restaurant Reel Engine & Zero-Prompt Instagram-to-Web Builder',
    industry: 'Hospitality AI Marketing & Content Automation',
    status: 'Live in Production',
    categories: ['SaaS Products', 'Websites'],
    featuredInSaaS: true,
    bentoSpan: 'standard',
    domainDisplay: 'project-baba.com · ai-mechanics.net',
    liveUrl: 'https://www.project-baba.com/',
    secondaryLiveUrl: 'https://www.ai-mechanics.net/',
    secondaryLiveLabel: 'Launch AI-Mechanics',
    githubUrl: 'https://github.com/Jarif-Huda-Angon/AIM',
    summary:
      'TIM’s hospitality growth engine: Project BaBa generates promotional food reels and marketing assets, while AI-Mechanics (AIM) transforms any restaurant Instagram URL into a live web presence with zero prompts.',
    problem:
      'Independent restaurants have rich food imagery on Instagram but lack the time, prompt-engineering skill, or budget to produce promotional reels and maintain a standalone website.',
    solution:
      'Built an automated AI content and web synthesis pipeline—allowing restaurant owners to paste an Instagram URL on AI-Mechanics for zero-prompt site generation and produce high-converting food reels via Project BaBa.',
    deliverables: [
      'Zero-prompt website synthesis directly from an Instagram profile URL (ai-mechanics.net)',
      'Automated promotional food reel and hospitality brand asset workflows (project-baba.com)',
      'Production Next.js and React web interfaces tailored for F&B operators',
    ],
    architecture: [
      {
        layer: 'AIM Web Synthesizer',
        spec: 'Next.js App Router engine ingesting social brand signals to assemble responsive web layouts',
      },
      {
        layer: 'Project BaBa Media Pipeline',
        spec: 'AI content generation workflow tailored for short-form food reels and menu promotions',
      },
    ],
    techStack: [
      'Next.js',
      'React',
      'Tailwind CSS',
      'AI Media Synthesis',
      'Social Ingestion Pipeline',
    ],
    mockupVariant: 'project-baba-aim',
  },
  {
    id: 'd-raw',
    title: 'D-Raw',
    subtitle: 'Gym Floor Flow Optimizer & Scheduled Workout Command OS',
    industry: 'Fitness Tech & Gym Operations',
    status: 'In Development',
    categories: ['SaaS Products'],
    featuredInSaaS: true,
    bentoSpan: 'standard',
    domainDisplay: 'd-raw.org',
    liveUrl: 'https://d-raw.org/',
    secondaryLiveUrl: 'https://d-raw-orpin.vercel.app/',
    secondaryLiveLabel: 'Beta Build Preview',
    githubUrl: 'https://github.com/Jarif-Huda-Angon/D-Raw',
    summary:
      'Eliminates gym floor congestion and member uncertainty by greeting members with time-slotted muscle-group workout commands while giving owners visibility into peak-hour floor flow.',
    problem:
      'Members walk onto crowded gym floors without a structured daily plan while gym owners struggle with equipment bottlenecks during peak evening hours.',
    solution:
      'Engineered a decisive trainer-student workout command ecosystem where members open the app to an immediate time-slotted training directive (e.g., target split and scheduled slot) synchronized with trainer programming.',
    deliverables: [
      'Zero-friction member dashboard surfacing immediate scheduled muscle-split commands',
      'Trainer-to-student workout split assignment and floor load balancing',
      'Mobile-first web interface built for rapid one-handed gym floor logging',
    ],
    architecture: [
      {
        layer: 'Member Command UI',
        spec: 'React + Vite low-latency mobile web interface with time-slotted workout state',
      },
      {
        layer: 'Floor Flow Logic',
        spec: 'Structured split scheduling designed to distribute station demand across peak hours',
      },
    ],
    techStack: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Vercel Analytics'],
    mockupVariant: 'draw-gym',
  },
  {
    id: 'gym-flow-ironledger',
    title: 'Gym-Flow (IronLedger Gym CRM)',
    subtitle: 'Full-Stack Gym CRM with AI Meal-Photo Macro Logging',
    industry: 'Fitness SaaS & Multi-Role CRM',
    status: 'In Development',
    categories: ['SaaS Products', 'CRMs'],
    featuredInSaaS: true,
    bentoSpan: 'standard',
    domainDisplay: 'gym-flow-roan-sigma.vercel.app',
    liveUrl: 'https://gym-flow-roan-sigma.vercel.app',
    githubUrl: 'https://github.com/Jarif-Huda-Angon/gym-flow',
    summary:
      'Verified GitHub application (`Jarif-Huda-Angon/gym-flow`): multi-role gym CRM uniting owners, trainers, and members with subscription billing, attendance, class bookings, diet plans, and camera-based AI meal macro logging.',
    problem:
      'Gym owners juggle separate tools for membership renewals, attendance check-ins, trainer diet sheets, and member nutrition tracking.',
    solution:
      'Engineered IronLedger (`gym-flow`) with role-based dashboards for owners, trainers, and members—integrating Firebase real-time records with server-side multimodal AI meal-photo macro estimation.',
    deliverables: [
      'Role-based portals for Gym Owners, Trainers, and Members',
      'Workout logging, class capacity bookings, attendance tracking, and subscription management',
      'Camera-enabled AI meal-photo macro and calorie logging via server-side LLM vision API',
    ],
    architecture: [
      {
        layer: 'Multi-Role Client',
        spec: 'TypeScript + React + Motion responsive PWA-ready interface',
      },
      {
        layer: 'Data & Security',
        spec: 'Firebase Firestore with strict role-validated security rules',
      },
      {
        layer: 'Vision Macro Engine',
        spec: 'Express backend proxy orchestrating multimodal meal-photo nutritional breakdown',
      },
    ],
    techStack: [
      'TypeScript',
      'React',
      'Firebase',
      'Express',
      'Multimodal LLM API',
      'Motion',
      'Tailwind CSS',
    ],
    mockupVariant: 'gymflow-ironledger',
  },
  {
    id: 'lifeline-group',
    title: 'Lifeline Group Corporate Platform',
    subtitle: 'Multi-Subsidiary Enterprise Web Architecture',
    industry: 'Healthcare, Pharma Packaging & Agro-Supply',
    status: 'Live in Production',
    categories: ['Case Studies', 'Websites'],
    featuredInCaseStudies: false,
    featuredInSaaS: true,
    bentoSpan: 'wide',
    domainDisplay: 'lifeline-group-landingpage.vercel.app',
    liveUrl: 'https://lifeline-group-landingpage.vercel.app',
    githubUrl: 'https://github.com/Jarif-Huda-Angon/lifeline-group-landingpage',
    summary:
      'Verified GitHub enterprise web build (`Jarif-Huda-Angon/lifeline-group-landingpage`) presenting Lifeline Group’s multi-company operations across pharmaceutical packaging, animal feed supply, and healthcare.',
    problem:
      'Diversified industrial groups operating across regulated sectors need a unified corporate digital architecture that communicates subsidiary capabilities clearly to institutional partners.',
    solution:
      'Engineered a clean, high-trust TypeScript + React corporate platform unifying Lifeline Group’s divisions, compliance posture, and B2B partner inquiry channels.',
    deliverables: [
      'Unified corporate brand architecture spanning three specialized industry divisions',
      'Structured division showcases for pharmaceutical packaging, agro-feed, and healthcare',
      'Responsive TypeScript + React + Express deployment with smooth micro-interactions',
    ],
    architecture: [
      {
        layer: 'Frontend System',
        spec: 'TypeScript + React 19 + Tailwind CSS + Motion component architecture',
      },
      {
        layer: 'Server Runtime',
        spec: 'Express API-ready full-stack runtime for corporate inquiries',
      },
    ],
    techStack: ['TypeScript', 'React', 'Express', 'Motion', 'Tailwind CSS'],
    mockupVariant: 'lifeline-corporate',
  },
];

export const CRM_BLUEPRINTS: CrmSystemBlueprint[] = [
  {
    id: 'lead-pipelines',
    index: '01',
    title: 'Custom Lead & Client Management Pipelines',
    tagline: 'Sub-15-second automated qualification & SLA-enforced stage progression',
    summary:
      'We replace leaky contact forms and scattered WhatsApp threads with deterministic intake pipelines that score eligibility immediately, assign owners with countdown SLAs, and track every touchpoint across custom Kanban stages.',
    capabilities: [
      'Instant rule + LLM intake scoring (GPA, budget, property criteria, or B2B order volume)',
      'Drag-and-drop multi-stage Kanban boards with mandatory document & stage-gate checks',
      'Automated SLA timers alerting managers before high-intent leads go cold',
    ],
    integrations: ['Embedded Web Intake', 'PostgreSQL / Firestore', 'Kanban State Engine', 'Role-Based Access'],
    referenceProjectId: '4ueducation-crm',
    referenceProjectLabel: 'Inspect 4UEducation / CounselPilot CRM Architecture',
    pipelineStages: [
      {
        stage: '01. Web / WhatsApp Intake',
        slaOrTrigger: '11s Auto-Triage',
        automation: 'Validates GPA, budget, or buyer intent and computes qualification tier immediately.',
      },
      {
        stage: '02. Counselor / Agent Assignment',
        slaOrTrigger: '15m Response SLA',
        automation: 'Routes qualified record to available specialist and starts SLA escalation timer.',
      },
      {
        stage: '03. Document & Compliance Gate',
        slaOrTrigger: 'Checklist Lock',
        automation: 'Verifies transcripts, KYC, or wholesale credentials before unlocking submission stage.',
      },
      {
        stage: '04. Conversion & Ledger Sync',
        slaOrTrigger: '2-Way Live Sync',
        automation: 'Commits final status to PostgreSQL/Firestore and mirrors updates to executive Sheets.',
      },
    ],
  },
  {
    id: 'multi-tenant-dashboards',
    index: '02',
    title: 'Multi-Tenant SaaS & Operations Dashboards',
    tagline: 'Isolated tenant workspaces with granular owner, staff, and client portals',
    summary:
      'From education consultancies to fitness chains, TIM engineers multi-tenant SaaS architectures where organizations, staff roles, and end-customers operate in fast, strictly permissioned views.',
    capabilities: [
      'Tenant-isolated data schemas in PostgreSQL and Firebase Firestore security rules',
      'Distinct role views (Agency Admin, Counselor, Gym Owner, Trainer, Student/Member)',
      'Real-time operational metrics: SLA compliance, stage conversion, and subscription health',
    ],
    integrations: ['Multi-Tenant Auth', 'PostgreSQL', 'Firebase Admin', 'Tabular KPI Views'],
    referenceProjectId: 'gym-flow-ironledger',
    referenceProjectLabel: 'Inspect IronLedger Multi-Role CRM Architecture',
    pipelineStages: [
      {
        stage: '01. Tenant & Role Resolution',
        slaOrTrigger: 'JWT / Auth Guard',
        automation: 'Scopes every query by organization ID and role (Owner, Staff, Client).',
      },
      {
        stage: '02. Operational Command View',
        slaOrTrigger: 'Real-Time State',
        automation: 'Surfaces actionable queues—pending approvals, renewals, or daily workout commands.',
      },
      {
        stage: '03. Domain Action Execution',
        slaOrTrigger: 'Optimistic UI',
        automation: 'Processes Kanban moves, attendance logs, or outreach generation with audit trails.',
      },
      {
        stage: '04. Executive Reporting',
        slaOrTrigger: 'Scheduled / Live',
        automation: 'Aggregates pipeline velocity and staff throughput without manual CSV exports.',
      },
    ],
  },
  {
    id: 'workflow-api-automation',
    index: '03',
    title: 'Workflow, Messaging & LLM API Orchestration',
    tagline: 'Connecting Make.com, WhatsApp Cloud API, Google Sheets & server-side LLMs',
    summary:
      'Internal software succeeds when it fits how teams already work. We engineer resilient webhook bridges, two-way Google Sheets syncs, WhatsApp Cloud triggers, and structured LLM agents that eliminate repetitive back-office data entry.',
    capabilities: [
      'Bi-directional Google Sheets synchronization so operations teams keep spreadsheet visibility',
      'Make.com & webhook orchestration tying web forms to WhatsApp Cloud API notifications',
      'Server-side Gemini / LLM agents for cold-email synthesis, document triage, and vision logging',
    ],
    integrations: ['Make.com Webhooks', 'WhatsApp Cloud API', 'Google Sheets 2-Way Sync', 'Gemini / LLM APIs'],
    referenceProjectId: 'scholarbridge',
    referenceProjectLabel: 'Inspect ScholarBridge AI Outreach CRM Architecture',
    pipelineStages: [
      {
        stage: '01. Event & Webhook Capture',
        slaOrTrigger: 'REST / Webhook',
        automation: 'Ingests events from web apps, Instagram URLs, or WhatsApp Cloud webhooks.',
      },
      {
        stage: '02. Server-Side LLM Processing',
        slaOrTrigger: 'Structured JSON',
        automation: 'Runs domain-grounded prompts for professor email synthesis or meal macro extraction.',
      },
      {
        stage: '03. External System Dispatch',
        slaOrTrigger: 'Make.com / API',
        automation: 'Dispatches notifications, updates CRM records, and syncs rows bi-directionally.',
      },
      {
        stage: '04. Human-in-the-Loop Control',
        slaOrTrigger: 'Approval Queue',
        automation: 'Lets operators review, edit, and approve AI-generated outreach before send.',
      },
    ],
  },
];

export const CORE_SERVICES: ServiceOffering[] = [
  {
    index: '01',
    title: 'Custom Web & Real Estate Platforms',
    outcome:
      'High-converting property engines, multi-vendor B2B portals, and brand flagships engineered for fast load times and qualified buyer inquiries.',
    deliverables: ['Custom property listing & filter engines', 'B2B multi-vendor catalogs', 'Dedicated vertical: realestate.theitmechanics.com'],
    targetAnchor: 'Real Estate Website',
  },
  {
    index: '02',
    title: 'AI Automation & LLM Agent Integration',
    outcome:
      'Practical server-side LLM workflows—from academic outreach synthesis and zero-prompt site builders to multimodal vision logging and automated triage.',
    deliverables: ['Gemini / LLM API orchestration', 'Make.com & WhatsApp Cloud pipelines', 'Structured JSON extraction & synthesis'],
    targetAnchor: 'AI Automation',
  },
  {
    index: '03',
    title: 'Custom CRM & Internal Business Dashboards',
    outcome:
      'Purpose-built lead pipelines, SLA trackers, and multi-role operational back-offices tailored to your exact sales and fulfillment process.',
    deliverables: ['Multi-stage Kanban pipelines', '15-minute SLA enforcement', '2-way Google Sheets & SQL/Firestore sync'],
    targetAnchor: 'Custom CRM',
  },
  {
    index: '04',
    title: 'Cross-Platform Mobile App Development',
    outcome:
      'Production Android and responsive web applications shipped from unified codebases and published to the Google Play Store.',
    deliverables: ['Google Play Store deployment', 'Mobile-first PWA & Android builds', 'Real-time Firebase sync & auth'],
    targetAnchor: 'Mobile/Web App',
  },
  {
    index: '05',
    title: 'SaaS MVP Engineering',
    outcome:
      'End-to-end product engineering taking proprietary SaaS concepts from database schema and multi-tenant auth to live production deployment.',
    deliverables: ['Multi-tenant PostgreSQL / Firebase schemas', 'Role-based billing & workspace logic', 'Rapid production launch architecture'],
    targetAnchor: 'Mobile/Web App',
  },
  {
    index: '06',
    title: 'UI/UX & Conversion Optimization',
    outcome:
      'High-contrast interfaces designed around buyer decision speed—eliminating PDF friction, slow menus, and multi-step form abandonment.',
    deliverables: ['Interactive browser & mobile prototypes', 'Sub-15s lead qualification flows', 'WCAG-compliant dual-theme design systems'],
    targetAnchor: 'Real Estate Website',
  },
  {
    index: '07',
    title: 'API Integration & Backend Architecture',
    outcome:
      'Clean Express, Node.js, Python, and serverless API layers connecting your frontend products with third-party ERPs, CRMs, and payment rails.',
    deliverables: ['RESTful & webhook API design', 'Bi-directional spreadsheet & CRM bridges', 'Secure server-side secret & token handling'],
    targetAnchor: 'Custom CRM',
  },
  {
    index: '08',
    title: 'Ongoing Technical Support & Scaling',
    outcome:
      'Continuous performance tuning, feature iteration, schema migrations, and infrastructure hardening after your platform goes live.',
    deliverables: ['Production monitoring & speed tuning', 'Iterative feature sprints', 'Database & security rule maintenance'],
    targetAnchor: 'Other',
  },
];

export const TECH_STACK_MATRIX: TechStackGroup[] = [
  {
    domain: 'Frontend & Full-Stack Frameworks',
    technologies: ['React 19', 'Next.js (App Router)', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    domain: 'CMS, Commerce & Real Estate Engines',
    technologies: ['WordPress Custom Architecture', 'ACF Pro', 'WooCommerce', 'Multi-Vendor B2B Portals'],
  },
  {
    domain: 'Backend, Databases & Cloud',
    technologies: ['Node.js & Express', 'PostgreSQL', 'Firebase & Firestore', 'Supabase', 'Python'],
  },
  {
    domain: 'AI & Workflow Automation',
    technologies: ['Gemini & LLM APIs', 'Make.com Orchestration', 'WhatsApp Cloud API', 'Google Sheets 2-Way Sync'],
  },
];

export const OFFICIAL_CHANNELS = {
  motherAgencyDomain: 'theitmechanics.com',
  motherAgencyUrl: 'https://theitmechanics.com',
  realEstateVerticalDomain: 'realestate.theitmechanics.com',
  realEstateVerticalUrl: 'https://realestate.theitmechanics.com',
  githubProfileUrl: 'https://github.com/Jarif-Huda-Angon',
  githubReposUrl: 'https://github.com/Jarif-Huda-Angon?tab=repositories',
  founderPortfolioUrl: 'https://www.jaarif.com/',
  linkedInUrl: 'https://www.linkedin.com/in/jarif-huda-angon/',
  contactEmail: 'hello@theitmechanics.com',
};
