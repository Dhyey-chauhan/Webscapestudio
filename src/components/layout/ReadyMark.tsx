'use client';
import { useEffect } from 'react';

/** Marks the page ready so the boot script's 3s fallback does not fire. */
export function ReadyMark() {
  useEffect(() => {
    document.documentElement.classList.add('ready');
  }, []);
  return null;
}
