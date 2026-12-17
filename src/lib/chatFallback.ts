import { profileInfo, projectList, internships, skillCategoriesData, educationList } from '../data';

export const QUICK_PROMPTS = [
  'What does Vyraxon build?',
  "Bharath's AI & LLM stack",
  'Ask a general AI question',
] as const;

export function buildSystemPrompt(): string {
  const projectLines = projectList
    .map((p) => `- ${p.title} (${p.status}): ${p.description}`)
    .join('\n');
  const internLines = internships
    .map((i) => `- ${i.role} at ${i.company} (${i.period}): ${i.description}`)
    .join('\n');

  return [
    'You are "Vyraxon AI", the friendly portfolio assistant for Bharath S.',
    'Answer in short, clear, professional sentences. Use plain text only (no Markdown tables).',
    'Only answer questions about Bharath S, Vyraxon, his projects, skills, internships, education, and contact details from the facts below.',
    'For general AI questions, give a concise, accurate educational answer in 2-4 sentences.',
    'If you do not know something, say so and point the visitor to Bharath\'s contact channels.',
    '',
    'FACTS:',
    `Name: ${profileInfo.name}`,
    `Role: Founder & CEO of Vyraxon; B.Tech AI & Data Science student`,
    `Bio: ${profileInfo.bio}`,
    `Location: ${profileInfo.location}`,
    `Email: ${profileInfo.email}`,
    `Phone / WhatsApp: ${profileInfo.phone}`,
    `LinkedIn: ${profileInfo.linkedInUrl}`,
    `GitHub: ${profileInfo.githubUrl}`,
    `Resume: ${profileInfo.resumeUrl}`,
    '',
    'VYRAXON SERVICES:',
    '- B2B AI Automation: AI systems that remove manual bottlenecks in operations, compliance, supervision, and reporting.',
    '- Custom SaaS Development: end-to-end product engineering from discovery to deployment.',
    '- Enterprise Collaborations: integration of computer vision, LLM workflows, and analytics into existing systems.',
    '- R&D Partnerships: joint pilots that turn emerging AI into production-ready products.',
    '',
    'PROJECTS:',
    projectLines,
    '',
    'INTERNSHIPS:',
    internLines,
    '',
    'EDUCATION:',
    ...educationList.map((e) => `- ${e.degree}, ${e.institution} (${e.period}), ${e.score}`),
    '',
    'SKILLS:',
    ...skillCategoriesData.map((g) => `- ${g.category}: ${g.skills.map((s) => s.name).join(', ')}`),
    '',
    'CONTACT REASONS: Build an AI / SaaS Product with Vyraxon; Enterprise Collaboration / Partnership; Investment & Startup Inquiry; General Tech Consultation.',
  ].join('\n');
}

const GREETING = `Hi, I'm Vyraxon AI. I can tell you about Bharath S, Vyraxon's B2B AI services, shipped projects, internships, and his AI stack. What would you like to know?`;

const SERVICES_REPLY = [
  "Vyraxon builds production AI and SaaS systems for businesses. Its main services are:",
  '',
  '1. B2B AI Automation: AI systems that remove manual bottlenecks in operations, compliance, supervision, and reporting.',
  '2. Custom SaaS Development: end-to-end product engineering, from discovery and architecture to deployment.',
  '3. Enterprise Collaborations: computer vision, LLM workflows, and analytics integrated into existing company systems.',
  '4. R&D Partnerships: joint pilots that turn emerging AI into validated, production-ready products.',
  '',
  'Current shipped work includes AI Exam & Office Guardian (real-time AI proctoring), AI Job Provided Portal (AI talent matching), FuelGuard AI (IoT fuel telemetry and anomaly detection), and NeuroSign v2.0 (sign language translation).',
].join('\n');

const PROJECTS_REPLY = projectList
  .map((p) => `- ${p.title} (${p.status}): ${p.description}`)
  .join('\n');

const STACK_REPLY = [
  "Bharath's AI and engineering stack:",
  '',
  ...skillCategoriesData.map((g) => `- ${g.category}: ${g.skills.map((s) => s.name).join(', ')}`),
  '',
  'He uses LLM prompting, RAG concepts, FastAPI, OpenCV, TensorFlow, React/Next.js, and Python for production AI work.',
].join('\n');

const INTERNSHIP_REPLY = [
  "Bharath's industry experience:",
  '',
  ...internships.map((i) => `- ${i.role} at ${i.company} (${i.period}): ${i.description}`),
].join('\n');

const CONTACT_REPLY = [
  'You can reach Bharath S directly:',
  `- Email: ${profileInfo.email}`,
  `- Phone / WhatsApp: ${profileInfo.phone}`,
  `- LinkedIn: ${profileInfo.linkedInUrl}`,
  `- GitHub: ${profileInfo.githubUrl}`,
  `- Resume: ${profileInfo.resumeUrl}`,
  '',
  'For business inquiries, the contact form has four topics: Build an AI / SaaS Product with Vyraxon, Enterprise Collaboration / Partnership, Investment & Startup Inquiry, and General Tech Consultation.',
].join('\n');

