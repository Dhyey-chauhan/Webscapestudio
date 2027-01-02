import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { beyond } from '@/content/sections';
import styles from './Beyond.module.css';

export function Beyond() {
  return (
    <section id="beyond" data-ground="paper" className="section">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <Eyebrow dot="accent">{beyond.eyebrow}</Eyebrow>
          <Heading text={beyond.heading} className="heading-gap" />
          <Reveal as="p" className="t-body-l t-muted fade-up">
            {beyond.text}
          </Reveal>
        </div>
        <Reveal as="ul" className={styles.list}>
          {beyond.items.map((item, i) => (
            <li key={item.title} className="fade-up" style={{ '--delay': `${i * 90}ms` } as React.CSSProperties}>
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
