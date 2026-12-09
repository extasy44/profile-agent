import Link from 'next/link';
import AskForm from '@/components/AskForm';
import Interactions from '@/components/Interactions';
import PortfolioHeader from '@/components/PortfolioHeader';
import RoleCycler from '@/components/RoleCycler';
import { aiExpertise, aiWork, contactEmail, education, workExperience, type Project } from '@/data/portfolio';
import { starterQuestions } from '@/data/profile-guide';

const engineering = [
  { title: 'Solution architecture', text: 'Turning business goals into systems that scale: service boundaries, data flow, integrations and the build-or-buy calls that keep options open.' },
  { title: 'Multi-cloud infrastructure', text: 'AWS, Azure and GCP: networking, containers, serverless and managed data, designed for the workload, its cost and where it goes next.' },
  { title: 'Deployment design', text: 'Infrastructure as code, CI/CD and release strategies that make shipping daily routine, safe and easy to roll back.' },
  { title: 'Interface architecture', text: 'React, TypeScript and Next.js for component architecture, accessible interfaces and performance.' },
  { title: 'Systems integration', text: 'REST APIs, Magento and POS integrations for workflows that cross the storefront and back office.' },
  { title: 'Applied AI', text: 'Hosted and local models, retrieval, multi-agent workflows and MCP tools, turned into products that run every day.' },
];

const approach = [
  { title: 'Whiteboard to production', text: 'I own the whole path: shaping the idea, designing the architecture, building the product and running it after launch.' },
  { title: 'AI where it moves the needle', text: 'Agents, RAG and generative media applied to real operations, judged by time saved and work shipped, not demos.' },
  { title: 'Cloud-agnostic by default', text: 'AWS, Azure or GCP, picked for the workload. Infrastructure as code keeps every environment repeatable and portable.' },
  { title: 'Built to keep evolving', text: 'Component platforms, clean service boundaries and automated pipelines, so tomorrow’s features land without rewrites.' },
  { title: 'Learning in public', text: 'Notes from real projects on accessibility, performance, design systems and delivery.', link: { href: 'https://dotpingdesign.com', label: 'dotpingdesign.com' } },
];

function ProjectRow({ project }: { project: Project }) {
  const { title, context, summary, insight, stack, link } = project;
  return (
    <article className='pf-work-item' data-spotlight>
      <div>
        <p className='pf-label'>{/Ongoing|Live|Current/.test(context) && <span className='pf-live' aria-hidden='true' />}{context}</p>
        <h3>{title}</h3>
      </div>
      <div className='pf-work-body'>
        <p>{summary}</p>
        <details>
          <summary>Engineering notes</summary>
          <p>{insight}</p>
        </details>
        {link && <a className='pf-text-link pf-work-link' href={link.href} target='_blank' rel='noopener noreferrer'>{link.label} <span aria-hidden='true'>↗</span></a>}
      </div>
      <ul className='pf-stack' aria-label='Technologies'>
        {stack.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  );
}

export default function Home() {
  return (
    <div className='portfolio'>
      <a className='pf-skip' href='#main'>Skip to content</a>
      <div className='pf-progress' aria-hidden='true' />
      <Interactions />
      <PortfolioHeader />
      <main id='main' className='pf-wrap' tabIndex={-1}>
        <section className='pf-hero' aria-labelledby='hero-title'>
          <div className='pf-hero-copy'>
            <h1 id='hero-title'>Heejun Seo</h1>
            <RoleCycler />
            <p className='pf-intro'>
              Engineer and solutions architect with 15+ years shipping on the web. I take ideas from whiteboard to
              production: product interfaces, multi-cloud platforms on AWS, Azure and GCP, and the AI agents and models
              that run on them. If it can be built, I’ll design it, ship it and keep it running.
            </p>
            <div className='pf-actions'>
              <a className='pf-button pf-button-solid' href='#ai'>See my work <span aria-hidden='true'>↓</span></a>
              <a className='pf-button pf-button-plain' href={`mailto:${contactEmail}`}>Email me <span aria-hidden='true'>↗</span></a>
            </div>
          </div>

          <aside className='pf-ask' aria-labelledby='ask-title' data-spotlight>
            <h2 id='ask-title'>Ask my profile</h2>
            <p>An agent that answers from the work, roles and skills on this site.</p>
            <AskForm questions={starterQuestions} />
            <ul className='pf-ask-starters' aria-label='Suggested questions'>
              {starterQuestions.map((question) => (
                <li key={question}>
                  <Link href={`/profile?q=${encodeURIComponent(question)}`}>{question} <span aria-hidden='true'>→</span></Link>
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section id='ai' className='pf-section' aria-labelledby='ai-title'>
          <div className='pf-section-head'>
            <h2 id='ai-title'>AI expertise</h2>
            <p>Building now, and where it goes next: agents, local-first models and multimodal pipelines.</p>
          </div>
          <dl className='pf-practice pf-ai-practice'>
            {aiExpertise.map(({ title, text }) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
          {aiWork.map((project) => <ProjectRow key={project.title} project={project} />)}
        </section>

        <section id='approach' className='pf-section' aria-labelledby='approach-title'>
          <div className='pf-section-head'>
            <h2 id='approach-title'>How I work</h2>
            <p>The principles behind everything I design and ship.</p>
          </div>
          <ol className='pf-points'>
            {approach.map(({ title, text, link }, index) => (
              <li key={title} data-spotlight>
                <span className='pf-point-number' aria-hidden='true'>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>
                  {text}
                  {link && <> <a className='pf-text-link' href={link.href} target='_blank' rel='noopener noreferrer'>{link.label} <span aria-hidden='true'>↗</span></a></>}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section id='skills' className='pf-section' aria-labelledby='skills-title'>
          <div className='pf-section-head'><h2 id='skills-title'>Architecture and engineering</h2></div>
          <dl className='pf-practice pf-practice-wide'>
            {engineering.map(({ title, text }) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>

        <section id='experience' className='pf-section' aria-labelledby='experience-title'>
          <div className='pf-section-head'><h2 id='experience-title'>Experience</h2></div>
          {workExperience.map((job) => (
            <article className='pf-role' key={job.period}>
              <p className='pf-period'>{job.period}</p>
              <div><h3>{job.role}</h3><p className='pf-company'>{job.company}</p></div>
              <p>{job.description}</p>
            </article>
          ))}
          <details className='pf-education' id='education'>
            <summary>Education</summary>
            <ul>
              {education.map((item) => (
                <li key={item.institution}>
                  <strong>{item.degree}</strong><span>{item.institution} · {item.period}</span>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section id='contact' className='pf-section pf-contact' aria-labelledby='contact-title'>
          <h2 id='contact-title'>Get in touch</h2>
          <p>Bring me the hard problem. For AI, architecture and frontend roles, or a system you want designed and shipped.</p>
          <a className='pf-email' href={`mailto:${contactEmail}`}>{contactEmail} <span aria-hidden='true'>↗</span></a>
        </section>
      </main>
      <footer className='pf-footer'>
        <div className='pf-wrap'>
          <span>© {new Date().getFullYear()} Heejun Seo</span>
          <a href='#main'>Back to top <span aria-hidden='true'>↑</span></a>
        </div>
      </footer>
    </div>
  );
}
