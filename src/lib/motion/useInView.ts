'use client';
import { useEffect, useState, type RefObject } from 'react';

/** once: true for reveals; false to run a loop only while on screen. */
export function useInView(ref: RefObject<Element | null>, once = true): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const height = Math.max(1, el.getBoundingClientRect().height);
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) io.disconnect();
      },
      { threshold: once ? Math.min(0.3, 72 / height) : 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once]);

  return inView;
}
