import { Eyebrow } from '@/components/ui/Eyebrow';
import { Reveal } from '@/components/ui/Reveal';
import { about } from '@/content/sections';
import { concepts } from '@/lib/content';
import { AboutStatement } from './AboutStatement';
import styles from './About.module.css';

export function About() {
  // Small concept pictures sit inside the sentence after these words.
  const pills = [
    { after: 5, src: concepts[0].card.src },
    { after: 11, src: concepts[1].card.src },
    { after: 15, src: concepts[2].card.src },
  ];

  return (
    <section id="about" data-ground="paper" className="section">
      <div className="wrap">
        <Eyebrow dot="accent">{about.eyebrow}</Eyebrow>
        <AboutStatement text={about.statement} pills={pills} />

        <div className={styles.below}>
          <Reveal as="ol" className={styles.pillars}>
            {about.pillars.map((p, i) => (
              <li key={p} className="fade-up" style={{ '--delay': `${i * 90}ms` } as React.CSSProperties}>
                <span className="t-label t-muted">{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.pillar}>{p}</span>
              </li>
            ))}
          </Reveal>

          <Reveal className={styles.purpose}>
            <div className="fade-up">
              <h3 className="t-label t-muted">Vision</h3>
              <p className="t-body-l">{about.vision}</p>
            </div>
            <div className="fade-up" style={{ '--delay': '120ms' } as React.CSSProperties}>
              <h3 className="t-label t-muted">Mission</h3>
              <p className="t-body-l">{about.mission}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
