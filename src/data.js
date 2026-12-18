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
    'Computer Science graduate with hands-on experience building Voice AI automation, backend integrations, and internal CRM features. At WAYSEL, I grew from part-time backend developer to AI engineer, contributing to a Flutter/AWS EHR, Wayline CRM modules, and AI-assisted engineering workflows.',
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
      'Promoted from part-time backend developer to AI Engineer; built Flutter/Dart application features against GraphQL APIs.',
      'Contributed 100+ commits to a Flutter web/Android hospice EHR on AWS Amplify, spanning clinical workflows and OCR infrastructure.',
      'Integrated accounting, payroll, HR, and contracts into the Next.js/PostgreSQL Wayline CRM; initiated an MCP server for business data access.',
      'Established a staged Vercel release workflow and shipped patient-referral sites across six regions, plus CRM chat features.',
    ],
  },
  {
    company: 'Vector AI',
    role: 'Automation Engineer & Project Lead',
    period: 'Jan 2025 — Jun 2026',
    location: 'Islamabad, Pakistan',
    points: [
      'Designed and deployed context-aware Voice AI workflows to reduce manual intervention in client communication.',
      'Delivered four client voice agents, maintaining Make.com automations and third-party API integrations.',
      'QA\u2019d nearly 800 AI-generated lectures; detailed bug reports helped resolve close to 1,400 defects.',
      'Led engineering delivery by managing timelines, task delegation, and sprint priorities; served as the primary client liaison.',
    ],
  },
  {
    company: 'Prosilient Systems Inc.',
    role: 'Product & Customer Validation Intern',
    period: 'Jul 2024 — Aug 2024',
    location: 'Sunnyvale, CA (Remote)',
    points: [
      'Interviewed prospective customers to understand their needs and validate product assumptions.',
      'Researched key product metrics and effective ways to calculate them, then synthesized the findings into analysis.',
      'Contributed customer insights and analysis to company presentations, helping refine the product validation approach.',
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
      'A truck route planner combining live routing, weather forecasts, and load-aware risk scoring to help drivers compare safer routes.',
    highlights: [
      'Scores wind, rain, and snow risk along routes with checkpoint and forecast views',
      'Live demo deployed on Render',
    ],
    details: [
      'Upstream caching with retry/backoff, Nominatim geocoding fallback, and a map error boundary',
      'Hermetic upstream mocks keep CI tests independent of API keys',
      'Responsive client layout deployed with a Render blueprint',
    ],
    tech: ['React', 'Django', 'OpenRouteService', 'Open-Meteo', 'Render'],
    repo: 'https://github.com/Matteeulhaq/weather-aware-truck-routing',
    live: 'https://weather-aware-truck-routing-0i0q.onrender.com',
  },
  {
    title: 'Intellico — AI Dental Research Assistant',
    kind: 'AI / RAG Platform (2025)',
    description:
      'A dental research assistant for PDF question answering, summaries, and generated flowcharts.',
    highlights: [
      'Fine-tuned Qwen 2.5-1.5B with LoRA/PEFT; adapter published on Hugging Face',
      'RAG search over dental papers using BGE embeddings and MongoDB',
    ],
    details: [
      'Domain guardrails reject non-dentistry content; CUDA memory handling stabilizes inference',
      'Flask REST API with a Next.js/React frontend and Dockerized development setup',
    ],
    tech: ['Python', 'Flask/Gunicorn', 'Next.js 16', 'React 19', 'PyTorch', 'MongoDB', 'Docker'],
    repo: 'https://github.com/Matteeulhaq/Intellico-App',
  },
  {
    title: 'CVAT — Per-Class Annotation Counts',
    kind: 'Open-Source Contribution (2026)',
    description:
      'Open-source CVAT contribution adding per-class annotation counts from API to interface.',
    highlights: [
      'Added an authenticated API endpoint with optional shape-type grouping',
      'Connected the endpoint to a chart view with empty and error states',
    ],
    details: [
      'Added a changelog entry and authentication tests covering 401, 403, and 200 responses',
      'Implemented in a fork of the CVAT repository; pull request is public',
    ],
    tech: ['TypeScript', 'React', 'Django', 'Django REST Framework'],
    repo: 'https://github.com/Matteeulhaq/cvat/pull/1',
    repoLabel: 'Pull request ↗',
  },
  {
    title: 'Wayline — Internal CRM & Books Integration',
    kind: 'WAYSEL · Private',
    description:
      'Connected finance, HR, and legal tools to WAYSEL\u2019s internal CRM and improved its release workflow.',
    highlights: [
      'Integrated accounting, payroll, HR, and contracts into a Next.js/PostgreSQL CRM',
      'Set up staged Vercel previews and initiated MCP access to business data',
    ],
    details: [
      'Built journal-based books for Pakistan and US entities, HR leave and payslips, and a contracts register',
      'Introduced PR-gated previews with CI typechecks and a shared QA environment',
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Vercel', 'CI/CD', 'MCP'],
    repo: null,
    private: true,
  },
  {
    title: 'Internal EHR Platform',
    kind: 'WAYSEL · Private',
    description:
      'Flutter web/Android hospice EHR on AWS Amplify, with 100+ production commits across clinical workflows and OCR infrastructure.',
    highlights: [
      'Built workflows involving PHI with the platform\u2019s HIPAA requirements in mind',
      'Developed Flutter features with BLoC, GraphQL, and AWS DataStore',
    ],
    details: [
      'Resolved CloudFormation stack failures by deploying OCR resources incrementally across sandbox and branch environments',
      'Documented the deployment approach for teammates and AI coding tools',
      'Mentored an intern researching practical AI uses in the EHR',
    ],
    tech: ['Flutter', 'Dart', 'AWS Amplify', 'GraphQL', 'BLoC', 'HIPAA & PHI'],
    repo: null,
    private: true,
  },
  {
    title: 'Tetris',
    kind: 'C++ · Coursework (Nov 2022)',
    description:
      'A C++ Tetris game built from scratch, with persistent high scores and increasing difficulty.',
    highlights: [
      'Seven tetrominoes with rotation, movement, and a next-piece queue',
      'Menu, pause, scoring, and difficulty progression',
    ],
    details: ['Persistent high scores implemented with file I/O'],
    tech: ['C++', 'SFML', 'File I/O', 'Recursion'],
    image: tetrisImg,
    repo: null,
  },
]

export const clientWork = [
  {
    title: 'TrueTone Paint',
    subtitle: 'Ottawa painting company',
    role: 'End-to-end build · ongoing support',
    description:
      'Lead-capture and booking site with validated estimate forms.',
    image: truetoneImg,
    url: 'https://www.truetonepaint.ca/',
    tags: ['Next.js 14', 'PostgreSQL', 'Prisma', 'zod', 'Tailwind CSS'],
  },
  {
    title: 'Pallatus Health — Regional Network',
    subtitle: 'Six localized hospice & palliative care sites',
    role: 'Shipped all 6 regional sites (Next.js 15 App Router, TypeScript)',
    description:
      'Regional patient-referral experiences tailored to six markets.',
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
    items: ['Voice AI', 'RAG', 'LoRA/PEFT', 'MCP', 'Make.com', 'Prompt engineering', 'Claude & Cursor'],
  },
  {
    group: 'Languages & App Development',
    items: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'SQL', 'C++', 'C#', 'React', 'Next.js', 'Tailwind CSS', 'Flutter', 'BLoC'],
  },
  {
    group: 'Backend, Cloud & Data',
    items: ['Node.js', 'Django', 'Flask', 'REST & GraphQL', 'Prisma', 'PostgreSQL', 'MongoDB', 'AWS Amplify / AppSync / Cognito / S3', 'Vercel', 'Docker', 'CI/CD', 'Git'],
  },
  {
    group: 'Healthcare & Delivery',
    items: ['EHR workflows', 'HIPAA requirements', 'PHI handling', 'Hospice management', 'Agile', 'Project management', 'Client relations', 'Team mentoring'],
  },
]

export const languages = [
  { name: 'Urdu', level: 'Native' },
  { name: 'English', level: 'Proficient — C2' },
]
