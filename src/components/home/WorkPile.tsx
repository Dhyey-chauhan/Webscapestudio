'use client';
import { useRef, type ReactNode } from 'react';
import { clamp01 } from '@/lib/motion/approach';
import { useProgress } from '@/lib/motion/useProgress';
import styles from './Work.module.css';

const PILED = '(min-width: 960px) and (min-height: 761px) and (prefers-reduced-motion: no-preference)';

/**
 * position: sticky piles the cards. This only fades the text of a card
 * in step with how much of it the next card covers.
 */
export function WorkPile({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);

  useProgress(list, (_rect, el) => {
    const cards = el.querySelectorAll<HTMLElement>(':scope > li');
    const piled = matchMedia(PILED).matches;
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      const body = card.querySelector<HTMLElement>('[data-body]');
      if (!next || !piled) {
        card.style.removeProperty('--cover');
        if (body) body.style.visibility = '';
        return;
      }
      const a = card.getBoundingClientRect();
      const b = next.getBoundingClientRect();
      const cover = clamp01((a.bottom - b.top) / a.height);
      card.style.setProperty('--cover', cover.toFixed(3));
      // A covered link must not take focus.
      if (body) body.style.visibility = cover >= 0.8 ? 'hidden' : '';
    });
  });

  return (
    <ol ref={list} className={styles.list}>
      {children}
    </ol>
  );
}
