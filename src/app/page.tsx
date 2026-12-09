import Link from 'next/link';
import PortfolioHeader from '@/components/PortfolioHeader';
import { contactEmail, education, selectedWork, workExperience } from '@/data/portfolio';

const engineering = [
  { title: 'Interface architecture', text: 'React, TypeScript and Next.js for component architecture, accessible interfaces and performance.' },
  { title: 'Systems integration', text: 'REST APIs, Magento and POS integrations for workflows that cross the storefront and back office.' },
  { title: 'Reliable delivery', text: 'Azure DevOps, CI/CD and cloud hosting to make releases easier to validate and maintain.' },
];

export default function Home() {
  return (
    <div className='portfolio'>
      <a className='pf-skip' href='#main'>Skip to content</a>
      <PortfolioHeader />
      <main id='main' className='pf-wrap' tabIndex={-1}>
        <section className='pf-hero' aria-labelledby='hero-title'>
          <div className='pf-hero-copy'>
            <p className='pf-label'>Senior Frontend Developer</p>
            <h1 id='hero-title'>Interfaces built<br className='pf-hero-break' /> to <em>hold up.</em></h1>
            <p className='pf-intro'>I’m Heejun Seo. I build accessible web applications and connect them to the systems teams rely on.</p>
            <div className='pf-actions'>
              <a className='pf-button pf-button-solid' href='#work'>Explore my work <span aria-hidden='true'>↓</span></a>
              <Link className='pf-button pf-button-plain' href='/profile'>Ask about my experience <span aria-hidden='true'>↗</span></Link>
            </div>
          </div>

          <figure className='pf-flow'>
            <figcaption><span className='pf-flow-dot' aria-hidden='true' />Inside this portfolio</figcaption>
            <ol>
              <li><span>01</span><div><strong>Question</strong><p>A prompt about my work or experience</p></div></li>
              <li><span>02</span><div><strong>Profile context</strong><p>The work, roles and skills on this site</p></div></li>
              <li><span>03</span><div><strong>Answer</strong><p>OpenAI when configured · built-in guide otherwise</p></div></li>
            </ol>
            <Link href='/profile'>Try the profile agent <span aria-hidden='true'>↗</span></Link>
          </figure>
        </section>

        <section id='work' className='pf-section' aria-labelledby='work-title'>
          <div className='pf-section-head'>
            <h2 id='work-title'>Selected work</h2>
            <p>What I built and the engineering behind it.</p>
          </div>
          <div className='pf-work-grid'>
            {selectedWork.map((work) => (
              <article key={work.title} className='pf-work-item'>
                <p className='pf-label'>{work.context}</p>
                <h3>{work.title}</h3>
                <p>{work.summary}</p>
                <ul className='pf-stack' aria-label='Technologies'>
                  {work.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <details>
                  <summary>Engineering notes</summary>
                  <p>{work.insight}</p>
                </details>
                {work.link && <Link className='pf-text-link' href={work.link}>Try the agent <span aria-hidden='true'>↗</span></Link>}
              </article>
            ))}
          </div>
        </section>

        <section id='skills' className='pf-section' aria-labelledby='skills-title'>
          <div className='pf-section-head'><h2 id='skills-title'>How I work</h2></div>
          <dl className='pf-practice'>
            {engineering.map(({ title, text }) => (
              <div key={title}><dt>{title}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </section>

        <section id='experience' className='pf-section' aria-labelledby='experience-title'>
          <div className='pf-section-head'><h2 id='experience-title'>Experience</h2></div>
          {workExperience.map((job) => (
            <article className='pf-role' key={job.period}>
              <p className='pf-label'>{job.period}</p>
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
          <div>
            <h2 id='contact-title'>Get in touch</h2>
            <p>For senior frontend roles or conversations about building better web products.</p>
          </div>
          <a className='pf-button pf-button-solid' href={`mailto:${contactEmail}`}>Email me <span aria-hidden='true'>↗</span></a>
        </section>
      </main>
      <footer className='pf-footer'><div className='pf-wrap'><span>Heejun Seo</span><a href='#main'>Back to top ↑</a></div></footer>
    </div>
  );
}
