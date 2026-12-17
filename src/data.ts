export interface ProfileInfo {
  name: string;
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
  problem: string;
  description: string;
  status: ProjectStatus;
  techStack: string[];
  keyLearnings?: string;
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

// REPLACE_WITH_AI_EXAM_GUARDIAN_URL: paste the final deployed Vercel URL here before deploying.
const AI_EXAM_GUARDIAN_URL = 'https://ai-exam-guardian-placeholder.vercel.app';

export const contactReasons = [
  'Build an AI / SaaS Product with Vyraxon',
  'Enterprise Collaboration / Partnership',
  'Investment & Startup Inquiry',
  'General Tech Consultation',
] as const;

export const profileInfo: ProfileInfo = {
  name: 'Bharath S',
  headline: 'Building Production AI Systems & Autonomous Software.',
  tagline:
    "I'm Bharath S — Founder of Vyraxon and B.Tech Artificial Intelligence & Data Science student. I architect full-stack AI applications, computer vision pipelines, and enterprise SaaS tools that solve real operational bottlenecks.",
  location: 'Kallakurichi / Salem, Tamil Nadu, India',
  phone: '+91 6379639596',
  email: 'vells0659@gmail.com',
  linkedIn: 'linkedin.com/in/s-bharath',
  linkedInUrl: 'https://www.linkedin.com/in/s-bharath',
  github: 'github.com/BharathS-prog',
  githubUrl: 'https://github.com/BharathS-prog',
  whatsAppUrl:
    'https://wa.me/916379639596?text=Hi%20Bharath,%20I%20viewed%20the%20Vyraxon%20portfolio%20and%20would%20like%20to%20connect!',
  resumeUrl: '/assets/resume-bharath.pdf',
  badges: ['Founder & CEO @ Vyraxon', 'AI & SaaS Architect', 'B.Tech AI & DS', 'Generative AI Intern @ Neural GenAI Networks'],
  bio: "Founder & CEO of Vyraxon, an AI and SaaS company building production AI systems and autonomous software. Alongside Vyraxon, I'm pursuing a B.Tech in Artificial Intelligence & Data Science at AVS Engineering College, Salem (CGPA: 8.00 / 10.00).",
};

export const educationList: Education[] = [
  {
    degree: 'B.Tech in Artificial Intelligence & Data Science',
    institution: 'AVS Engineering College, Salem, India',
    period: '2024 – 2028',
    score: 'CGPA: 8.00 / 10.00',
    details:
      'Core coursework in Artificial Intelligence, Machine Learning, Data Structures, Design & Analysis of Algorithms, and Database Management Systems.',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Govt Boys Higher Secondary School, Tamil Nadu, India',
    period: '2022 – 2024',
    score: 'Percentage: 60.8%',
    details: 'Mathematics, Computer Science, Physics, and Chemistry foundation.',
  },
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
      { name: 'Intelligent AI Agents', status: 'Currently Learning', note: 'Autonomous workflows & tool orchestration' },
    ],
  },
  {
    category: 'Programming & Languages',
    description: 'Core languages used across software and algorithmic projects',
    skills: [
      { name: 'Python', status: 'Comfortable Using', note: 'Primary language for AI/ML pipelines and backend APIs' },
      { name: 'C / C++', status: 'Comfortable Using', note: 'Academic foundation in memory and algorithms' },
      { name: 'HTML5 & CSS3', status: 'Comfortable Using', note: 'Semantic structure and modern responsive styling' },
      { name: 'TypeScript / JavaScript', status: 'Comfortable Using', note: 'Modern web frontend application development' },
    ],
  },
  {
    category: 'Web & API Development',
    description: 'Frameworks and backends for deploying interactive software',
    skills: [
      { name: 'FastAPI', status: 'Comfortable Using', note: 'High-performance async REST APIs for ML inference' },
      { name: 'Flask', status: 'Comfortable Using', note: 'Microservices and rapid prototype backends' },
      { name: 'React.js / Next.js', status: 'Comfortable Using', note: 'Component-driven web applications' },
      { name: 'SQLite', status: 'Comfortable Using', note: 'Relational data persistence for prototypes' },
      { name: 'Node.js', status: 'Currently Learning', note: 'Full-stack server runtime architecture' },
    ],
  },
  {
    category: 'Data Science & Analytics',
    description: 'Data exploration, feature engineering, and reporting',
    skills: [
      { name: 'Pandas & NumPy', status: 'Comfortable Using', note: 'Data manipulation, transformation & analysis' },
      { name: 'Power BI', status: 'Comfortable Using', note: 'Interactive business intelligence dashboards' },
      { name: 'Data Visualization (Matplotlib/Seaborn)', status: 'Comfortable Using', note: 'Exploratory visual data inspection' },
      { name: 'Vector Databases', status: 'Interested in Exploring', note: 'Embeddings indexing for semantic retrieval' },
    ],
  },
  {
    category: 'Hardware & Applied Prototyping',
    description: 'Bridging physical sensor telemetry with software intelligence',
    skills: [
      { name: 'IoT Sensor Integration', status: 'Comfortable Using', note: 'Reading sensor feeds for alert systems' },
      { name: 'Embedded Prototyping', status: 'Currently Learning', note: 'Telemetry pipelines & threshold logic' },
      { name: 'Real-time Streaming Logic', status: 'Comfortable Using', note: 'Processing live camera & sensor streams' },
    ],
  },
];

