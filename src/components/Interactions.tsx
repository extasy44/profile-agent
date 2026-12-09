'use client';

import { useEffect } from 'react';

// Page-wide pointer effects: cross-highlight matching tech chips and a cursor spotlight on [data-spotlight].
export default function Interactions() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.portfolio');
    if (!root) return;

    const clear = () => {
      delete root.dataset.tech;
      root.querySelectorAll('.is-match, .has-match, [data-count]').forEach((element) => {
        element.classList.remove('is-match', 'has-match');
        element.removeAttribute('data-count');
      });
    };

    const over = (event: PointerEvent) => {
      const chip = (event.target as Element).closest<HTMLElement>('.pf-stack li');
      if (!chip) return;
      const tech = chip.textContent?.trim() ?? '';
      clear();
      root.dataset.tech = tech;
      const matches = [...root.querySelectorAll<HTMLElement>('.pf-stack li')].filter((item) => item.textContent?.trim() === tech);
      matches.forEach((item) => {
        item.classList.add('is-match');
        item.closest('.pf-work-item')?.classList.add('has-match');
      });
      chip.dataset.count = `In ${matches.length} project${matches.length === 1 ? '' : 's'}`;
    };

    const out = (event: PointerEvent) => {
      if ((event.target as Element).closest('.pf-stack li')) clear();
    };

    const move = (event: PointerEvent) => {
      const card = (event.target as Element).closest<HTMLElement>('[data-spotlight]');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };

    root.addEventListener('pointerover', over);
    root.addEventListener('pointerout', out);
    root.addEventListener('pointermove', move);
    return () => {
      root.removeEventListener('pointerover', over);
      root.removeEventListener('pointerout', out);
      root.removeEventListener('pointermove', move);
    };
  }, []);

  return null;
}
