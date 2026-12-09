'use client';

import { useEffect, useState } from 'react';

const idle = 'Ask a question';

export default function AskForm({ questions }: { questions: string[] }) {
  const [placeholder, setPlaceholder] = useState(idle);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || !questions.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let question = 0;
    let length = 0;
    let deleting = false;
    let timer: number;

    const tick = () => {
      const text = questions[question];
      length += deleting ? -1 : 1;
      setPlaceholder(text.slice(0, length) || idle);
      let delay = deleting ? 18 : 42;
      if (!deleting && length === text.length) { deleting = true; delay = 1900; }
      else if (deleting && length === 0) { deleting = false; question = (question + 1) % questions.length; delay = 500; }
      timer = window.setTimeout(tick, delay);
    };

    timer = window.setTimeout(tick, 1400);
    return () => window.clearTimeout(timer);
  }, [paused, questions]);

  return (
    <form action='/profile' className='pf-ask-form'>
      <label htmlFor='ask-question' className='sr-only'>Your question</label>
      <input
        id='ask-question'
        name='q'
        maxLength={1000}
        placeholder={placeholder}
        required
        onFocus={() => { setPaused(true); setPlaceholder(idle); }}
      />
      <button className='pf-button pf-button-solid' type='submit'>Ask <span aria-hidden='true'>→</span></button>
    </form>
  );
}