export const projectList: Project[] = [
  {
    title: 'AI Exam & Office Guardian',
    status: 'Completed',
    problem:
      'Exam cheating and workplace distraction supervision often require manual proctoring or invasive, costly third-party systems.',
    description:
      'Real-time AI proctoring and workplace supervision system using computer vision (multi-person detection, gaze/head-pose tracking, mobile phone detection) with a FastAPI/Next.js dashboard and automated incident logging.',
    techStack: ['Python', 'OpenCV', 'FastAPI', 'Next.js', 'SQLite'],
    keyLearnings:
      'Calibrating head-pose thresholds, keeping inference low-latency on continuous video frames, and designing a structured violation log.',
    githubUrl: 'https://github.com/BharathS-prog',
    // REPLACE_WITH_AI_EXAM_GUARDIAN_URL
    demoUrl: AI_EXAM_GUARDIAN_URL,
    demoLabel: 'Live Demo',
  },
  {
    title: 'AI Job Provided Portal',
    status: 'Completed',
    problem:
      'Fragmented job discovery and manual resume-to-role matching slow down hiring and candidate placement.',
    description:
      'An intelligent AI-powered job portal and talent matching platform connecting job seekers with relevant opportunities through automated screening, structured role filtering, and streamlined application workflows.',
    techStack: ['Next.js', 'React', 'TypeScript', 'AI Matching', 'Vercel'],
    demoUrl: 'https://ai-job-portal-p4ra.vercel.app/',
    demoLabel: 'Live Demo',
  },
  {
    title: 'FuelGuard AI',
    status: 'Completed',
    problem:
      'Undetected fuel pilferage, unexpected drain rates, and hazardous tank fluctuations in transport and generator operations.',
    description:
      'IoT and AI telemetry platform combining real-time sensor analytics with anomaly detection algorithms to prevent fuel pilferage, monitor tank drain rates, and deliver instant voice/dashboard risk alerts.',
    techStack: ['Python', 'Node.js', 'IoT Sensors', 'Gemini AI', 'Anomaly Detection'],
    keyLearnings:
      'Filtering noisy raw sensor readings, establishing dynamic threshold baselines, and modeling drain-rate anomalies over time.',
    githubUrl: 'https://github.com/BharathS-prog',
    demoUrl: 'https://github.com/BharathS-prog',
    demoLabel: 'Live Demo / Architecture',
  },
  {
    title: 'NeuroSign v2.0',
    status: 'Completed',
    problem:
      'Communication barriers between individuals using sign language and people unfamiliar with ASL gestures.',
    description:
      'Real-time American Sign Language (ASL) computer vision translation system converting hand landmarks into live speech output.',
    techStack: ['Python', 'Flask', 'TensorFlow', 'OpenCV', 'pyttsx3'],
    keyLearnings:
      'Preprocessing hand landmark coordinate vectors, handling varying lighting conditions, and synchronizing offline audio speech synthesis.',
    githubUrl: 'https://github.com/BharathS-prog',
  },
  {
    title: 'Voice2Blueprint AI',
    status: 'In Development',
    problem:
      'Translating spoken client requirements into detailed software architecture and spatial layouts is slow and manual.',
    description:
      'Generative AI system converting voice briefings into structured architectural requirements and 3D spatial floor-plan layouts.',
    techStack: ['Python', 'Whisper API', 'LLM Pipelines', 'React.js'],
    keyLearnings:
      'Handling audio transcription errors, constraining LLM outputs to rigid schema structures, and mapping user intent to technical artifacts.',
    githubUrl: 'https://github.com/BharathS-prog',
  },
];

export const entrepreneurshipCards = [
  {
    id: 'b2b-ai-automation',
    title: 'B2B AI Automation',
    summary:
      'Vyraxon designs and ships AI automation systems that remove manual bottlenecks in operations, compliance, supervision, and reporting.',
    icon: 'Bot',
    actionCategory: contactReasons[0],
  },
  {
    id: 'custom-saas',
    title: 'Custom SaaS Development',
    summary:
      'End-to-end product engineering — from discovery and architecture to deployment on modern web and AI infrastructure.',
    icon: 'Layers',
    actionCategory: contactReasons[0],
  },
  {
    id: 'enterprise-collaborations',
    title: 'Enterprise Collaborations',
    summary:
      'Vyraxon partners with established companies to integrate computer vision, LLM workflows, and analytics into existing systems.',
    icon: 'Building2',
    actionCategory: contactReasons[1],
  },
  {
    id: 'rnd-partnerships',
    title: 'R&D Partnerships',
    summary:
      'Joint research and pilot programs that turn emerging AI capabilities into validated, production-ready products.',
    icon: 'FlaskConical',
    actionCategory: contactReasons[1],
  },
];

