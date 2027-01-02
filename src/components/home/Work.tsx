import Image from 'next/image';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { work } from '@/content/concepts';
import { concepts } from '@/lib/content';
import { WorkPile } from './WorkPile';
import styles from './Work.module.css';

export function Work() {
  const [lead, ...rest] = work.closing.split(': ');

  return (
    <section id="work" data-ground="paper-2" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Eyebrow dot="accent">{work.eyebrow}</Eyebrow>
            <Heading text={work.heading} className={styles.headingGap} />
          </div>
          <Reveal className="section-head__side">
            <p className="t-body-l t-muted fade-up">{work.intro}</p>
          </Reveal>
        </div>

        <WorkPile>
          {concepts.map((c, i) => (
            <li
              key={c.slug}
              id={`concept-${c.slug}`}
              className={styles.card}
              data-ground={c.tone}
              style={{ '--i': i } as React.CSSProperties}
            >
              <div className={styles.picture}>
                <Image
                  src={c.card.src}
                  alt={c.card.alt}
                  width={1800}
                  height={1170}
                  quality={90}
                  sizes="(max-width: 959px) 92vw, 60vw"
                />
              </div>
              <div className={styles.body} data-body>
                <div className={styles.meta}>
                  <span className="t-label">{c.index} / {String(concepts.length).padStart(2, '0')}</span>
                  <span className={`t-label ${styles.concept}`}>Concept</span>
                </div>
                <h3 className={`t-card ${styles.name}`}>{c.name}</h3>
                <p className={`t-body ${styles.summary}`}>{c.summary}</p>
                <ul className={styles.tags}>
                  {c.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </WorkPile>

        <Reveal className={styles.closing}>
          <p className="t-label t-muted fade-up">{lead}</p>
          <p className={`fade-up ${styles.closingText}`} style={{ '--delay': '120ms' } as React.CSSProperties}>
            {rest.join(': ')}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
