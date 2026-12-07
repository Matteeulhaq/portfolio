import truetoneImg from './assets/clients/truetone.png'
import pallatusImg from './assets/clients/pallatus-az.jpg'
import tetrisImg from './assets/projects/tetris.png'

export const profile = {
  name: 'Mattee Ul Haq Ghauri',
  role: 'AI Engineer & Full-Stack Developer',
  tagline: 'I build AI-native applications, backend systems, and modern web products.',
  location: 'Islamabad, Pakistan',
  email: 'matteeulhaq@gmail.com',
  phone: '+92 333 045 9018',
  linkedin: 'https://www.linkedin.com/in/mattee-ul-haq-ghauri',
  github: 'https://github.com/Matteeulhaq',
  huggingface: 'https://huggingface.co/matteeulhaq',
  bio: [
    'Computer Science graduate from FAST NUCES with hands-on experience in Voice AI automation, backend development, internal CRM architecture, and project management. Skilled in Python, Flutter, Node.js, AWS, and Make.com, with a proven track record of shipping production AI systems and managing direct client relationships in fast-paced startup environments.',
    'At WAYSEL (Jul 2025 – Nov 2026), I grew from part-time Junior Backend Developer to full-time AI Engineer — delivering a Flutter/AWS Amplify EHR platform, integrating multi-entity accounting and HR modules into the Wayline CRM, building MCP integrations, and designing AI-assisted engineering workflows with Claude and Cursor. My long-term goal is to grow into an engineering management role.',
  ],
  stats: [
    { value: '4', label: 'Voice AI agents delivered' },
    { value: '6', label: 'Regional sites localized' },
    { value: '1,400', label: 'Bugs resolved in AI QA' },
  ],
}

export const experience = [
  {
    company: 'WAYSEL',
    role: 'AI Engineer',
    period: 'Jul 2025 — Nov 2026',
    location: 'Islamabad, Pakistan',
    points: [
      'Joined part-time as a Junior Backend Developer building application logic and backend integrations in Flutter and Dart against GraphQL APIs; promoted to full-time AI Engineer in July 2026.',
      'Built features for EHR Platform, a Flutter (Web + Android) hospice-management app on AWS Amplify (BLoC, go_router, repository patterns; 100+ production commits). Resolved CloudFormation stack failures during OCR resource expansion by deploying sandbox and branch environments incrementally in chunks, and codified the fix in project AI rules/memory for teammates and AI coding tools.',
      'Integrated Waysel Books modules (accounting, finance, invoicing, payroll, HR leave/payslips, and a legal contracts register) into Wayline, the company\u2019s large Next.js/PostgreSQL internal CRM — using Claude Code for architectural planning and taking a granular, module-by-module integration approach to verify accuracy.',
      'Established Wayline\u2019s staged dev-to-production release workflow on Vercel (feature branches from dev, CI typechecks and peer review, shared dev preview environment for QA before main), eliminating costly per-branch Node.js preview builds.',
      'Shipped the Pallatus Health patient-referral site (Next.js 15 App Router, TypeScript) across 6 localized regions, TrueTone Paint (Next.js 14, PostgreSQL via Prisma, zod-validated forms), and Pallatus CRM real-time chat features (quoting, message list, org-scoped DMs with UI tests).',
      'Initiated a Model Context Protocol (MCP) server for AI agent access to Wayline\u2019s business data, designed AI-assisted engineering workflows with Claude and Cursor, and mentored an intern on AI use cases for the EHR product.',
    ],
  },
  {
    company: 'Vector AI',
    role: 'Automation Engineer & Project Lead',
    period: 'Jan 2025 — Jun 2026',
    location: 'Islamabad, Pakistan',
    points: [
      'Designed and deployed end-to-end Voice AI workflows handling context-aware conversations, reducing manual intervention in client communication pipelines.',
      'Coordinated with team members to deliver 4 voice calling agents to clients, maintaining and optimizing Make.com automation workflows across multiple third-party API integrations.',
      'QA\u2019d nearly 800 AI-generated lectures, authoring detailed bug reports and helping resolve close to 1,400 bugs to maintain content and delivery quality.',
      'Led a cross-functional engineering team — managing timelines, task delegation, and sprint priorities — and acted as the primary client liaison.',
    ],
  },
  {
    company: 'Prosilient Systems Inc.',
    role: 'Product & Customer Validation Intern',
    period: 'Jul 2024 — Aug 2024',
    location: 'Sunnyvale, CA (Remote)',
    points: [
      'Conducted customer validation for the company\u2019s product, including interviews with potential customers to gather insights on customer needs.',
      'Took detailed notes on key metrics, researched effective methods to calculate them, and synthesized findings into meaningful data.',
      'Contributed analysis that supported company presentations and helped refine the product validation approach.',
    ],
  },
]

