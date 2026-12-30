'use client';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { site } from '@/content/site';
import { MenuSheet } from './MenuSheet';
import { Wordmark } from './Wordmark';
import styles from './Header.module.css';

type Tone = 'light' | 'dark';

const navIds = new Set(site.nav.map((n) => n.href.slice(1)));

export function Header() {
  const [tone, setTone] = useState<Tone>('dark');
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  // Colour and active link come from the section under the header's middle line.
  useEffect(() => {
    let io: IntersectionObserver | null = null;

    const build = () => {
      io?.disconnect();
      const mid = innerWidth < 700 ? 34 : 42;
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            const ground = el.dataset.ground;
            setTone(ground === 'night' || ground === 'accent' ? 'dark' : 'light');
            setActive(navIds.has(el.id) ? el.id : null);
          }
        },
        { rootMargin: `-${mid}px 0px -${innerHeight - mid - 1}px 0px` },
      );
      document
        .querySelectorAll('main > [data-ground], footer[data-ground]')
        .forEach((el) => io!.observe(el));
    };

    build();
    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(build, 150);
    };
    addEventListener('resize', onResize);
    return () => {
      io?.disconnect();
      removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={styles.header}
        data-tone={menuOpen ? 'dark' : tone}
        data-scrolled={scrolled || undefined}
      >
        <a href="#top" className={styles.logo} aria-label={`${site.name}, back to top`}>
          <Wordmark />
        </a>

        <nav className={styles.nav} aria-label="Main">
          <ul>
            {site.nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={styles.link}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.end}>
          <Button href={site.cta.href} size="sm" className={styles.cta}>
            {site.cta.label}
          </Button>
          <button
            ref={menuButton}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="menu-sheet"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
            <span className={styles.bars} data-open={menuOpen || undefined} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <MenuSheet
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          menuButton.current?.focus();
        }}
        onNavigate={() => setMenuOpen(false)}
      />
    </>
  );
}
