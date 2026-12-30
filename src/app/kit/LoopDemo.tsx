'use client';
import { useEffect, useRef } from 'react';
import { onFrame } from '@/lib/motion/frame';
import { useInView } from '@/lib/motion/useInView';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import styles from './kit.module.css';

/** Proves the shared frame loop: runs only while on screen. */
export function LoopDemo() {
  const box = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const x = useRef(0);
  const inView = useInView(box, false);
  const reduced = useReducedMotion();
  const running = inView && !reduced;

  useEffect(() => {
    if (!running) return;
    return onFrame((dt) => {
      const track = box.current;
      if (!track || !dot.current) return;
      const width = track.clientWidth - 16;
      x.current = (x.current + (160 * dt) / 1000) % width;
      dot.current.style.transform = `translate3d(${x.current.toFixed(1)}px, 0, 0)`;
    });
  }, [running]);

  return (
    <div className={styles.loop} ref={box}>
      <span className={styles.loopDot} ref={dot} />
      <span className="t-label t-muted">{running ? 'frame loop: running' : 'frame loop: stopped'}</span>
    </div>
  );
}
