import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { services } from '@/content/sections';
import { ServicesRail } from './ServicesRail';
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

        <ServicesRail count={services.items.length}>
          {services.items.map((s, i) => (
            <article
              key={s.name}
              className={`rise-up ${styles.card}`}
              data-ground={s.tone}
              style={{ '--delay': `${Math.min(i, 2) * 140}ms` } as React.CSSProperties}
            >
              <div className={styles.picture}>
                <Image src={s.image.src} alt={s.image.alt} width={1800} height={1170} quality={90} sizes="(max-width: 619px) 84vw, (max-width: 1099px) 520px, 50vw" />
              </div>
              <div className={styles.body}>
                <span className="t-label t-muted">{String(i + 1).padStart(2, '0')}</span>
                <h3 className={`t-card ${styles.name}`}>{s.name}</h3>
                <p className="t-body t-muted">{s.text}</p>
                <div className={styles.foot}>
                  <div className={styles.chips}>
                    {s.tags.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                  <Button href="#contact" variant="ink" size="sm">
                    Start a Project
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </ServicesRail>
      </div>
    </section>
  );
}
