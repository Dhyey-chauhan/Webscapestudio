import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { contact } from '@/content/sections';
import { site } from '@/content/site';
import { ContactForm } from './ContactForm';
import { ContactIcon } from './ContactIcon';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <section id="contact" data-ground="accent" className={`section ${styles.section}`}>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.intro}>
          <Eyebrow dot="live" className={styles.available}>{contact.eyebrow}</Eyebrow>
          <Heading text={contact.heading} className="heading-gap" />
          <Reveal className={styles.details}>
            <p className="t-body-l fade-up">{contact.text}</p>
            <ul className={`fade-up ${styles.channels}`}>
              <li className={styles.channel}>
                <span className={styles.channelIcon}><ContactIcon name="mail" /></span>
                <div>
                  <h3 className={styles.channelName}>Email</h3>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </div>
              </li>
              <li className={styles.channel}>
                <span className={styles.channelIcon}><ContactIcon name="phone" /></span>
                <div>
                  <h3 className={styles.channelName}>Phone</h3>
                  {site.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>
                  ))}
                </div>
              </li>
              <li className={styles.channel}>
                <span className={styles.channelIcon}><ContactIcon name="instagram" /></span>
                <div>
                  <h3 className={styles.channelName}>Instagram</h3>
                  {site.instagram.map((ig) => (
                    <a key={ig.handle} href={ig.url} target="_blank" rel="noopener noreferrer">
                      @{ig.handle}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal className={`rise-up ${styles.card}`} style={{ '--delay': '150ms' } as React.CSSProperties}>
          <div data-ground="white" className={styles.cardInner}>
            <ContactForm title={contact.formTitle} text={contact.formText} button={contact.button} next={contact.next} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
