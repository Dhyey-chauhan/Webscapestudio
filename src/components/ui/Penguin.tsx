'use client';
import { useEffect, useRef } from 'react';
import { approach } from '@/lib/motion/approach';
import { onFrame } from '@/lib/motion/frame';
import { useInView } from '@/lib/motion/useInView';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import styles from './Penguin.module.css';

const REACH = 420; // px from the penguin at which the head is almost fully turned

/**
 * A penguin that looks at the pointer, or at the last tap on a touch screen.
 * It sets --x and --y from -1 to 1; the CSS moves each layer by a different
 * amount, which reads as the head turning. Decorative, never catches clicks.
 */
export function Penguin({ className }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null);
  const inView = useInView(svg, false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = svg.current;
    if (!el || !inView || reduced) return;

    let pointer: { x: number; y: number } | null = null;
    let x = 0;
    let y = 0;
    const look = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
    };
    const rest = () => {
      pointer = null;
    };

    addEventListener('pointermove', look, { passive: true });
    addEventListener('pointerdown', look, { passive: true });
    document.documentElement.addEventListener('pointerleave', rest);
    const stop = onFrame((dt) => {
      let tx = 0;
      let ty = 0;
      if (pointer) {
        // Measured every frame, so it keeps looking at the pointer while the page scrolls.
        const r = el.getBoundingClientRect();
        tx = Math.tanh((pointer.x - (r.left + r.width / 2)) / REACH * 1.6);
        ty = Math.tanh((pointer.y - (r.top + r.height * 0.45)) / REACH * 1.6);
      }
      if (Math.abs(tx - x) + Math.abs(ty - y) < 0.002) return;
      x = approach(x, tx, 0.13, dt);
      y = approach(y, ty, 0.13, dt);
      el.style.setProperty('--x', x.toFixed(3));
      el.style.setProperty('--y', y.toFixed(3));
    });

    return () => {
      stop();
      removeEventListener('pointermove', look);
      removeEventListener('pointerdown', look);
      document.documentElement.removeEventListener('pointerleave', rest);
    };
  }, [inView, reduced]);

  const head = 'M100 22C146 22 168 52 168 90C168 130 140 150 100 150C60 150 32 130 32 90C32 52 54 22 100 22Z';
  const body = 'M58 128C36 148 30 176 30 212H170C170 176 164 148 142 128Z';

  return (
    <svg ref={svg} viewBox="0 0 200 200" className={`${styles.penguin} ${className ?? ''}`} aria-hidden="true">
      <g className={styles.body}>
        <path d={body} className={styles.edge} />
        <path d={body} fill="#262b45" />
        <path d="M100 138C70 138 56 166 56 212H144C144 166 130 138 100 138Z" fill="#fff" />
        <path d="M40 158C22 172 16 190 18 210H38C36 190 40 172 50 160Z" fill="#1b1f35" className={styles.wingLeft} />
        <path d="M160 158C178 172 184 190 182 210H162C164 190 160 172 150 160Z" fill="#1b1f35" className={styles.wingRight} />
      </g>

      <g className={styles.head}>
        <g className={styles.tuft}>
          <path d="M92 28C86 16 90 8 98 5C96 12 99 16 102 18C104 12 109 9 115 9C110 15 111 22 109 29Z" className={styles.edge} />
          <path d="M92 28C86 16 90 8 98 5C96 12 99 16 102 18C104 12 109 9 115 9C110 15 111 22 109 29Z" fill="#262b45" />
        </g>
        <path d={head} className={styles.edge} />
        <path d={head} fill="#262b45" />

        <g className={styles.face}>
          <path
            d="M100 62C92 48 78 44 66 50C50 58 46 80 50 100C55 126 76 140 100 140C124 140 145 126 150 100C154 80 150 58 134 50C122 44 108 48 100 62Z"
            fill="#fff"
          />
        </g>

        <g className={styles.cheeks} fill="#ff9d94" opacity=".75">
          <ellipse cx="61" cy="111" rx="10" ry="6.500" />
          <ellipse cx="139" cy="111" rx="10" ry="6.500" />
        </g>

        <g className={styles.eyes}>
          <g className={styles.eyeLeft}>
            <g className={styles.blink}>
              <ellipse cx="75" cy="87" rx="12" ry="15" fill="#12142a" />
              <g className={styles.shine} fill="#fff">
                <circle cx="78" cy="81" r="5" />
                <circle cx="71" cy="93" r="2.400" />
              </g>
            </g>
          </g>
          <g className={styles.eyeRight}>
            <g className={styles.blink}>
              <ellipse cx="125" cy="87" rx="12" ry="15" fill="#12142a" />
              <g className={styles.shine} fill="#fff">
                <circle cx="128" cy="81" r="5" />
                <circle cx="121" cy="93" r="2.400" />
              </g>
            </g>
          </g>
        </g>

        <g className={styles.beak}>
          <path d="M90 113C94 124 106 124 110 113Z" fill="#d96a1e" />
          <path d="M84 109C88 99 112 99 116 109C112 117 88 117 84 109Z" fill="#ff9838" />
          <path d="M92 106C96 103 103 103 107 105" fill="none" stroke="#ffc68c" strokeWidth="2.500" strokeLinecap="round" />
        </g>
      </g>

      {/* Scarf in the brand blue hides the join between head and body */}
      <g className={styles.scarf}>
        <path d="M50 141C76 158 124 158 150 141C156 147 156 155 151 160C124 176 76 176 49 160C44 155 44 147 50 141Z" fill="#3d5afe" />
        <path d="M124 164L146 158L154 190L134 195Z" fill="#2f48dc" />
      </g>
    </svg>
  );
}
