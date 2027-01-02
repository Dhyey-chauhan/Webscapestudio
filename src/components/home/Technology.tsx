import { Chip } from '@/components/ui/Chip';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { technology } from '@/content/sections';
import styles from './Technology.module.css';

export function Technology() {
  return (
    <section id="technology" data-ground="night" className="section">
      <div className={`wrap ${styles.layout}`}>
        <div>
          <Eyebrow dot="accent">{technology.eyebrow}</Eyebrow>
          <Heading text={technology.heading} className="heading-gap" />
          <Reveal as="ul" className={styles.qualities}>
            {technology.qualities.map((q, i) => (
              <li key={q.title} className="fade-up" style={{ '--delay': `${i * 90}ms` } as React.CSSProperties}>
                <h3 className={styles.qTitle}>{q.title}</h3>
                <p className="t-body t-muted">{q.text}</p>
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal as="dl" className={styles.stack}>
          {technology.stack.map((row, i) => (
            <div key={row.area} className={`rise-up ${styles.row}`} style={{ '--delay': `${i * 90}ms` } as React.CSSProperties}>
              <dt className="t-label t-muted">{row.area}</dt>
              <dd className={styles.tools}>
                {row.tools.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
