'use client';
import Image from 'next/image';
import { Fragment, useRef } from 'react';
import { clamp01 } from '@/lib/motion/approach';
import { useProgress } from '@/lib/motion/useProgress';
import styles from './About.module.css';

type Pill = { after: number; src: string };
type Props = { text: string; pills: Pill[] };

/** Each word goes from 58% to full ink as the sentence is scrolled through. */
export function AboutStatement({ text, pills }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(/\s+/);

  useProgress(ref, (rect, el, vh) => {
    const p = clamp01((0.9 * vh - rect.top) / (0.55 * vh + 0.6 * rect.height));
    el.style.setProperty('--p', p.toFixed(3));
  });

  return (
    <p ref={ref} className={`t-statement ${styles.statement}`}>
      {words.map((word, i) => {
        const pill = pills.find((p) => p.after === i);
        return (
          <Fragment key={i}>
            <span className={styles.word} style={{ '--a': (i / words.length).toFixed(3) } as React.CSSProperties}>
              {word}
            </span>{' '}
            {pill && (
              <>
                <span className={styles.pill} aria-hidden="true">
                  <Image src={pill.src} alt="" width={240} height={156} sizes="120px" />
                </span>{' '}
              </>
            )}
          </Fragment>
        );
      })}
    </p>
  );
}
