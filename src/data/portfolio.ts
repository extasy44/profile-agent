export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend & UI/UX',
    skills: [
      'React',
      'TypeScript',
      'Next.js',
      'Redux',
      'Tailwind CSS',
      'SCSS',
      'Ant Design',
      'Responsive Design',
      'Accessibility',
    ],
  },
  {
    title: 'AI & Automation',
    skills: [
      'OpenAI API',
      'Ollama (local models)',
      'Agentic workflows',
      'Claude Code',
      'Vector embeddings',
      'ComfyUI',
      'Text-to-speech',
      'Remotion',
      'LangChain',
      'Claude API',
      'Gemini',
      'RAG',
      'MCP (Model Context Protocol)',
      'Multi-agent orchestration',
      'Prompt engineering',
      'Structured output',
    ],
  },
  {
    title: 'Architecture & Delivery',
    skills: [
      'Solution architecture',
      'Infrastructure architecture',
      'Multi-cloud architecture (AWS, Azure, GCP)',
      'Infrastructure as code',
      'Deployment and release design',
      'CI/CD design',
      'System integration design',
      'Technical planning',
    ],
  },
  {
    title: 'Backend & Cloud',
    skills: ['Node.js', 'Python', 'REST APIs', 'AWS', 'Azure', 'Google Cloud (GCP)', 'Serverless', 'Docker', 'Kubernetes', 'Terraform', 'Azure DevOps', 'GitHub Actions', 'API Integration'],
  },
  {
    title: 'eCommerce & Business',
    skills: [
      'Magento',
      'eCommerce Platforms',
      'Inventory Management',
      'POS Integration',
      'SEO/SEM',
      'Business Intelligence',
      'Workflow Automation',
    ],
  },
  {
    title: 'DevOps & Tools',
    skills: [
      'Git',
      'CI/CD Pipelines',
      'Azure DevOps',
      'Testing',
      'Jest',
      'Performance Optimization',
    ],
  },
];

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export const workExperience: WorkExperience[] = [
  {
    company: 'LMI Group',
    role: 'Senior Frontend Developer',
    period: 'Nov 2023 - Present',
    description:
      'Leading frontend development using React and TypeScript, ensuring scalable and maintainable architecture. Collaborating with product teams to define new features and optimize performance.',
    highlights: ['React', 'TypeScript', 'Next.js', 'AI integration'],
  },
  {
    company: 'LMI Group',
    role: 'Frontend Developer',
    period: 'July 2021 - Nov 2023',
    description:
      'Developed responsive web apps using React, Redux, and Next.js. Refactored legacy systems into component-based architecture and implemented CI/CD pipelines.',
    highlights: ['React', 'Next.js', 'CI/CD', 'Performance'],
  },
  {
    company: 'Computers and Parts Land',
    role: 'eCommerce Developer',
    period: 'Apr 2013 - Jun 2021',
    description:
      'Managed Magento-based platforms with 30,000+ products, built tools for inventory and pricing, and created custom POS integrations.',
    highlights: ['Magento', 'eCommerce', 'Data Analytics', 'Automation'],
  },
  {
    company: 'Dotping Design',
    role: 'Web Developer',
    period: '2010 - 2012',
    description: 'Built responsive websites for small businesses and integrated eCommerce tools with third-party APIs.',
    highlights: ['Responsive websites', 'eCommerce', 'API integration'],
  },
];

export interface Education {
  institution: string;
  degree: string;
  period: string;
  description: string;
}

export const education: Education[] = [
  {
    institution: 'Monash University',
    degree: 'Data Analytics and Visualization Bootcamp',
    period: '2021',
    description: 'Intensive program covering data analysis, visualization, and business intelligence tools.',
  },
  {
    institution: 'Swinburne University of Technology',
    degree: 'Bachelor of Information and Communication Technology',
    period: '2011-2013',
    description: 'Studied ICT systems and software development, with a major in Network Security and Design.',
  },
  {
    institution: 'Holmesglen Institute',
    degree: 'Diploma of IT (Software Development)',
    period: '2009-2011',
    description: 'Foundation in software development, programming languages, and system design.',
  },
];

export const contactEmail = 'seoheejun@gmail.com';

export interface Project {
  title: string;
  context: string;
  summary: string;
  insight: string;
  stack: string[];
  link?: { href: string; label: string };
}

