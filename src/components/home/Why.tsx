import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { why } from '@/content/sections';
import styles from './Why.module.css';

export function Why() {
  return (
    <section id="why" data-ground="paper" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Eyebrow dot="accent">{why.eyebrow}</Eyebrow>
            <Heading text={why.heading} className="heading-gap" />
          </div>
        </div>
        <Reveal as="ul" className={styles.grid}>
          {why.items.map((item, i) => (
            <li
              key={item.title}
              data-ground="white"
              className={`rise-up ${styles.card}`}
              style={{ '--delay': `${i * 100}ms` } as React.CSSProperties}
            >
              <span className="t-label t-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.title}>{item.title}</h3>
              <p className="t-body t-muted">{item.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
