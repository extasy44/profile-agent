import Link from 'next/link';
import PortfolioHeader from '@/components/PortfolioHeader';
import { aiExpertise, aiWork, contactEmail, education, selectedWork, workExperience, type Project } from '@/data/portfolio';
import { starterQuestions } from '@/data/profile-guide';

const engineering = [
  { title: 'Solution architecture', text: 'Turning business requirements into system designs: service boundaries, data flow, integrations and build-or-buy calls.' },
  { title: 'Infrastructure architecture', text: 'Azure and AWS environments, networking and hosting, sized to the workload and its running cost.' },
  { title: 'Deployment design', text: 'CI/CD pipelines, environments and release strategies that make changes safe to ship and easy to roll back.' },
  { title: 'Interface architecture', text: 'React, TypeScript and Next.js for component architecture, accessible interfaces and performance.' },
  { title: 'Systems integration', text: 'REST APIs, Magento and POS integrations for workflows that cross the storefront and back office.' },
  { title: 'Applied AI', text: 'Hosted and local models, embeddings and agent workflows for document analysis, content and media automation.' },
];

function ProjectRow({ project }: { project: Project }) {
  const { title, context, summary, insight, stack } = project;
  return (
    <article className='pf-work-item'>
      <div>
        <p className='pf-label'>{context}</p>
        <h3>{title}</h3>
      </div>
      <div className='pf-work-body'>
        <p>{summary}</p>
        <details>
          <summary>Engineering notes</summary>
          <p>{insight}</p>
        </details>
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
      <PortfolioHeader />
      <main id='main' className='pf-wrap' tabIndex={-1}>
        <section className='pf-hero' aria-labelledby='hero-title'>
          <div className='pf-hero-copy'>
            <h1 id='hero-title'>Heejun Seo</h1>
            <p className='pf-intro'>
              Engineer and solutions architect with 15+ years on the web. I design how products are built, deployed
              and run, from React and TypeScript interfaces to cloud infrastructure, and the agents and local models
              that now handle document analysis, content and generated media.
            </p>
            <div className='pf-actions'>
              <a className='pf-button pf-button-solid' href='#ai'>See my AI work <span aria-hidden='true'>↓</span></a>
              <a className='pf-button pf-button-plain' href={`mailto:${contactEmail}`}>Email me <span aria-hidden='true'>↗</span></a>
            </div>
          </div>

          <aside className='pf-ask' aria-labelledby='ask-title'>
            <h2 id='ask-title'>Ask my profile</h2>
            <p>An agent that answers from the work, roles and skills on this site.</p>
            <form action='/profile' className='pf-ask-form'>
              <label htmlFor='ask-question' className='sr-only'>Your question</label>
              <input id='ask-question' name='q' maxLength={1000} placeholder='Ask a question' required />
              <button className='pf-button pf-button-solid' type='submit'>Ask <span aria-hidden='true'>→</span></button>
            </form>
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
            <p>Agents, local models and automated pipelines I build and run.</p>
          </div>
          <dl className='pf-practice pf-ai-practice'>
            {aiExpertise.map(({ title, text }) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
          {aiWork.map((project) => <ProjectRow key={project.title} project={project} />)}
        </section>

        <section id='work' className='pf-section' aria-labelledby='work-title'>
          <div className='pf-section-head'>
            <h2 id='work-title'>Selected work</h2>
            <p>What I built and the engineering behind it.</p>
          </div>
          {selectedWork.map((project) => <ProjectRow key={project.title} project={project} />)}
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
          <p>For frontend, AI and architecture roles, or a conversation about designing and shipping your next system.</p>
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
