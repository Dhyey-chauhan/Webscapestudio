'use client';
import { useEffect, useState } from 'react';
import styles from './Loader.module.css';

const COUNT_MS = 1250;
const LIFT_MS = 900 + 3 * 70;

/**
 * First visit in a session only. An inline script decides before first paint
 * by adding `curtain` to <html>; this only plays it and lifts it.
 */
export function Loader() {
  const [count, setCount] = useState(0);
  const [lifting, setLifting] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains('curtain')) return;

    let raf = 0;
    let done = false;
    const timers: number[] = [];

    const finish = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      setCount(100);
      setLifting(true);
      try {
        sessionStorage.setItem('wss-seen', '1');
      } catch {}
      // The hero starts as the columns begin to lift.
      timers.push(
        window.setTimeout(() => dispatchEvent(new Event('curtainup')), 150),
        window.setTimeout(() => html.classList.remove('curtain'), LIFT_MS + 50),
      );
    };

    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);

    // A click or any key skips it.
    addEventListener('pointerdown', finish, { once: true });
    addEventListener('keydown', finish, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      removeEventListener('pointerdown', finish);
      removeEventListener('keydown', finish);
    };
  }, []);

  return (
    <div className={styles.loader} data-lifting={lifting || undefined} aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={styles.column} style={{ '--i': i } as React.CSSProperties} />
      ))}
      <div className={styles.center}>
        <div className={styles.tiles}>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} style={{ '--i': i } as React.CSSProperties} />
          ))}
        </div>
        <span className={styles.word}>WebScapeStudio</span>
        <span className={`t-label ${styles.count}`}>
          {String(count).padStart(3, '0')}
        </span>
      </div>
    </div>
  );
}
