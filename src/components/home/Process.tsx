import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { process } from '@/content/sections';
import styles from './Process.module.css';

const HANG = [26, 64, 118]; // cards hang at different heights

export function Process() {
  const last = process.steps.length - 1;

  return (
    <section id="process" data-ground="paper" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Eyebrow dot="accent">{process.eyebrow}</Eyebrow>
            <Heading text={process.heading} className="heading-gap" />
          </div>
          <Reveal className="section-head__side">
            <p className="t-body-l t-muted fade-up">{process.intro}</p>
          </Reveal>
        </div>

        <Reveal className={styles.track}>
          <div className={styles.ruler} aria-hidden="true">
            <span className={styles.line} />
          </div>
          <ol className={styles.steps}>
            {process.steps.map((s, i) => (
              <li
                key={s.title}
                className={styles.step}
                style={{ '--hang': `${HANG[i % 3]}px`, '--delay': `${400 + i * 420}ms` } as React.CSSProperties}
              >
                <span className={styles.stem} aria-hidden="true" />
                <div className={styles.card} data-ground={i === last ? 'accent' : 'white'}>
                  <span className="t-label t-muted">Step {String(i + 1).padStart(2, '0')}</span>
                  <span className={`t-numeral ${styles.numeral}`} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className={styles.title}>{s.title}</h3>
                  <p className="t-body t-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