export const selectedWork: Project[] = [
  {
    title: 'A frontend platform built to keep evolving',
    context: 'LMI Group · Platform architecture · Current',
    summary: 'Moving legacy interfaces onto a shared React and TypeScript component platform with automated pipelines, so new features, AI ones included, ship without rewrites.',
    insight: 'Clear component boundaries let teams change and test UI behaviour in isolation. CI/CD on Azure DevOps makes each change easy to validate and release, which keeps the platform ready for whatever comes next.',
    stack: ['React', 'TypeScript', 'Next.js', 'Azure DevOps'],
  },
  {
    title: 'DotpingDesign: studio notes in public',
    context: 'dotpingdesign.com · Studio and blog · Ongoing',
    summary: 'A studio site and blog about designing, building and looking after digital products, with notes from real projects on accessibility, performance, design systems, CMS, search and delivery.',
    insight: 'Writing up each release keeps decisions reviewable and turns project work into guidance that can be reused on the next build.',
    stack: ['WordPress', 'Design systems', 'SEO'],
    link: { href: 'https://dotpingdesign.com', label: 'Visit dotpingdesign.com' },
  },
  {
    title: 'Commerce operations at scale',
    context: 'Computers and Parts Land · eCommerce',
    summary: 'Ran a Magento catalogue of 30,000+ products and built tools for inventory, pricing and point-of-sale integration: the operational groundwork behind today’s automation work.',
    insight: 'At catalogue scale, stock and pricing are operational problems as much as interface ones. Connecting the point of sale linked orders and dispatch to the storefront, the same integration thinking now applied to AI pipelines.',
    stack: ['Magento', 'POS integration', 'AWS'],
  },
];

export const aiExpertise = [
  { title: 'Agentic systems', text: 'Multi-agent workflows with tool use, MCP integrations and review points, running real operations end to end.' },
  { title: 'Any model, anywhere', text: 'OpenAI, Claude, Gemini or local Ollama, chosen for privacy, cost and quality, with structured output that plugs straight into products.' },
  { title: 'RAG and document AI', text: 'Embeddings, retrieval and extraction that turn long, messy documents into structured, searchable data.' },
  { title: 'Generative media', text: 'Automated script, voice, image and video pipelines with text-to-speech, ComfyUI and Remotion.' },
];

export const aiWork: Project[] = [
  {
    title: 'Agentic content operations',
    context: 'Multi-site content automation · Ongoing',
    summary: 'Claude Code agents with reusable commands and skills that research topics, draft, review for SEO and publish to WordPress across several sites, with a person approving each step.',
    insight: 'Each stage is its own command with its own brief, so any step can be reviewed or rerun. Drafts check links against live sitemaps and reach WordPress as drafts, never straight to live posts.',
    stack: ['Claude Code', 'Agent skills', 'Python', 'WordPress REST API'],
  },
  {
    title: 'Generative short-form video',
    context: 'Multimodal media pipelines · Ongoing',
    summary: 'Pipelines that turn a topic into a finished short video: trend discovery, a script from a local model, text-to-speech voiceover and a Remotion render.',
    insight: 'Each step is a standalone module, so scripts, voices or clips can be swapped or rerun on their own. Related workflows use ComfyUI for generated scenes, talking heads and lip-sync.',
    stack: ['Python', 'Ollama', 'Remotion', 'ComfyUI'],
  },
  {
    title: 'Local-first document AI',
    context: 'Open source · Private by design',
    summary: 'A Next.js app that reads insurance policy PDFs with a local Ollama model, matches their content to predefined features using vector embeddings, and streams progress as it works.',
    insight: 'Running the model locally keeps sensitive documents on the machine. A companion tool builds a training set from real PDFs and prompt-tunes an Ollama model to return data in a fixed section template.',
    stack: ['Next.js', 'Ollama', 'Embeddings'],
  },
  {
    title: 'A portfolio you can query',
    context: 'Profile agent · This site · Live',
    summary: 'A conversational way to explore the same experience and work described on this site.',
    insight: 'The browser calls a Next.js route that keeps the model credential on the server. The model receives portfolio facts, and a built-in guide covers common questions when a model is unavailable.',
    stack: ['Next.js', 'TypeScript', 'OpenAI API'],
  },
];