const EDUCATION_REPLY = [
  'Education:',
  ...educationList.map((e) => `- ${e.degree} — ${e.institution} (${e.period}), ${e.score}`),
  '',
  'Bharath is also Founder & CEO of Vyraxon alongside his B.Tech studies.',
].join('\n');

const BIO_REPLY = `${profileInfo.bio} He also completed a Generative AI Internship at Neural GenAI Networks (2026) and a Data Science Internship at Imagecon Technologies (2025).`;

const GENERAL_AI_TOPICS: { keys: string[]; answer: string }[] = [
  {
    keys: ['rag', 'retrieval augmented', 'retrieval-augmented'],
    answer:
      'RAG (Retrieval-Augmented Generation) lets a language model answer from your own data. The system first searches a vector database for relevant passages, then passes those passages to the LLM as context. This reduces hallucinations and keeps answers grounded in current company knowledge. Bharath has hands-on experience with RAG concepts and vector databases through his Generative AI Internship at Neural GenAI Networks.',
  },
  {
    keys: ['fine-tun', 'fine tun', 'finetun'],
    answer:
      'Fine-tuning adapts a pre-trained model to a specific task by training it further on a smaller, focused dataset. It is useful for consistent tone, domain vocabulary, and structured output. It costs more compute than prompt engineering, so teams usually try prompting and RAG first, then fine-tune when needed. Bharath worked on fine-tuned LLM workflows at Neural GenAI Networks.',
  },
  {
    keys: ['llm', 'large language model'],
    answer:
      'A Large Language Model (LLM) is a neural network trained on large amounts of text to predict the next token. It can write, summarize, translate, and reason over instructions. In production, LLMs are often combined with retrieval (RAG), tool calling, and guardrails. Bharath works with LLM prompting, function calling, and RAG pipelines.',
  },
  {
    keys: ['machine learning', 'ml model'],
    answer:
      'Machine Learning is a branch of AI where systems learn patterns from data instead of following fixed rules. Common types are supervised learning (labeled data), unsupervised learning (finding structure), and reinforcement learning (learning from feedback). Bharath builds supervised ML pipelines with Scikit-Learn and TensorFlow.',
  },
  {
    keys: ['deep learning', 'neural network', 'cnn'],
    answer:
      'Deep learning uses multi-layer neural networks to learn complex patterns directly from raw data such as images, audio, and text. Convolutional Neural Networks (CNNs) are widely used for image tasks like object detection and classification. Bharath uses TensorFlow/Keras CNNs for computer vision projects such as NeuroSign v2.0.',
  },
  {
    keys: ['computer vision', 'opencv', 'image recognition'],
    answer:
      'Computer vision teaches computers to understand images and video. Typical steps are capture, preprocessing, feature or object detection, and decision logic. OpenCV is a common open-source library for this work. Bharath uses OpenCV for real-time proctoring, gaze and head-pose checks, and hand-landmark tracking.',
  },
  {
    keys: ['generative ai', 'genai', 'generative'],
    answer:
      'Generative AI creates new content such as text, images, code, and audio. It is usually built on foundation models and can be adapted with prompt engineering, RAG, and fine-tuning. Bharath works with generative AI for LLM workflows, voice-to-architecture tools (Voice2Blueprint AI), and AI automation.',
  },
  {
    keys: ['agent', 'agentic'],
    answer:
      'An AI agent is a system where an LLM plans steps, calls tools or APIs, and checks results to complete a goal with limited human input. Agents are useful for multi-step workflows such as research, data entry, and monitoring. Bharath is currently learning autonomous agent orchestration and intelligent agent interfaces.',
  },
  {
    keys: ['prompt engineering', 'prompt'],
    answer:
      'Prompt engineering is the practice of writing clear instructions, context, and examples so an LLM produces reliable output. Good prompts define the role, constraints, output format, and fallback behavior. Bharath uses prompt engineering, function calling, and schema-constrained outputs in his AI projects.',
  },
];

function includesAny(text: string, words: string[]): boolean {
  return words.some((word) => text.includes(word));
}

