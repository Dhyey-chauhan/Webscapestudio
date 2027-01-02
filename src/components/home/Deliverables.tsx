'use client';
import Image from 'next/image';
import { useState } from 'react';
import styles from './Deliverables.module.css';

type Item = { title: string; text: string; image: string; alt: string };

/** One open at a time; the picture is replaced by a wipe from below. */
export function Deliverables({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);

  const choose = (i: number) => {
    if (i === open) return;
    setPrev(open);
    setOpen(i);
  };

  return (
    <div className={styles.layout}>
      <div className={styles.pictureCol}>
        <div className={styles.picture}>
          {items.map((item, i) => (
            <div
              key={item.image}
              className={styles.layer}
              data-on={i === open || undefined}
              data-prev={i === prev || undefined}
            >
              <Image src={item.image} alt={item.alt} width={1200} height={1410} quality={90} sizes="(max-width: 1099px) 40vw, 34vw" />
            </div>
          ))}
        </div>
      </div>

      <ol className={styles.list}>
        {items.map((item, i) => {
          const isOpen = i === open;
          return (
            <li key={item.title} className={styles.row} data-open={isOpen || undefined}>
              <h3>
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={`deliverable-${i}`}
                  id={`deliverable-${i}-trigger`}
                  onClick={() => choose(i)}
                >
                  <span className={`t-label ${styles.index}`}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={`t-accordion ${styles.name}`}>{item.title}</span>
                  <span className={styles.icon} aria-hidden="true" />
                </button>
              </h3>
              <div
                id={`deliverable-${i}`}
                role="region"
                aria-labelledby={`deliverable-${i}-trigger`}
                className={styles.panel}
              >
                <div className={styles.panelInner}>
                  <p className="t-body-l t-muted">{item.text}</p>
                  <div className={styles.inlinePicture}>
                    <Image src={item.image} alt="" width={1200} height={1410} quality={90} sizes="92vw" />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
