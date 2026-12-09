import Link from 'next/link';
import PortfolioHeader from '@/components/PortfolioHeader';
import { contactEmail, education, selectedWork, workExperience } from '@/data/portfolio';
import { starterQuestions } from '@/data/profile-guide';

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
            <h1 id='hero-title'>Heejun Seo</h1>
            <p className='pf-intro'>
              Senior frontend developer with 15+ years across React, TypeScript and eCommerce. I build accessible web
              applications and connect them to the systems teams rely on.
            </p>
            <div className='pf-actions'>
              <a className='pf-button pf-button-solid' href='#work'>See selected work <span aria-hidden='true'>↓</span></a>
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

        <section id='work' className='pf-section' aria-labelledby='work-title'>
          <div className='pf-section-head'>
            <h2 id='work-title'>Selected work</h2>
            <p>What I built and the engineering behind it.</p>
          </div>
          {selectedWork.map((work) => (
            <article key={work.title} className='pf-work-item'>
              <div>
                <p className='pf-label'>{work.context}</p>
                <h3>{work.title}</h3>
              </div>
              <div className='pf-work-body'>
                <p>{work.summary}</p>
                <details>
                  <summary>Engineering notes</summary>
                  <p>{work.insight}</p>
                </details>
                {work.link && <Link className='pf-text-link' href={work.link}>Try the agent <span aria-hidden='true'>→</span></Link>}
              </div>
              <ul className='pf-stack' aria-label='Technologies'>
                {work.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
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
          <p>For senior frontend roles or conversations about building better web products.</p>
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
