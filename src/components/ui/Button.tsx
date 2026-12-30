'use client';
import { useEffect, useRef, type PointerEvent, type ReactNode, type RefObject } from 'react';
import { addMagnet } from '@/lib/motion/magnet';
import styles from './Button.module.css';

type Props = {
  children: ReactNode;
  variant?: 'solid' | 'ink' | 'ghost';
  size?: 'md' | 'sm';
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
};

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

/** Pill button: circle fill from the pointer, arrow swap and magnet. */
export function Button({
  children,
  variant = 'solid',
  size = 'md',
  href,
  type = 'button',
  onClick,
  disabled,
  className,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    return el ? addMagnet(el) : undefined;
  }, []);

  const setOrigin = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--bx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--by', `${e.clientY - r.top}px`);
  };

  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ');
  const inner = (
    <>
      <span className={styles.fill} aria-hidden="true" />
      <span className={styles.label}>{children}</span>
      <span className={styles.icon} aria-hidden="true">
        <span className={styles.arrows}>
          <Arrow />
          <Arrow />
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        onPointerEnter={setOrigin}
        onPointerLeave={setOrigin}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as RefObject<HTMLButtonElement>}
      type={type}
      className={classes}
      onPointerEnter={setOrigin}
      onPointerLeave={setOrigin}
      onClick={onClick}
      disabled={disabled}
    >
      {inner}
    </button>
  );
}
