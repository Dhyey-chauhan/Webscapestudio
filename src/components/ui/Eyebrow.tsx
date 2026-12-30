import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import styles from './Eyebrow.module.css';

type Props = { children: ReactNode; dot?: 'live' | 'accent'; className?: string };

/** Small mono label above a heading. Fades in and moves up 10px. */
export function Eyebrow({ children, dot, className }: Props) {
  return (
    <Reveal as="p" className={['t-label', 'fade-up', styles.eyebrow, className].filter(Boolean).join(' ')}>
      {dot && <span className={`${styles.dot} ${styles[dot]}`} aria-hidden="true" />}
      {children}
    </Reveal>
  );
}
