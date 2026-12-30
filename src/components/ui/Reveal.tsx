'use client';
import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { useInView } from '@/lib/motion/useInView';

type Props = {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  id?: string;
  children?: ReactNode;
};

/**
 * Adds `is-on` once about 72px of the element is visible.
 * Children style their own start and end states (see globals.css).
 */
export function Reveal({ as = 'div', className, style, id, children }: Props) {
  const Tag = as as 'div';
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <Tag
      ref={ref}
      id={id}
      style={style}
      className={[className, inView && 'is-on'].filter(Boolean).join(' ') || undefined}
    >
      {children}
    </Tag>
  );
}