export const education = [
  {
    school: 'FAST National University of Computer & Emerging Sciences',
    degree: "Bachelor's in Computer Science — CGPA 2.87/4.00 (Final-year GPA 3.47)",
    period: '2022 — 2026',
    location: 'Islamabad, Pakistan',
  },
  {
    school: 'Roots Millennium Schools, Flagship Campus',
    degree: 'GCE A Levels — Computer Science, Chemistry, Mathematics, Physics',
    period: 'Aug 2019 — Jun 2021',
    location: 'Islamabad, Pakistan',
  },
  {
    school: 'Roots Millennium Schools, Flagship Campus',
    degree: 'IGCSE (O Levels) — Chemistry, Physics, Computer Science, Mathematics, English',
    period: 'Aug 2016 — Jun 2019',
    location: 'Islamabad, Pakistan',
  },
]

export const projects = [
  {
    title: 'Weather-Aware Truck Routing',
    kind: 'Full-Stack · Deployed (2026)',
    description:
      'A full-stack weather-aware truck route planner combining OpenRouteService routing with hourly Open-Meteo forecasts and load-weight risk scoring to recommend safer routes.',
    highlights: [
      'Custom risk engine with wind/rain/snow thresholds, checkpoints, corridor heatmap, and a 48-hour forecast timeline slider',
      'Upstream caching with retry/backoff, Nominatim geocoding fallback when ORS free-tier quota is exceeded, and a map error boundary',
      'Hermetic upstream mocks so tests run cleanly in CI without API keys',
      'Deployed on Render via blueprint with a responsive client layout',
    ],
    tech: ['React', 'Django', 'OpenRouteService', 'Open-Meteo', 'Render'],
    repo: 'https://github.com/Matteeulhaq/weather-aware-truck-routing',
    live: 'https://weather-aware-truck-routing-0i0q.onrender.com',
  },
  {
    title: 'Intellico — AI Dental Research Assistant',
    kind: 'AI / RAG Platform (2025)',
    description:
      'An end-to-end full-stack AI research application that ingests dental research PDFs for RAG-based Q&A, automatic summarization, and Mermaid/Graphviz flowchart generation — Dockerized for one-command dev and deployment.',
    highlights: [
      'Fine-tuned Qwen 2.5-1.5B with LoRA/PEFT on dental-domain data (adapter published on Hugging Face)',
      'Semantic search over chunked paper embeddings using BAAI/bge-small-en-v1.5 stored in MongoDB',
      'Two-layer domain guardrails rejecting non-dentistry content plus CUDA memory management for stable GPU inference',
      'Flask REST API (Gunicorn) paired with a Next.js 16 / React 19 and Tailwind CSS frontend',
    ],
    tech: ['Python', 'Flask/Gunicorn', 'Next.js 16', 'React 19', 'PyTorch', 'MongoDB', 'Docker'],
    repo: 'https://github.com/Matteeulhaq/Intellico-App',
  },
  {
    title: 'CVAT — Per-Class Annotation Counts',
    kind: 'Open-Source Contribution (2026)',
    description:
      'Feature contribution to CVAT, the open-source data annotation platform (fork of cvat-ai/cvat, open PR). Implemented per-class annotation counts end to end following upstream conventions.',
    highlights: [
      'Backend endpoint GET /api/test/tasks/<id>/class-counts with optional group_by=shape_type breakdown',
      'Integrated through cvat-core and surfaced in cvat-ui as a bar-chart page with empty and error states',
      'Changelog.d entry, authentication evidence tests (401/403/200), and a scoped Definition-of-Done plan',
    ],
    tech: ['TypeScript', 'React', 'Django', 'Django REST Framework'],
    repo: 'https://github.com/Matteeulhaq/cvat/pull/1',
    repoLabel: 'Pull request ↗',
  },
  {
    title: 'Wayline — Internal CRM & Books Integration',
    kind: 'WAYSEL · Private',
    description:
      'Integrated Waysel Books (accounting, finance, invoicing, payroll, HR, and legal) into WAYSEL\u2019s internal Next.js/PostgreSQL CRM, alongside staged Vercel CI/CD and an MCP server for AI data access.',
    highlights: [
      'Researched and refined the integration architecture with Claude Code, merging each accounting/HR module granularly into the large CRM codebase to verify accuracy',
      'Built journal-based books for Pakistan and US entities, payroll, HR leave and payslips, and a contracts register',
      'Designed a PR-gated dev-preview workflow on Vercel with CI typechecks, eliminating heavy per-branch Node.js preview builds while giving QA a stable dev environment before main',
      'Initiated a Model Context Protocol (MCP) server enabling AI agents to query Wayline\u2019s business data',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel', 'CI/CD', 'MCP'],
    repo: null,
    private: true,
  },
  {
    title: 'Internal EHR Platform',
    kind: 'WAYSEL · Private',
    description:
      'Production Flutter (Web + Android) hospice-management EHR platform built on AWS Amplify — contributed 100+ commits across clinical workflows, GraphQL integrations, and OCR infrastructure.',
    highlights: [
      'Architected features using BLoC, go_router, and repository patterns against GraphQL and AWS DataStore APIs',
      'Solved CloudFormation stack formation errors when adding AWS resources for OCR by deploying Amplify sandbox and branch environments incrementally in chunks',
      'Documented the chunked AWS deployment playbook in project AI rules/memory so teammates and AI coding tools avoid deployment blocks',
      'Directed an intern\u2019s research into genuine AI use cases within the EHR platform',
    ],
    tech: ['Flutter', 'Dart', 'AWS Amplify', 'GraphQL', 'AppSync', 'S3', 'BLoC'],
    repo: null,
    private: true,
  },
  {
    title: 'Tetris',
    kind: 'C++ · Coursework (Nov 2022)',
    description:
      'A complete Tetris implementation built from scratch in C++ for Programming Fundamentals coursework, using functions, recursion, and File I/O for persistent high scores.',
    highlights: [
      'All 7 tetromino pieces with pivot-based rotation, movement, and a next-3 piece queue',
      'Tiered line-clear scoring with difficulty levels and increasing fall speed',
      'Full game flow: main menu, level select, pause menu, game over, and persisted high scores',
    ],
    tech: ['C++', 'SFML', 'File I/O', 'Recursion'],
    image: tetrisImg,
    repo: null,
  },
]

export const clientWork = [
  {
    title: 'TrueTone Paint',
    subtitle: 'Ottawa painting company — lead-capture & booking site',
    role: 'Built end-to-end (Next.js 14 + PostgreSQL/Prisma) · Ongoing support',
    description:
      'A conversion-focused lead-capture and booking website for an Ottawa painting company. Built with Next.js 14, PostgreSQL via Prisma, and zod-validated estimate forms, helping the business generate more qualified inbound leads.',
    image: truetoneImg,
    url: 'https://www.truetonepaint.ca/',
    tags: ['Next.js 14', 'PostgreSQL', 'Prisma', 'zod', 'Tailwind CSS'],
  },
  {
    title: 'Pallatus Health — Regional Network',
    subtitle: '6 localized hospice & palliative care sites',
    role: 'Shipped all 6 regional sites (Next.js 15 App Router, TypeScript)',
    description:
      'A network of six region-specific patient-referral and marketing websites built with Next.js 15 App Router and TypeScript. Localized across six regions for tailored, immersive care experiences that helped drive inbound leads.',
    image: pallatusImg,
    tags: ['Next.js 15', 'TypeScript', 'Localization', 'SEO', 'Multi-site'],
    regions: [
      { name: 'Arizona', url: 'https://www.pallatus-az.com/', title: 'Arizona Hospice & Palliative Care', blurb: '24/7 hospice and palliative care for families across Arizona — pain management, emotional support, and dignified care wherever patients call home.' },
      { name: 'Colorado', url: 'https://www.pallatus-co.com/', title: 'Colorado Hospice & Palliative Care', blurb: 'Compassionate hospice and palliative services across Colorado, focused on comfort, dignity, and support for patients and their families.' },
      { name: 'Fresno', url: 'https://www.pallatus-fre.com/', title: 'Fresno Hospice & Palliative Care', blurb: 'Localized care information for Fresno and the Central Valley — 24/7 hospice support delivered with warmth and respect.' },
      { name: 'Los Angeles', url: 'https://www.pallatus-la.com/', title: 'Los Angeles Hospice & Palliative Care', blurb: 'Hospice and palliative care for Los Angeles families — compassionate support wherever patients call home.' },
      { name: 'San Bernardino', url: 'https://www.pallatus-sb.com/', title: 'San Bernardino Hospice & Palliative Care', blurb: 'Serving San Bernardino County with 24/7 hospice and palliative care, pain management, and family-centered support.' },
      { name: 'San Diego', url: 'https://www.pallatus-sd.com/', title: 'San Diego Hospice & Palliative Care', blurb: 'Compassionate hospice and palliative care for San Diego — comfort and dignity for patients, guidance for families.' },
    ],
  },
]

export const skills = [
  {
    group: 'AI & Automation',
    items: ['Voice AI', 'RAG pipelines', 'LLM fine-tuning (LoRA/PEFT)', 'Model Context Protocol (MCP)', 'Prompt engineering', 'Make.com', 'Claude & Cursor workflows'],
  },
  {
    group: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'SQL / MS-SQL', 'C++', 'C#', 'C'],
  },
  {
    group: 'Frontend & Mobile',
    items: ['React', 'Next.js (App Router)', 'Tailwind CSS', 'Flutter (Web/Android)', 'BLoC'],
  },
  {
    group: 'Backend & Databases',
    items: ['Node.js', 'Django', 'Flask / Gunicorn', 'REST & GraphQL APIs', 'Prisma ORM', 'PostgreSQL', 'MongoDB', 'AWS DataStore'],
  },
  {
    group: 'Cloud & DevOps',
    items: ['AWS (Amplify, Cognito, S3, Lambda, AppSync)', 'Vercel', 'Docker', 'CI/CD (GitHub Actions, Jenkins)', 'Render'],
  },
  {
    group: 'Tools & Methods',
    items: ['Git & GitHub', 'Linux (Bash/Shell)', 'Agile (Scrum, SAFe)', 'Software Project Management', 'Client relations', 'Team mentoring'],
  },
]

export const languages = [
  { name: 'Urdu', level: 'Native' },
  { name: 'English', level: 'Proficient — C2' },
]
