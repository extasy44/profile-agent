import Link from 'next/link';

export default function PortfolioHeader({ active = 'work' }: { active?: 'work' | 'agent' }) {
  return (
    <header className='pf-header'>
      <div className='pf-wrap pf-header-inner'>
        <Link className='pf-wordmark' href='/'>
          <span className='pf-monogram' aria-hidden='true'>HS<span>.</span></span>
          Heejun Seo
        </Link>
        <nav aria-label='Main navigation'>
          <Link href='/#ai'>AI</Link>
          <Link href='/#approach'>Approach</Link>
          <Link href='/#experience'>Experience</Link>
          <Link className='pf-agent-link' href='/profile' aria-current={active === 'agent' ? 'page' : undefined}>
            Ask profile <span aria-hidden='true'>↗</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
