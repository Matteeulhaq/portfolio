import truetoneImg from './assets/clients/truetone.png'
import pallatusImg from './assets/clients/pallatus-az.jpg'
import tetrisImg from './assets/projects/tetris.png'

export const profile = {
  name: 'Mattee ul haq Ghauri',
  role: 'AI Engineer @ WAYSEL',
  tagline: 'I build AI-native applications, backend systems, and modern web products.',
  location: 'Islamabad, Pakistan',
  email: 'matteeulhaq@gmail.com',
  phone: '+92 333 045 9018',
  linkedin: 'https://www.linkedin.com/in/mattee-ul-haq-ghauri',
  github: 'https://github.com/Matteeulhaq',
  huggingface: 'https://huggingface.co/matteeulhaq',
  bio: [
    'Computer Science graduate from FAST NUCES with hands-on experience across Voice AI automation, backend development, and project leadership. I currently train and mentor an intern at WAYSEL while shipping AI-assisted engineering workflows across multiple concurrent projects.',
    'I design and ship AI applications powered by Claude, Kimi, and modern LLMs — from retrieval pipelines and fine-tuned models to the APIs and interfaces that put them in front of users — with a long-term goal of moving into engineering management.',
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
      'Train and mentor an intern — guiding day-to-day tasks, code reviews, and skill development.',
      'Design and build AI-assisted engineering workflows and features using Claude and Cursor across multiple concurrent projects.',
      'Implement scalable backend features with Flutter and Node.js, integrated with AWS Amplify (Auth, API, Storage).',
      'Collaborate with cross-functional teams to translate product requirements into technical solutions and resolve production issues.',
    ],
  },
  {
    company: 'Vector AI',
    role: 'Automation Engineer & Project Lead',
    period: 'Jan 2025 — Jun 2026',
    location: 'Islamabad, Pakistan',
    points: [
      'Designed and deployed end-to-end Voice AI workflows handling context-aware conversations, reducing manual intervention in client communication pipelines.',
      'Delivered 4 voice calling agents to clients, maintaining and optimizing Make.com automation workflows across multiple third-party API integrations.',
      'QA\u2019d nearly 800 AI-generated lectures and helped resolve close to 1,400 bugs through detailed bug reports.',
      'Led a cross-functional engineering team — timelines, task delegation, and sprint priorities — and acted as the primary client liaison.',
    ],
  },
  {
    company: 'Prosilient Systems Inc.',
    role: 'Product & Customer Validation Intern',
    period: 'Jul 2024 — Aug 2024',
    location: 'Sunnyvale, CA (Remote)',
    points: [
      'Conducted customer validation through interviews with potential customers to gather insights on customer needs.',
      'Researched effective methods to calculate key product metrics and synthesized findings into meaningful data.',
      'Contributed analysis that supported company presentations and refined the product validation approach.',
    ],
  },
]

export const education = [
  {
    school: 'FAST National University of Computer & Emerging Sciences',
    degree: "Bachelor's in Computer Science",
    period: '2022 — 2026',
    location: 'Islamabad, Pakistan',
  },
  {
    school: 'Roots Millennium Schools, Flagship Campus',
    degree: 'GCE A Levels — Computer Science, Chemistry, Mathematics, Physics',
    period: '2019 — 2021',
    location: 'Islamabad, Pakistan',
  },
]

