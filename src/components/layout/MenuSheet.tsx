'use client';
import { useEffect, useRef } from 'react';
import { site } from '@/content/site';
import styles from './MenuSheet.module.css';

type Props = { open: boolean; onClose: () => void; onNavigate: () => void };

const links = [...site.nav, { label: 'Contact', href: '#contact' }];

/** Full-screen night sheet below 1100px. Traps focus, closes on Escape. */
export function MenuSheet({ open, onClose, onNavigate }: Props) {
  const sheet = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const el = sheet.current;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    el?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close.current();
        return;
      }
      if (e.key !== 'Tab' || !el) return;
      // Keep focus inside the sheet and the header's close button.
      const header = document.querySelector('header');
      const focusable = [
        ...(header?.querySelectorAll<HTMLElement>('button[aria-controls="menu-sheet"]') ?? []),
        ...el.querySelectorAll<HTMLElement>('a'),
      ];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = '';
      removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      ref={sheet}
      id="menu-sheet"
      className={styles.sheet}
      data-open={open || undefined}
      data-ground="night"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={!open}
    >
      <nav className={styles.inner} aria-label="Menu">
        <ul className={styles.links}>
          {links.map((item, i) => (
            <li key={item.href} style={{ '--i': i } as React.CSSProperties}>
              <a href={item.href} onClick={onNavigate}>
                <span className="t-label">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className={styles.foot}>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {site.phones.map((p) => (
            <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
          ))}
        </div>
      </nav>
    </div>
  );
}
