'use client';
import { useEffect, useRef, type RefObject } from 'react';
import { onFrame } from './frame';

type OnChange = (rect: DOMRect, el: HTMLElement, vh: number) => void;

/**
 * Calls onChange once per frame while the element is near the screen.
 * onChange should write CSS variables, never React state.
 */
export function useProgress(ref: RefObject<HTMLElement | null>, onChange: OnChange) {
  const handler = useRef(onChange);
  useEffect(() => {
    handler.current = onChange;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stop: (() => void) | null = null;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stop) {
          stop = onFrame(() => handler.current(el.getBoundingClientRect(), el, innerHeight));
        } else if (!entry.isIntersecting && stop) {
          stop();
          stop = null;
        }
      },
      { rootMargin: '25% 0px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop?.();
    };
  }, [ref]);
}
