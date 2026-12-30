import Image from 'next/image';
import { Chip } from '@/components/ui/Chip';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { team } from '@/content/sections';
import { people } from '@/lib/content';
import styles from './Team.module.css';

export function Team() {
  return (
    <section id="team" data-ground="night" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Eyebrow dot="accent">{team.eyebrow}</Eyebrow>
            <Heading text={team.heading} className="heading-gap" />
          </div>
        </div>
        <Reveal as="ul" className={styles.grid}>
          {people.map((p, i) => (
            <li
              key={p.name}
              className={`rise-up ${styles.card}`}
              style={{ '--delay': `${i * 140}ms` } as React.CSSProperties}
            >
              <div className={styles.portrait}>
                <Image src={p.photo.src} alt={p.photo.alt} width={1100} height={1467} sizes="(max-width: 699px) 92vw, 30vw" />
              </div>
              <div className={styles.body}>
                <p className="t-label t-muted">{p.role}</p>
                <h3 className={`t-card ${styles.name}`}>{p.name}</h3>
                <p className="t-body-l t-muted">{p.bio}</p>
                <div className={styles.skills}>
                  {p.skills.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