export const partnershipTopics = [
  'B2B AI automation for operational bottlenecks',
  'Custom SaaS products built for your workflow',
  'Enterprise pilots and system integrations',
  'Applied R&D in computer vision and generative AI',
  'Strategic partnerships and distribution',
  'Investment and startup conversations',
];

export const roadmapItems: RoadmapItem[] = [
  {
    phase: 'NOW',
    title: "Shipping Vyraxon's Production Products",
    description:
      'Running Vyraxon day to day: leading product architecture, deploying AI systems to production, and turning real operational bottlenecks into shipped software.',
    focusPoints: [
      'Operating live products: AI Exam & Office Guardian, AI Job Provided Portal, FuelGuard AI',
      'Hardening computer vision, FastAPI, and Next.js delivery pipelines',
      'Running discovery with businesses to scope high-value AI automation',
    ],
  },
  {
    phase: 'NEXT',
    title: 'Enterprise Pilots & Strategic Partnerships',
    description:
      'Expanding Vyraxon into enterprise accounts through paid pilots, long-term collaborations, and joint R&D programs.',
    focusPoints: [
      'Signing B2B AI automation and custom SaaS engagements',
      'Running enterprise collaboration pilots with measurable outcomes',
      'Building R&D partnerships in computer vision and generative AI',
    ],
  },
  {
    phase: 'FUTURE DIRECTION',
    title: 'A Category-Defining AI & SaaS Company',
    description:
      'Growing Vyraxon into a durable AI and SaaS company with a portfolio of autonomous software products and enterprise partnerships.',
    focusPoints: [
      'Scaling autonomous AI products across new industries',
      'Building a product and research team under Vyraxon',
      'Creating measurable, lasting value for enterprise customers',
    ],
  },
];

export const internships: Internship[] = [
  {
    company: 'Neural GenAI Networks',
    role: 'Generative AI Intern',
    period: '2026',
    description:
      'Built and fine-tuned LLM workflows, RAG pipelines, and generative AI automation solutions for production applications.',
  },
  {
    company: 'Imagecon Technologies',
    role: 'Data Science Intern',
    period: 'June 2025 - July 2025',
    description:
      'Worked on real-world datasets to build predictive models, clean and prepare structured data, and create interactive visualizations. Gained solid experience with Pandas, NumPy, Scikit-Learn, and Python-based data pipelines.',
  },
];

export const certifications: Certification[] = [
  {
    title: 'Generative AI & Artificial Intelligence Foundations',
    provider: 'IBM SkillsBuild',
    details:
      'Acquired certifications in foundational Artificial Intelligence concepts, Prompt Engineering techniques, and ethical AI development guidelines.',
    certificateUrls: [
      { label: 'Intro to Generative AI', url: '/assets/cert-intro-gen-ai.pdf' },
      { label: 'Intro to AI', url: '/assets/cert-intro-ai.pdf' },
    ],
  },
  {
    title: 'Power BI Data Analyst Certification',
    provider: 'Gen AI Networks',
    details:
      'Learned data modeling, DAX queries, and dashboard design. Built comprehensive analytical reports for business intelligence workflows.',
    certificateUrls: [
      { label: 'Power BI for Data Analytics - Part 1', url: 'https://drive.google.com/uc?export=download&id=10PceLwgTQolKAfFkqGs6FAAf3uSU7Yfo' },
      { label: 'Power BI for Data Analytics - Part 2', url: 'https://drive.google.com/uc?export=download&id=1ryr_U-3_zTE6g-ZYoAXL5FcR7XLUBK99' },
    ],
  },
  {
    title: 'Honours Diploma in Computer Applications (HDCA)',
    provider: 'CSC (Computer Software College)',
    details:
      'Completed standard curriculum covering office automation tools, database essentials, and basic programming concepts.',
    certificateUrls: [
      { label: 'Higher Diploma in Computer Applications', url: 'https://drive.google.com/uc?export=download&id=16-AYxEHP8omClw1ZIHeOUn1FIW6wSenE' },
    ],
  },
];

export const achievementsList: Achievement[] = [
  {
    title: '100% Attendance Record',
    description:
      'Maintained a perfect attendance record from Semester 1 to Semester 4 at AVS Engineering College, demonstrating strong commitment and reliability.',
    badge: 'Reliability',
  },
  {
    title: 'Technical Symposium Presentation',
    description:
      'Successfully presented a technical paper on the deployment of Generative AI in education at a state-level college technical symposium.',
    badge: 'Public Speaking',
  },
  {
    title: 'Future Tech & Engineering Workshops',
    description:
      "Active participant in specialized engineering workshops focusing on 'AI in Future Technologies' and 'Cybersecurity Essentials' for modern web applications.",
    badge: 'Continuous Learning',
  },
];
