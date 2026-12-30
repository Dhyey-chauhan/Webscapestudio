'use client';
import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import type { WallTile } from '@/lib/content';
import { onCurtainUp } from '@/lib/curtain';
import { approach } from '@/lib/motion/approach';
import { onFrame } from '@/lib/motion/frame';
import { useInView } from '@/lib/motion/useInView';
import { useReducedMotion } from '@/lib/motion/useReducedMotion';
import styles from './Hero.module.css';

const SPEED = [20, 15, 24, 17]; // px per second
const START = [0.06, 0.52, 0.27, 0.71]; // so columns do not line up
const RATIO = { tall: 1.25, wide: 0.625 };
const CYCLE = 2800;
const TOUCH_HOLD = 7000;
const SERVER_COLS = 3;

type Placed = WallTile & { n: number };
type Active = { col: number; idx: number; n: number };

/** Tiles go to whichever column is shortest. Repeats the set until each column holds 3+. */
function distribute(tiles: WallTile[], cols: number): Placed[][] {
  let set: Placed[] = tiles.map((t, n) => ({ ...t, n }));
  while (set.length < cols * 3) set = set.concat(tiles.map((t, n) => ({ ...t, n })));
  const columns = Array.from({ length: cols }, () => ({ h: 0, items: [] as Placed[] }));
  for (const t of set) {
    const c = columns.reduce((a, b) => (b.h < a.h - 0.001 ? b : a));
    c.items.push(t);
    c.h += RATIO[t.shape];
  }
  return columns.map((c) => c.items);
}

type Props = { tiles: WallTile[]; words: string[]; children: ReactNode };

