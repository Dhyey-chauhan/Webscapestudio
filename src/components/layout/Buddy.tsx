'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Penguin } from '@/components/ui/Penguin';
import { buddy } from '@/content/buddy';
import { onCurtainUp } from '@/lib/curtain';
import styles from './Buddy.module.css';

const SHOW_MS = 6000;

/**
 * The penguin in the corner. It stays while the page scrolls and says one line
 * per section, once. Closing the bubble keeps it quiet; a click makes it talk again.
 */
export function Buddy() {
  const [ready, setReady] = useState(false);
  const [tucked, setTucked] = useState(false); // out of the way while someone types
  const [open, setOpen] = useState(false);
  const [line, setLine] = useState(buddy.top);
  const [hearts, setHearts] = useState(0);
  const section = useRef('top');
  const quiet = useRef(false);
  const timer = useRef(0);
  const button = useRef<HTMLButtonElement>(null);

  const say = useCallback((id: string) => {
    setLine(buddy[id]);
    setOpen(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), SHOW_MS);
  }, []);

  useEffect(() => {
    const said = new Set<string>();
    let io: IntersectionObserver | undefined;
    const stop = onCurtainUp(() => {
      setReady(true);
      // A section counts as current when it crosses the middle of the screen.
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const id = entry.target.id;
            section.current = id;
            if (quiet.current || said.has(id)) continue;
            // On small screens the bubble would cover the page, so it waits for a tap.
            if (innerWidth < 700 || innerHeight < 500) continue;
            said.add(id);
            say(id);
          }
        },
        { rootMargin: '-50% 0px -50% 0px' },
      );
      for (const id of Object.keys(buddy)) {
        const el = document.getElementById(id);
        if (el) io.observe(el);
      }
    });

    const typing = (e: FocusEvent) =>
      setTucked(e.type === 'focusin' && (e.target as Element).matches('input:not([type=radio]), textarea'));
    addEventListener('focusin', typing);
    addEventListener('focusout', typing);

    return () => {
      stop();
      io?.disconnect();
      clearTimeout(timer.current);
      removeEventListener('focusin', typing);
      removeEventListener('focusout', typing);
    };
  }, [say]);

  const close = () => {
    quiet.current = true;
    clearTimeout(timer.current);
    setOpen(false);
    button.current?.focus({ preventScroll: true });
  };

  const greet = () => {
    setHearts((n) => n + 1);
    say(section.current);
  };

  return (
    <aside className={styles.buddy} data-ready={(ready && !tucked) || undefined} aria-label="Penguin helper">
      <div className={styles.bubble} data-open={open || undefined} inert={!open}>
        <p>{line}</p>
        <button type="button" className={styles.close} onClick={close} aria-label="Close message">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M3.500 3.500l9 9M12.500 3.500l-9 9" fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <button ref={button} type="button" className={styles.character} onClick={greet} aria-label="Say hello to the penguin">
        <Penguin className={styles.penguin} />
        {hearts > 0 && (
          <svg key={hearts} className={styles.heart} viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 20.500C5 15.500 2.500 12 2.500 8.500A4.800 4.800 0 0 1 12 6.700a4.800 4.800 0 0 1 9.500 1.800C21.500 12 19 15.500 12 20.500z"
              fill="#f04452"
              stroke="#fff"
              strokeWidth="2"
            />
          </svg>
        )}
      </button>
    </aside>
  );
}
