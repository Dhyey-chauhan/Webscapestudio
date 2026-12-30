import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { services } from '@/content/sections';
import styles from './Services.module.css';

export function Services() {
  return (
    <section id="services" data-ground="paper-2" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Eyebrow dot="accent">{services.eyebrow}</Eyebrow>
            <Heading text={services.heading} className={styles.headingGap} />
          </div>
          <Reveal className="section-head__side">
            <p className="t-body-l t-muted fade-up">{services.intro}</p>
          </Reveal>
        </div>

        <Reveal className={styles.grid}>
          {services.items.map((s, i) => (
            <article
              key={s.name}
              className={`rise-up ${styles.card}`}
              data-ground={s.tone}
              style={{ '--delay': `${i * 140}ms` } as React.CSSProperties}
            >
              <div className={styles.picture}>
                <Image src={s.image.src} alt={s.image.alt} width={1800} height={1170} sizes="(max-width: 809px) 92vw, 46vw" />
              </div>
              <div className={styles.body}>
                <span className="t-label t-muted">{String(i + 1).padStart(2, '0')}</span>
                <h3 className={`t-card ${styles.name}`}>{s.name}</h3>
                <p className="t-body-l t-muted">{s.text}</p>
                <div className={styles.chips}>
                  {s.tags.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                <Button href="#contact" variant="ink" className={styles.button}>
                  Start a Project
                </Button>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
