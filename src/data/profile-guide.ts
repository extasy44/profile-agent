import { aiExpertise, aiWork, type Project, contactEmail, education, selectedWork, skillCategories, workExperience } from './portfolio';

export const starterQuestions = [
  'How does Heejun design cloud and AI systems?',
  'What did Heejun build for eCommerce?',
  'What is Heejun building with AI right now?',
  'How does this profile agent work?',
];

export const profileContext = {
  name: 'Heejun Seo',
  role: 'Engineer and solutions architect across frontend, cloud infrastructure, deployment and AI (Senior Frontend Developer at LMI Group)',
  contactEmail,
  selectedWork,
  aiExpertise,
  aiWork,
  workExperience,
  education,
  skills: skillCategories,
};

export function answerFromProfile(question: string): string {
  if (/contact|e-?mail|get in touch/i.test(question)) {
    return `You can reach Heejun at [${contactEmail}](mailto:${contactEmail}).`;
  }

  if (/education|university|degree|stud(y|ied)|monash|swinburne|holmesglen/i.test(question)) {
    return education.map(({ degree, institution, period }) => `- **${degree}** · ${institution} (${period})`).join('\n');
  }

  const [legacy, dotping, commerce] = selectedWork;
  const [editorial, video, documents, agent] = aiWork;

  if (/\bai\b.*(project|work|built|build)|(project|work|built|build).*\bai\b|machine learning|\bllm|generative/i.test(question) && !/this (site|portfolio)|profile agent/i.test(question)) {
    return `Heejun’s AI work includes:\n\n${aiWork.map(({ title, summary }) => `- **${title}**: ${summary}`).join('\n')}`;
  }

  const topics: [RegExp, Project][] = [
    [/platform|legacy|modernis|moderniz|lmi|azure|refactor|component|accessib|ci\/cd/i, legacy],
    [/dotping|studio|design notes|design system/i, dotping],
    [/commerce|catalog|magento|inventory|pricing|point.of.sale|\bpos\b|parts land|\bcpl\b/i, commerce],
    [/agent|assistant|openai|chat|this (site|portfolio)/i, agent],
    [/document|pdf|insurance|polic(y|ies)|embedding|ollama|extract/i, documents],
    [/editorial|content|blog|wordpress|seo|publish|claude/i, editorial],
    [/video|\bshorts?\b|remotion|comfyui|tts|text.to.speech|voice|lip/i, video],
  ];
  const work = topics.flatMap(([pattern, item]) => pattern.test(question) ? [item] : []);

  if (work.length) {
    return work.map(({ title, summary, insight }) => `**${title}**\n\n${summary}\n\n${insight}`).join('\n\n');
  }

  if (/architect|infrastructure|infra\b|deploy|cloud|aws|gcp|devops|system design|design .*systems/i.test(question)) {
    return 'Heejun works as a solutions architect as well as an engineer:\n\n- **Solution architecture**: turning business requirements into system designs, covering service boundaries, data flow and integrations.\n- **Multi-cloud infrastructure**: AWS, Azure and GCP, covering networking, containers, serverless and managed data, designed for the workload and where it goes next.\n- **Deployment design**: infrastructure as code, CI/CD and release strategies, from Azure DevOps at LMI Group to GitHub Actions.\n- **Applied AI**: agents, RAG and local or hosted models designed into the same architecture.';
  }

  if (/experience|background|career|roles|where.*work/i.test(question)) {
    return workExperience.map(({ role, company, period }) => `- **${role}** · ${company} (${period})`).join('\n');
  }

  if (/stack|skills|technolog|typescript|react|next\.js|frontend/i.test(question)) {
    return 'Heejun’s frontend work uses React, TypeScript and Next.js. His experience also includes Redux, REST APIs, Azure DevOps and Magento, and AI tooling with OpenAI, local Ollama models, ComfyUI and Remotion.';
  }

  return 'The built-in guide can answer questions about Heejun’s architecture and deployment design, frontend modernisation work, eCommerce projects, AI projects, technical skills, experience or education. Try one of those topics.';
}