export function HeroScene({ tiles, words, children }: Props) {
  const [cols, setCols] = useState(SERVER_COLS);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState<Active | null>(null);
  const [cycleKey, setCycleKey] = useState(0);

  const wall = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const tracks = useRef<(HTMLDivElement | null)[]>([]);
  const halves = useRef<number[]>([]);
  const offset = useRef<number[]>([]);
  const factor = useRef<number[]>([]);
  const hovered = useRef(-1);
  const pointer = useRef({ x: 0, y: 0, lx: 0, ly: 0, on: false });
  const holdUntil = useRef(0);
  const lastCol = useRef(-1);
  const lastPointerType = useRef('mouse');

  const inView = useInView(wall, false);
  const reduced = useReducedMotion();
  const running = started && inView && !paused && !reduced;

  const columns = useMemo(() => distribute(tiles, cols), [tiles, cols]);

  // Column count comes from CSS. Redistribute before the entrance, while hidden.
  useEffect(() => {
    const read = () => {
      const el = wall.current;
      if (!el) return;
      const n = parseInt(getComputedStyle(el).getPropertyValue('--cols'), 10);
      if (n && n !== cols) setCols(n);
    };
    read();
    addEventListener('resize', read);
    return () => removeEventListener('resize', read);
  }, [cols]);

  // Entrance waits for the loader's curtain.
  useEffect(() => {
    let raf = 0;
    const stop = onCurtainUp(() => {
      raf = requestAnimationFrame(() => setStarted(true));
    });
    return () => {
      stop();
      cancelAnimationFrame(raf);
    };
  }, []);

  // Measure one set per column: tile heights plus all gaps, including the one between sets.
  useEffect(() => {
    halves.current = [];
    offset.current = [];
    factor.current = columns.map(() => 1);
    const ro = new ResizeObserver(() => {
      tracks.current.forEach((track, i) => {
        if (!track) return;
        const gap = parseFloat(getComputedStyle(track).rowGap) || 0;
        const half = (track.offsetHeight + gap) / 2;
        const wasUnset = !halves.current[i];
        halves.current[i] = half;
        if (wasUnset) offset.current[i] = START[i % 4] * half;
        else offset.current[i] %= half;
        place(track, i);
      });
    });
    tracks.current.forEach((t) => t && ro.observe(t));
    return () => ro.disconnect();
  }, [columns]);

  function place(track: HTMLDivElement, i: number) {
    const half = halves.current[i];
    if (!half) return;
    const y = i % 2 === 0 ? -offset.current[i] : offset.current[i] - half;
    track.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
  }

  // The loop: neighbouring columns move in opposite directions.
  useEffect(() => {
    if (!running) return;
    return onFrame((dt) => {
      tracks.current.forEach((track, i) => {
        const half = halves.current[i];
        if (!track || !half) return;
        const target = hovered.current === i ? 0.1 : 1;
        factor.current[i] = approach(factor.current[i] ?? 1, target, 0.07, dt);
        offset.current[i] = (offset.current[i] + (SPEED[i % 4] * factor.current[i] * dt) / 1000) % half;
        place(track, i);
      });
      const p = pointer.current;
      if (p.on && label.current) {
        p.lx = approach(p.lx, p.x, 0.24, dt);
        p.ly = approach(p.ly, p.y, 0.24, dt);
        label.current.style.transform = `translate3d(${p.lx.toFixed(1)}px, ${p.ly.toFixed(1)}px, 0)`;
      }
    });
  }, [running]);

  // Every 2.8s bring a visible tile forward, preferring the next column.
  const pickTile = useCallback(() => {
    const el = wall.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const maxY = innerWidth < 700 ? 0.74 : 0.6;
    for (let step = 1; step <= cols; step++) {
      const col = (lastCol.current + step) % cols;
      const track = tracks.current[col];
      if (!track) continue;
      const items = track.querySelectorAll<HTMLElement>('[data-tile]');
      for (let idx = 0; idx < items.length; idx++) {
        const r = items[idx].getBoundingClientRect();
        const centre = (r.top + r.height / 2 - box.top) / box.height;
        if (centre >= 0.1 && centre <= maxY) {
          lastCol.current = col;
          setActive({ col, idx, n: Number(items[idx].dataset.n) });
          setCycleKey((k) => k + 1);
          return;
        }
      }
    }
  }, [cols]);

  useEffect(() => {
    if (!started || reduced) return;
    pickTile();
    if (paused || !inView) return;
    const id = setInterval(() => {
      const el = wall.current;
      const focused = el?.contains(document.activeElement);
      if (hovered.current >= 0 || focused || performance.now() < holdUntil.current) return;
      pickTile();
    }, CYCLE);
    return () => clearInterval(id);
  }, [started, reduced, paused, inView, pickTile]);

  const onTileClick = (e: MouseEvent<HTMLAnchorElement>, col: number, idx: number, n: number) => {
    const isActive = active?.col === col && active.idx === idx;
    // Touch: first tap selects and holds; second tap opens.
    if (lastPointerType.current === 'touch' && !isActive) {
      e.preventDefault();
      holdUntil.current = performance.now() + TOUCH_HOLD;
      setActive({ col, idx, n });
      setCycleKey((k) => k + 1);
    }
  };

  const shown = tiles[active?.n ?? 0];
  const total = String(tiles.length).padStart(2, '0');

  return (
    <div className={`${styles.scene}${started ? ' is-on' : ''}`}>
      <div
        ref={wall}
        className={styles.wall}
        onPointerDown={(e) => (lastPointerType.current = e.pointerType)}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse') return;
          const box = e.currentTarget.getBoundingClientRect();
          const p = pointer.current;
          p.x = e.clientX - box.left;
          p.y = e.clientY - box.top;
          if (!p.on) {
            p.lx = p.x;
            p.ly = p.y;
            p.on = true;
          }
        }}
        onPointerLeave={() => {
          pointer.current.on = false;
          hovered.current = -1;
          wall.current?.removeAttribute('data-hovering');
        }}
      >
        <div className={styles.columns}>
          {columns.map((items, col) => (
            <div
              key={`${cols}-${col}`}
              className={styles.column}
              style={{ '--c': col } as React.CSSProperties}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse') return;
                hovered.current = col;
                wall.current?.setAttribute('data-hovering', '');
              }}
            >
              <div
                className={styles.track}
                ref={(el) => {
                  tracks.current[col] = el;
                }}
              >
                {[0, 1].map((copy) =>
                  items.map((t, i) => {
                    const idx = copy * items.length + i;
                    const isActive = active?.col === col && active.idx === idx;
                    const eager = copy === 0 && i < 2;
                    return (
                      <a
                        key={`${copy}-${i}`}
                        href={`#concept-${t.slug}`}
                        className={styles.tile}
                        data-tile
                        data-n={t.n}
                        data-shape={t.shape}
                        data-active={isActive || undefined}
                        aria-hidden={copy === 1 || undefined}
                        tabIndex={copy === 1 ? -1 : undefined}
                        onClick={(e) => onTileClick(e, col, idx, t.n)}
                      >
                        <Image
                          src={t.src}
                          alt={copy === 1 ? '' : t.alt}
                          width={1000}
                          height={t.shape === 'tall' ? 1250 : 625}
                          sizes="(max-width: 699px) 50vw, (min-width: 1920px) 25vw, 34vw"
                          loading={eager ? 'eager' : 'lazy'}
                          fetchPriority={eager ? 'high' : undefined}
                        />
                        <span className={styles.tag} aria-hidden="true">
                          <span className="t-label">{t.conceptIndex}</span> {t.concept}
                        </span>
                      </a>
                    );
                  }),
                )}
              </div>
            </div>
          ))}
        </div>
        <div ref={label} className={styles.pointerLabel} aria-hidden="true">
          View concept
        </div>
        <div className={styles.shade} aria-hidden="true" />
      </div>

      <div className={`wrap ${styles.content}`}>
        <div className={styles.copy}>{children}</div>

        <div className={styles.side}>
          <div className={styles.card} aria-live="polite">
            <div className={styles.cardTop}>
              <span className="t-label">
                Now showing {String((active?.n ?? 0) + 1).padStart(2, '0')} / {total}
              </span>
              <span className={`t-label ${styles.conceptTag}`}>Concept</span>
            </div>
            <p className={styles.cardName}>{shown.concept}</p>
            <p className={styles.cardTags}>{shown.tags.join(' • ')}</p>
            <span className={styles.progress} aria-hidden="true">
              <span key={cycleKey} data-run={running || undefined} />
            </span>
          </div>

          <div className={styles.foot}>
            <ul className={styles.words}>
              {words.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
            <button
              type="button"
              className={styles.pause}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              <span className="sr-only">{paused ? 'Play the moving screens' : 'Pause the moving screens'}</span>
              {paused ? (
                <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
              ) : (
                <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2h3v12H4zM9 2h3v12H9z" fill="currentColor" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
