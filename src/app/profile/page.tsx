import type { Metadata } from 'next';
import Link from 'next/link';
import ProfileChat from '@/components/ProfileChat';
import PortfolioHeader from '@/components/PortfolioHeader';

export const metadata: Metadata = {
  title: 'Profile agent',
  description: 'Ask about Heejun Seo’s frontend architecture, commerce work and technical experience.',
};

export default function ProfilePage() {
  return (
    <div className='portfolio'>
      <a className='pf-skip' href='#main'>Skip to content</a>
      <PortfolioHeader active='agent' />
      <main id='main' className='pf-wrap pf-agent-page' tabIndex={-1}>
        <div className='pf-agent-intro'>
          <Link className='pf-text-link' href='/#work'>← Selected work</Link>
          <h1>Ask my <em>profile.</em></h1>
          <p>Explore my work, the systems behind it, and the technologies I use.</p>
        </div>
        <ProfileChat />
      </main>
    </div>
  );
}
