import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { contact } from '@/content/sections';
import { site } from '@/content/site';
import { ContactForm } from './ContactForm';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <section id="contact" data-ground="accent" className="section">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <Eyebrow dot="live" className={styles.available}>{contact.eyebrow}</Eyebrow>
          <Heading text={contact.heading} className="heading-gap" />
          <Reveal className={styles.details}>
            <p className="t-body-l fade-up">{contact.text}</p>
            <a href={`mailto:${site.email}`} className={`fade-up ${styles.email}`}>
              {site.email}
            </a>
            <ul className={`fade-up ${styles.lines}`}>
              {site.phones.map((p) => (
                <li key={p}>
                  <a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
                </li>
              ))}
              {site.instagram.map((ig) => (
                <li key={ig.handle}>
                  <a href={ig.url} target="_blank" rel="noopener noreferrer">
                    Instagram · {ig.handle}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className={`rise-up ${styles.card}`} style={{ '--delay': '150ms' } as React.CSSProperties}>
          <div data-ground="paper" className={styles.cardInner}>
            <ContactForm button={contact.button} next={contact.next} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
