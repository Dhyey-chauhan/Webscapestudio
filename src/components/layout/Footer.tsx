import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { services } from '@/content/sections';
import { site } from '@/content/site';
import styles from './Footer.module.css';

async function buildYear() {
  'use cache';
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await buildYear();
  const letters = 'WEBSCAPESTUDIO'.split('');

  return (
    <footer data-ground="night" className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.statement}>
            <p className={styles.big}>Tell us what you want to build.</p>
            <Button href={site.cta.href}>{site.cta.label}</Button>
          </div>

          <nav className={styles.cols} aria-label="Footer">
            <div>
              <h2 className="t-label t-muted">Sections</h2>
              <ul>
                {site.nav.map((n) => (
                  <li key={n.href}><a href={n.href}>{n.label}</a></li>
                ))}
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div>
              <h2 className="t-label t-muted">Services</h2>
              <ul>
                {services.items.map((s) => (
                  <li key={s.name}><a href="#services">{s.name}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="t-label t-muted">Social</h2>
              <ul>
                {site.instagram.map((ig) => (
                  <li key={ig.handle}>
                    <a href={ig.url} target="_blank" rel="noopener noreferrer">Instagram · {ig.handle}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="t-label t-muted">Contact</h2>
              <ul>
                <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
                {site.phones.map((p) => (
                  <li key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a></li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>

      <div aria-hidden="true">
        <Reveal className={styles.wordmark}>
          <span className={styles.letters}>
            {letters.map((l, i) => (
              <span key={i} className="rise">
                <span style={{ transitionDelay: `${i * 55}ms` }}>{l}</span>
              </span>
            ))}
          </span>
        </Reveal>
      </div>

      <div className={`wrap ${styles.bottom}`}>
        <p>© {year} {site.name}. {site.tagline}</p>
        <a href="/privacy">Privacy</a>
      </div>
    </footer>
  );
}
