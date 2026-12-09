'use client';

import { useEffect, useState } from 'react';

const roles = ['AI agents', 'multi-cloud platforms', 'RAG systems', 'local-model pipelines', 'serverless backends', 'React platforms', 'whatever comes next'];

export default function RoleCycler() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % roles.length), 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <p className='pf-roles'>
      I design and build{' '}
      <span className='pf-roles-word' aria-hidden='true'><span key={index}>{roles[index]}</span></span>
      <span className='sr-only'>{roles.join(', ')}</span>
    </p>
  );
}
