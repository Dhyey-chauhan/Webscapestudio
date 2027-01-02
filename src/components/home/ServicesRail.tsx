'use client';
import { useRef, type FocusEvent, type ReactNode } from 'react';
import { approach, clamp01 } from '@/lib/motion/approach';
import { useInView } from '@/lib/motion/useInView';
import { useProgress } from '@/lib/motion/useProgress';
import styles from './Services.module.css';

/** Sideways distance. Pinned, scrollWidth shrinks as the track moves, so use the track's own width. */
function travelOf(row: HTMLElement, pinned: boolean) {
  const track = row.firstElementChild as HTMLElement;
  return (pinned ? track.offsetWidth : row.scrollWidth) - row.clientWidth;
}

/**
 * Slides the cards sideways while the row is pinned. The CSS decides when it
 * pins; on phones, tablets, short windows and with reduced motion it is a swipe row.
 */
export function ServicesRail({ count, children }: { count: number; children: ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const now = useRef<HTMLSpanElement>(null);
  const shown = useRef<number | null>(null);
  const lastFrame = useRef(0);
  const inView = useInView(row); // the row, not the track: most of the track is off screen

  useProgress(outer, (rect) => {
    if (!pin.current || !row.current) return;
    const pinRect = pin.current.getBoundingClientRect();
    const room = rect.height - pinRect.height; // 0 when the row is not pinned
    const travel = travelOf(row.current, room > 1);

    const time = performance.now();
    const dt = Math.min(64, time - lastFrame.current);
    lastFrame.current = time;

    let p: number;
    if (room > 1) {
      const target = clamp01((pinRect.top - rect.top) / room);
      p = shown.current === null ? target : approach(shown.current, target, 0.16, dt);
      if (Math.abs(target - p) < 0.0003) p = target;
      pin.current.style.setProperty('--x', `${(-p * travel).toFixed(1)}px`);
    } else {
      p = travel > 0 ? clamp01(row.current.scrollLeft / travel) : 0;
    }
    if (p === shown.current) return;
    shown.current = p;
    pin.current.style.setProperty('--p', p.toFixed(4));
    if (now.current) now.current.textContent = String(Math.round(p * (count - 1)) + 1);
  });

  // Tabbing to a button in an off-screen card scrolls the page to that card.
  const onFocus = (e: FocusEvent) => {
    if (!outer.current || !pin.current || !row.current || !e.target.matches(':focus-visible')) return;
    const room = outer.current.offsetHeight - pin.current.offsetHeight;
    const card = e.target.closest('article');
    if (room <= 1 || !card) return;
    const travel = travelOf(row.current, true);
    const start = outer.current.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(pin.current).top);
    scrollTo({ top: start + clamp01(card.offsetLeft / travel) * room });
  };

  return (
    <div ref={outer} className={styles.rail} onFocus={onFocus}>
      <div ref={pin} className={styles.pin}>
        <div ref={row} className={styles.row}>
          <div className={`${styles.track} ${inView ? 'is-on' : ''}`}>{children}</div>
        </div>
        <div className={`t-label ${styles.marker}`} aria-hidden="true">
          <span><span ref={now}>1</span> / {count}</span>
          <span className={styles.bar} />
        </div>
      </div>
    </div>
  );
}