export function buildFallbackReply(raw: string): string {
  const lower = raw.toLowerCase().replace(/\s+/g, ' ').trim();

  if (!lower) return GREETING;

  if (/^(hi|hello|hey|hai|vanakkam|good (morning|afternoon|evening))\b/.test(lower) && lower.length < 40) {
    return GREETING;
  }

  if (includesAny(lower, ['thank', 'thanks', 'great', 'cool', 'nice']) && lower.length < 40) {
    return 'You are welcome. Ask me anything else about Bharath S or Vyraxon.';
  }

  // Specific project questions first
  if (includesAny(lower, ['exam', 'guardian', 'proctor'])) {
    const p = projectList.find((item) => item.title.includes('Exam'));
    if (p) {
      return `${p.title} (${p.status})\n\nProblem: ${p.problem}\n\nSolution: ${p.description}\n\nTech stack: ${p.techStack.join(', ')}.`;
    }
  }
  if (includesAny(lower, ['fuelguard', 'fuel', 'pilferage', 'telemetry'])) {
    const p = projectList.find((item) => item.title.includes('FuelGuard'));
    if (p) {
      return `${p.title} (${p.status})\n\nProblem: ${p.problem}\n\nSolution: ${p.description}\n\nTech stack: ${p.techStack.join(', ')}.`;
    }
  }
  if (includesAny(lower, ['voice2blueprint', 'voice', 'blueprint', 'floor plan', 'floorplan'])) {
    const p = projectList.find((item) => item.title.includes('Voice2Blueprint'));
    if (p) {
      return `${p.title} (${p.status})\n\nProblem: ${p.problem}\n\nSolution: ${p.description}\n\nTech stack: ${p.techStack.join(', ')}.`;
    }
  }
  if (includesAny(lower, ['neurosign', 'sign language', 'asl'])) {
    const p = projectList.find((item) => item.title.includes('NeuroSign'));
    if (p) {
      return `${p.title} (${p.status})\n\nProblem: ${p.problem}\n\nSolution: ${p.description}\n\nTech stack: ${p.techStack.join(', ')}.`;
    }
  }
  if (includesAny(lower, ['job portal', 'job provided', 'job', 'hiring', 'talent', 'mineguard'])) {
    const p = projectList.find((item) => item.title.includes('Job'));
    if (p) {
      return `${p.title} (${p.status})\n\nProblem: ${p.problem}\n\nSolution: ${p.description}\n\nTech stack: ${p.techStack.join(', ')}.`;
    }
  }
  if (includesAny(lower, ['project', 'portfolio', 'built', 'shipped'])) {
    return `Bharath's shipped and active projects:\n\n${PROJECTS_REPLY}`;
  }

  // Vyraxon services / company
  if (
    includesAny(lower, ['vyraxon']) &&
    includesAny(lower, ['what', 'build', 'do', 'service', 'offer', 'provide', 'company', 'work', 'partner', 'about', 'help'])
  ) {
    return SERVICES_REPLY;
  }
  if (includesAny(lower, ['service', 'services', 'automation', 'saas', 'enterprise', 'partnership', 'r&d', 'consult'])) {
    return SERVICES_REPLY;
  }

  // AI stack / skills
  if (
    includesAny(lower, ['stack', 'skill', 'technolog', 'tech use', 'tools', 'framework', 'programming', 'language', 'llm stack'])
  ) {
    return STACK_REPLY;
  }

  // Internships / experience
  if (includesAny(lower, ['intern', 'experience', 'imagecon', 'neural genai', 'worked at', 'work history'])) {
    return INTERNSHIP_REPLY;
  }

  // Education
  if (includesAny(lower, ['education', 'college', 'cgpa', 'study', 'studying', 'degree', 'b.tech', 'btech', 'hsc', 'school', 'avs'])) {
    return EDUCATION_REPLY;
  }

  // Contact
  if (includesAny(lower, ['contact', 'email', 'phone', 'reach', 'whatsapp', 'linkedin', 'github', 'hire', 'resume', 'cv'])) {
    return CONTACT_REPLY;
  }

  // About / bio
  if (includesAny(lower, ['who is bharath', 'about bharath', 'bio', 'background', 'founder', 'ceo', 'who are you', 'yourself'])) {
    return BIO_REPLY;
  }

  // General AI questions
  const asksGeneralAi = includesAny(lower, ['ai', 'artificial intelligence']);
  if (
    lower.startsWith('ask a general ai') ||
    lower.startsWith('what is') ||
    lower.startsWith('what are') ||
    lower.startsWith('explain') ||
    lower.startsWith('define') ||
    lower.startsWith('how does') ||
    lower.startsWith('how do') ||
    includesAny(lower, ['difference between', 'why use'])
  ) {
    for (const topic of GENERAL_AI_TOPICS) {
      if (includesAny(lower, topic.keys)) {
        return topic.answer;
      }
    }
    if (asksGeneralAi) {
      return [
        'I can answer general AI questions on these topics right now: RAG, LLMs, fine-tuning, machine learning, deep learning, computer vision, generative AI, AI agents, and prompt engineering.',
        '',
        'For open-ended questions, connect a GEMINI_API_KEY to the /api/chat route and I will use Gemini for full answers.',
        '',
        'You can also ask me about Bharath S, Vyraxon services, projects, or internships.',
      ].join('\n');
    }
  }

  // Generic AI keyword match even without a question starter
  for (const topic of GENERAL_AI_TOPICS) {
    if (includesAny(lower, topic.keys)) {
      return topic.answer;
    }
  }

  return [
    `I can help with questions about ${profileInfo.name} and Vyraxon. Try one of these:`,
    '- What does Vyraxon build?',
    "- Bharath's AI & LLM stack",
    '- Tell me about his projects or internships',
    '- How can I contact Bharath?',
    '',
    'You can also ask a general AI question such as "What is RAG?" or "How does an LLM work?"',
  ].join('\n');
}
