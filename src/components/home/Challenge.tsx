import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { challenge } from '@/content/sections';
import styles from './Challenge.module.css';

export function Challenge() {
  return (
    <section id="challenge" data-ground="night" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Eyebrow dot="accent">{challenge.eyebrow}</Eyebrow>
            <Heading text={challenge.heading} className={styles.headingGap} />
          </div>
          <Reveal className="section-head__side">
            <p className="t-body-l t-muted fade-up">{challenge.intro}</p>
          </Reveal>
        </div>

        <Reveal as="ul" className={styles.problems}>
          {challenge.problems.map((p, i) => (
            <li key={p.title} className={`rise-up ${styles.problem}`} style={{ '--delay': `${i * 120}ms` } as React.CSSProperties}>
              <span className="t-label t-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.problemTitle}>{p.title}</h3>
              <p className="t-body t-muted">{p.text}</p>
            </li>
          ))}
        </Reveal>

        <Heading text={challenge.bridge} className={styles.bridge} />

        <Reveal as="ul" className={styles.approach}>
          {challenge.approach.map((a, i) => (
            <li key={a.title} style={{ '--delay': `${i * 140}ms` } as React.CSSProperties}>
              <span className={styles.rule} aria-hidden="true" />
              <h3 className={`fade-up ${styles.approachTitle}`}>{a.title}</h3>
              <p className="t-body-l t-muted fade-up">{a.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