export const projects = [
  {
    title: 'Weather-Aware Truck Routing',
    kind: 'Full-Stack · Deployed',
    description:
      'A route planner that picks the safest option for truck drivers by scoring weather risk against load weight and travel time. Routes come from OpenRouteService with hourly Open-Meteo forecasts sampled at each checkpoint at the truck\u2019s estimated arrival time.',
    highlights: [
      'Custom risk engine with wind/rain/snow thresholds and load-weight escalation',
      'Corridor heatmap with a 48-hour forecast timeline slider — zero refetches',
      'Upstream caching with retry/backoff, Nominatim geocoding fallback, and hermetic API mocks so tests run in CI without keys',
      'Deployed on Render via blueprint with a responsive client layout',
    ],
    tech: ['React', 'Django', 'OpenRouteService', 'Open-Meteo', 'Leaflet', 'Render'],
    repo: 'https://github.com/Matteeulhaq/weather-aware-truck-routing',
    live: 'https://weather-aware-truck-routing-0i0q.onrender.com',
  },
  {
    title: 'Intellico — AI Dental Research Assistant',
    kind: 'AI / RAG Platform',
    description:
      'A full-stack AI research tool that ingests dental research PDFs and provides RAG-based Q&A, automatic summarisation, and Mermaid/Graphviz flowchart generation — scoped strictly to dentistry content.',
    highlights: [
      'Fine-tuned Qwen 2.5-1.5B on dental domain data; adapter hosted on Hugging Face',
      'Semantic search over chunked paper embeddings with BAAI/bge-small-en-v1.5 in MongoDB',
      'Two-layer keyword-based domain guardrail rejecting non-dentistry content at upload and per endpoint',
      'GPU memory management (CUDA cache clearing) for stable flowchart generation',
    ],
    tech: ['Python', 'Flask', 'Next.js', 'PyTorch', 'MongoDB', 'Hugging Face'],
    repo: 'https://github.com/Matteeulhaq/Intellico-App',
  },
  {
    title: 'CVAT — Per-Class Annotation Counts',
    kind: 'Open-Source Contribution',
    description:
      'Feature contribution to CVAT, the leading open-source data annotation platform (fork of cvat-ai/cvat). Built per-class annotation counts end to end, following upstream project conventions.',
    highlights: [
      'Backend endpoint GET /api/test/tasks/<id>/class-counts with optional group_by=shape_type breakdown',
      'Integrated through cvat-core and surfaced in cvat-ui as a bar-chart page with empty and error states',
      'Changelog.d entry and authentication evidence tests (401/403/200), with a scoped plan and Definition-of-Done criteria',
    ],
    tech: ['TypeScript', 'React', 'Django', 'Django REST Framework'],
    repo: 'https://github.com/Matteeulhaq/cvat/pull/1',
    repoLabel: 'Pull request ↗',
  },
  {
    title: 'Internal EHR Platform',
    kind: 'WAYSEL · Private',
    description:
      'Contributions to WAYSEL\u2019s internal electronic health records system — building and improving features across clinical data workflows for healthcare operations.',
    highlights: [
      'Feature development across patient-record workflows',
      'Backend services supporting clinical data integrity',
      'Collaborating on a production healthcare platform',
    ],
    tech: ['Python', 'Django', 'PostgreSQL', 'REST APIs'],
    repo: null,
    private: true,
  },
  {
    title: 'Tetris',
    kind: 'C++ · SFML · Coursework',
    description:
      'A complete Tetris clone built from scratch in C++ with SFML for the Programming Fundamentals course — sprite-based rendering, menu system, and persistent high scores.',
    highlights: [
      'All 7 tetromino pieces with pivot-based rotation, movement, and a next-3 piece queue',
      'Tiered line-clear scoring with difficulty levels and increasing fall speed',
      'Full game flow: main menu, level select, pause menu, game over, and high scores',
    ],
    tech: ['C++', 'SFML', 'File I/O', 'Game logic'],
    image: tetrisImg,
    repo: null,
  },
]

export const clientWork = [
  {
    title: 'TrueTone Painting',
    subtitle: 'Ottawa painting company — marketing site',
    role: 'Designed & delivered end-to-end · Ongoing support & maintenance',
    description:
      'A premium service-business website for an Ottawa painting company. Conversion-focused structure with service detail pages, a systematic process section, FAQ, and free-estimate calls to action throughout. I continue to provide ongoing support and updates after launch.',
    image: truetoneImg,
    url: 'https://www.truetonepaint.ca/',
    tags: ['Next.js', 'Tailwind CSS', 'SEO', 'Responsive'],
  },
  {
    title: 'Pallatus Health — Regional Network',
    subtitle: '6 localized hospice & palliative care sites',
    role: 'Designed & delivered all 6 regional sites',
    description:
      'A network of six region-specific websites for a hospice and palliative care provider. One shared design system, with localized copy, SEO metadata, and imagery tailored to each service area.',
    image: pallatusImg,
    tags: ['Next.js', 'Localization', 'SEO', 'Multi-site'],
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
  { group: 'AI & Automation', items: ['Voice AI', 'RAG pipelines', 'LLM fine-tuning', 'Prompt engineering', 'Make.com', 'Claude & Cursor workflows'] },
  { group: 'Languages', items: ['Python', 'C++', 'C#', 'SQL / MS-SQL', 'Dart', 'Assembly'] },
  { group: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'Flutter', 'Django', 'Flask', 'pandas', 'NumPy'] },
  { group: 'Cloud & DevOps', items: ['AWS Amplify', 'Docker', 'Jenkins', 'CI/CD pipelines', 'Render'] },
  { group: 'Tools', items: ['Git & GitHub', 'Linux (Bash/Shell)', 'MongoDB', 'PostgreSQL'] },
  { group: 'Methods', items: ['Agile (Scrum, SAFe)', 'Project management', 'Client relations', 'Team mentoring'] },
]

export const languages = [
  { name: 'Urdu', level: 'Native' },
  { name: 'English', level: 'Proficient — C2' },
]
