export interface ProfileInfo {
  name: string;
  role: string;
  headline: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  linkedIn: string;
  linkedInUrl: string;
  github: string;
  githubUrl: string;
  whatsAppUrl: string;
  resumeUrl: string;
  bio: string;
  badges: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details?: string;
}

export type SkillProficiencyStatus = 'Comfortable Using' | 'Currently Learning' | 'Interested in Exploring';

export interface CategorizedSkill {
  name: string;
  status: SkillProficiencyStatus;
  note?: string;
}

export interface SkillCategoryGroup {
  category: string;
  description: string;
  skills: CategorizedSkill[];
}

export type ProjectStatus = 'Completed' | 'In Development' | 'Prototype' | 'Research / Exploration' | 'Completed Project';

export interface Project {
  title: string;
  category: string;
  problem: string;
  description: string;
  status: ProjectStatus;
  techStack: string[];
  keyLearnings: string;
  githubUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
}

export interface Internship {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface CertificateFile {
  label: string;
  url: string;
  isImage?: boolean;
}

export interface Certification {
  title: string;
  provider: string;
  details?: string;
  certificateUrls?: CertificateFile[];
}

export interface Achievement {
  title: string;
  description: string;
  badge?: string;
}

export interface RoadmapItem {
  phase: 'NOW' | 'NEXT' | 'FUTURE DIRECTION';
  title: string;
  description: string;
  focusPoints: string[];
}

export interface VentureCard {
  id: string;
  title: string;
  summary: string;
  icon: string;
  actionCategory: string;
  actionLabel: string;
}

/* -------------------------------------------------------------
   LIVE PROJECT URLS
   ------------------------------------------------------------- */
// REPLACE_WITH_AI_EXAM_GUARDIAN_URL
export const AI_EXAM_GUARDIAN_DEMO_URL = 'https://ai-exam-guardian-placeholder.vercel.app';

export const AI_JOB_PORTAL_DEMO_URL = 'https://ai-job-portal-p4ra.vercel.app/';

// REPLACE_WITH_FUELGUARD_URL
export const FUELGUARD_DEMO_URL = 'https://github.com/BharathS-prog';

/* -------------------------------------------------------------
   CONTACT INQUIRY CATEGORIES
   ------------------------------------------------------------- */
export const CONTACT_REASONS = [
  'Build an AI / SaaS Product with Vyraxon',
  'Enterprise Collaboration / Partnership',
  'Investment & Startup Inquiry',
  'General Tech Consultation'
] as const;

export const DEFAULT_CONTACT_REASON = CONTACT_REASONS[0];

export const profileInfo: ProfileInfo = {
  name: 'Bharath S',
  role: 'Founder @ Vyraxon • AI & DS',
  headline: 'Building Production AI Systems & Autonomous Software.',
  tagline: "I'm Bharath S — Founder of Vyraxon and B.Tech Artificial Intelligence & Data Science student. I architect full-stack AI applications, computer vision pipelines, and enterprise SaaS tools that solve real operational bottlenecks.",
  location: 'Kallakurichi / Salem, Tamil Nadu, India',
  phone: '+91 6379639596',
  email: 'vells0659@gmail.com',
  linkedIn: 'linkedin.com/in/s-bharath',
  linkedInUrl: 'https://www.linkedin.com/in/s-bharath',
  github: 'github.com/BharathS-prog',
  githubUrl: 'https://github.com/BharathS-prog',
  whatsAppUrl: 'https://wa.me/916379639596?text=Hi%20Bharath,%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20connect!',
  resumeUrl: '/assets/resume-bharath.pdf',
  badges: [
    'Founder & CEO @ Vyraxon',
    'AI & SaaS Architect',
    'B.Tech AI & DS'
  ],
  bio: 'Founder and CEO of Vyraxon, an AI and SaaS company building production-grade intelligent software. Alongside running Vyraxon, I am pursuing a B.Tech in Artificial Intelligence & Data Science at AVS Engineering College, Salem (CGPA: 8.00 / 10.00). I design full-stack AI applications, computer vision pipelines, and enterprise SaaS tools that remove real operational bottlenecks.'
};

export const educationList: Education[] = [
  {
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    institution: 'AVS Engineering College, Salem, India',
    period: '2024 – 2028',
    score: 'CGPA: 8.00 / 10.00',
    details: 'Core coursework in Artificial Intelligence, Machine Learning, Data Structures, Design & Analysis of Algorithms, and Database Management Systems.'
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Govt Boys Higher Secondary School, Tamil Nadu, India',
    period: '2022 – 2024',
    score: 'Percentage: 60.8%',
    details: 'Mathematics, Computer Science, Physics, and Chemistry foundation.'
  }
];

export const skillCategoriesData: SkillCategoryGroup[] = [
  {
    category: 'AI & Machine Learning',
    description: 'Model building, vision pipelines, and intelligent agent interfaces',
    skills: [
      { name: 'Computer Vision (OpenCV)', status: 'Comfortable Using', note: 'Video stream processing & landmark tracking' },
      { name: 'Machine Learning (Scikit-Learn)', status: 'Comfortable Using', note: 'Supervised algorithms & data preprocessing' },
      { name: 'Deep Learning (TensorFlow/Keras)', status: 'Comfortable Using', note: 'CNN architectures & classification' },
      { name: 'Generative AI & LLM Prompting', status: 'Comfortable Using', note: 'Prompt engineering, function calling & RAG concepts' },
      { name: 'Intelligent AI Agents', status: 'Currently Learning', note: 'Autonomous workflows & tool orchestration' }
    ]
  },
  {
    category: 'Programming & Languages',
    description: 'Core languages used across software and algorithmic projects',
    skills: [
      { name: 'Python', status: 'Comfortable Using', note: 'Primary language for AI/ML pipelines and backend APIs' },
      { name: 'TypeScript / JavaScript', status: 'Comfortable Using', note: 'Modern web frontend application development' },
      { name: 'C / C++', status: 'Comfortable Using', note: 'Academic foundation in memory and algorithms' },
      { name: 'HTML5 & CSS3', status: 'Comfortable Using', note: 'Semantic structure and modern responsive styling' }
    ]
  },
  {
    category: 'Web & API Development',
    description: 'Frameworks and backends for deploying interactive software',
    skills: [
      { name: 'Next.js & React.js', status: 'Comfortable Using', note: 'Component-driven, production web applications' },
      { name: 'FastAPI', status: 'Comfortable Using', note: 'High-performance async REST APIs for ML inference' },
      { name: 'Flask', status: 'Comfortable Using', note: 'Microservices and rapid prototype backends' },
      { name: 'Node.js', status: 'Currently Learning', note: 'Full-stack server runtime architecture' },
      { name: 'SQLite', status: 'Comfortable Using', note: 'Relational data persistence for prototypes' }
    ]
  },
  {
    category: 'Data Science & Analytics',
    description: 'Data exploration, feature engineering, and reporting',
    skills: [
      { name: 'Pandas & NumPy', status: 'Comfortable Using', note: 'Data manipulation, transformation & analysis' },
      { name: 'Power BI', status: 'Comfortable Using', note: 'Interactive business intelligence dashboards' },
      { name: 'Data Visualization (Matplotlib/Seaborn)', status: 'Comfortable Using', note: 'Exploratory visual data inspection' },
      { name: 'Vector Databases', status: 'Currently Learning', note: 'Embeddings indexing for semantic retrieval' }
    ]
  },
  {
    category: 'Cloud, IoT & Applied Prototyping',
    description: 'Bridging physical sensor telemetry with shipped cloud software',
    skills: [
      { name: 'Vercel Deployment', status: 'Comfortable Using', note: 'Shipping production Next.js applications' },
      { name: 'IoT Sensor Integration', status: 'Comfortable Using', note: 'Reading sensor feeds for alert systems' },
      { name: 'Embedded Prototyping', status: 'Currently Learning', note: 'Telemetry pipelines & threshold logic' },
      { name: 'Real-time Streaming Logic', status: 'Comfortable Using', note: 'Processing live camera & sensor streams' }
    ]
  }
];

export const projectList: Project[] = [
  {
    title: 'AI Exam & Office Guardian',
    category: 'Computer Vision • Proctoring SaaS',
    status: 'Completed',
    problem: 'Exam cheating and workplace distraction supervision often require manual proctoring or invasive, costly third-party systems.',
    description: 'Real-time AI proctoring and workplace supervision system using computer vision (multi-person detection, gaze/head-pose tracking, mobile phone detection) with a FastAPI/Next.js dashboard and automated incident logging.',
    techStack: ['Python', 'OpenCV', 'FastAPI', 'Next.js', 'SQLite'],
    keyLearnings: 'Calibrating head-pose thresholds, maintaining low-latency inference on continuous video frames, and designing a structured incident log.',
    githubUrl: 'https://github.com/BharathS-prog',
    demoUrl: AI_EXAM_GUARDIAN_DEMO_URL,
    demoLabel: 'Live Demo'
  },
  {
    title: 'AI Job Provided Portal',
    category: 'AI Matching • Talent Platform',
    status: 'Completed',
    problem: 'Fragmented job discovery and manual resume-to-role matching slow down hiring and candidate placement.',
    description: 'An intelligent AI-powered job portal and talent matching platform connecting job seekers with relevant opportunities through automated screening, structured role filtering, and streamlined application workflows.',
    techStack: ['Next.js', 'React', 'TypeScript', 'AI Matching', 'Vercel'],
    keyLearnings: 'Structuring role metadata for automated matching, building fast filter flows, and deploying a production Next.js app on Vercel.',
    githubUrl: 'https://github.com/BharathS-prog',
    demoUrl: AI_JOB_PORTAL_DEMO_URL,
    demoLabel: 'Live Demo'
  },
  {
    title: 'FuelGuard AI',
    category: 'IoT Telemetry • Anomaly Detection',
    status: 'Completed',
    problem: 'Undetected fuel pilferage, unexpected drainage, and hazardous tank fluctuations in transport and generator operations.',
    description: 'IoT and AI telemetry platform combining real-time sensor analytics with anomaly detection algorithms to prevent fuel pilferage, monitor tank drain rates, and deliver instant voice/dashboard risk alerts.',
    techStack: ['Python', 'Node.js', 'IoT Sensors', 'Gemini AI', 'Anomaly Detection'],
    keyLearnings: 'Filtering noisy raw sensor readings, establishing dynamic threshold baselines, and modeling drain-rate anomalies over time.',
    githubUrl: 'https://github.com/BharathS-prog',
    demoUrl: FUELGUARD_DEMO_URL,
    demoLabel: 'Live Demo / Architecture'
  },
  {
    title: 'NeuroSign v2.0',
    category: 'Computer Vision • Accessibility',
    status: 'Completed',
    problem: 'Communication barriers between individuals using sign language and people unfamiliar with ASL gestures.',
    description: 'Real-time American Sign Language (ASL) computer vision translation system converting hand landmarks into live speech output.',
    techStack: ['Python', 'Flask', 'TensorFlow', 'OpenCV', 'pyttsx3'],
    keyLearnings: 'Preprocessing hand landmark coordinate vectors, handling varying lighting conditions, and synchronizing offline audio speech synthesis.',
    githubUrl: 'https://github.com/BharathS-prog'
  },
  {
    title: 'Voice2Blueprint AI',
    category: 'Generative AI • Spatial Design',
    status: 'In Development',
    problem: 'Translating spoken user requirements into detailed architectural schemas and spatial layouts is slow and error-prone.',
    description: 'Generative AI system converting voice briefings into structured architectural requirements and 3D spatial floor-plan layouts.',
    techStack: ['Python', 'Whisper API', 'LLM Pipelines', 'React.js', 'Three.js / WebGL'],
    keyLearnings: 'Handling audio transcription errors, constraining LLM outputs to rigid schema structures, and mapping spoken intent to spatial artifacts.',
    githubUrl: 'https://github.com/BharathS-prog'
  }
];

export const ventureCards: VentureCard[] = [
  {
    id: 'b2b-automation',
    title: 'B2B AI Automation',
    summary: 'Vyraxon designs AI supervision, monitoring, and workflow automation systems that replace manual checks with reliable, auditable software.',
    icon: 'Cpu',
    actionCategory: 'Build an AI / SaaS Product with Vyraxon',
    actionLabel: 'Scope an automation project'
  },
  {
    id: 'custom-saas',
    title: 'Custom SaaS Development',
    summary: 'End-to-end product engineering — from FastAPI/Next.js architecture to dashboards, billing-ready workflows, and deployment on Vercel.',
    icon: 'Layers',
    actionCategory: 'Build an AI / SaaS Product with Vyraxon',
    actionLabel: 'Build a SaaS product'
  },
  {
    id: 'enterprise',
    title: 'Enterprise Collaborations',
    summary: 'Pilot programmes and integrations for teams that need computer vision, telemetry analytics, or AI matching inside existing operations.',
    icon: 'Building2',
    actionCategory: 'Enterprise Collaboration / Partnership',
    actionLabel: 'Discuss an enterprise pilot'
  },
  {
    id: 'rnd',
    title: 'R&D & Investment Partnerships',
    summary: 'Vyraxon partners with research groups, domain experts, and investors to validate and scale applied AI products with real market pull.',
    icon: 'Handshake',
    actionCategory: 'Investment & Startup Inquiry',
    actionLabel: 'Explore a partnership'
  }
];

export const partnershipTopics = [
  'B2B AI automation & operational supervision systems',
  'Custom SaaS product design, build, and deployment',
  'Enterprise pilots for computer vision & IoT telemetry',
  'AI talent matching and workflow integrations',
  'Applied R&D partnerships with academic & industry labs',
  'Strategic investment and startup collaborations',
  'Technical consulting on production AI architecture'
];

export const roadmapItems: RoadmapItem[] = [
  {
    phase: 'NOW',
    title: 'Shipping Vyraxon Products',
    description: 'Running Vyraxon as Founder & CEO while completing B.Tech AI & Data Science — shipping production AI products and onboarding early B2B users.',
    focusPoints: [
      'Live products: AI Exam & Office Guardian, AI Job Portal, FuelGuard AI, NeuroSign',
      'Hardening FastAPI, Next.js and computer-vision pipelines for production use',
      'Scoping automation and SaaS engagements with early enterprise partners'
    ]
  },
  {
    phase: 'NEXT',
    title: 'Vyraxon Ventures & Enterprise Scale',
    description: 'Expanding Vyraxon from project-based builds into recurring SaaS subscriptions and enterprise licensing across India and remote markets.',
    focusPoints: [
      'Launching Voice2Blueprint AI and autonomous software modules',
      'Enterprise collaboration and pilot deployments for B2B automation',
      'Building a small core team for product engineering and customer success'
    ]
  },
  {
    phase: 'FUTURE DIRECTION',
    title: 'Enterprise AI Company & R&D Lab',
    description: 'Growing Vyraxon into a recognised AI and SaaS company with its own research arm for computer vision, agentic workflows, and applied data science.',
    focusPoints: [
      'A platform suite of autonomous business software products',
      'R&D partnerships with universities and industry labs',
      'Mentoring student builders while scaling a sustainable AI company'
    ]
  }
];

export const internships: Internship[] = [
  {
    company: 'Imagecon Technologies',
    role: 'Data Science Intern',
    period: 'June 2025 – July 2025',
    description: 'Worked on real-world datasets to build predictive models, clean and prepare structured data, and create interactive visualizations. Gained solid experience with Pandas, NumPy, Scikit-Learn, and Python-based data pipelines.'
  }
];

export const certifications: Certification[] = [
  {
    title: 'Generative AI & Artificial Intelligence Foundations',
    provider: 'IBM SkillsBuild',
    details: 'Acquired certifications in foundational Artificial Intelligence concepts, Prompt Engineering techniques, and ethical AI development guidelines.',
    certificateUrls: [
      { label: 'Intro to Generative AI', url: '/assets/cert-intro-gen-ai.pdf' },
      { label: 'Intro to AI', url: '/assets/cert-intro-ai.pdf' }
    ]
  },
  {
    title: 'Power BI Data Analyst Certification',
    provider: 'Gen AI Networks',
    details: 'Learned data modeling, DAX queries, and dashboard design. Built comprehensive analytical reports for business intelligence workflows.',
    certificateUrls: [
      { label: 'Power BI for Data Analytics - Part 1', url: 'https://drive.google.com/uc?export=download&id=10PceLwgTQolKAfFkqGs6FAAf3uSU7Yfo' },
      { label: 'Power BI for Data Analytics - Part 2', url: 'https://drive.google.com/uc?export=download&id=1ryr_U-3_zTE6g-ZYoAXL5FcR7XLUBK99' }
    ]
  },
  {
    title: 'Honours Diploma in Computer Applications (HDCA)',
    provider: 'CSC (Computer Software College)',
    details: 'Completed standard curriculum covering office automation tools, database essentials, and basic programming concepts.',
    certificateUrls: [
      { label: 'Higher Diploma in Computer Applications', url: 'https://drive.google.com/uc?export=download&id=16-AYxEHP8omClw1ZIHeOUn1FIW6wSenE' }
    ]
  }
];

export const achievementsList: Achievement[] = [
  {
    title: '100% Attendance Record',
    description: 'Maintained a perfect attendance record from Semester 1 to Semester 4 at AVS Engineering College.',
    badge: 'Reliability'
  },
  {
    title: 'Technical Symposium Presentation',
    description: 'Presented a technical paper on the deployment of Generative AI in education at a state-level college technical symposium.',
    badge: 'Public Speaking'
  },
  {
    title: 'Future Tech & Engineering Workshops',
    description: "Active participant in engineering workshops on 'AI in Future Technologies' and 'Cybersecurity Essentials'.",
    badge: 'Continuous Learning'
  }
];
