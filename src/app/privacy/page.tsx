import type { Metadata } from 'next';
import { site } from '@/content/site';
import styles from './privacy.module.css';

export const metadata: Metadata = {
  title: 'Privacy',
  description: `How ${site.name} handles the details you send through this website.`,
  alternates: { canonical: '/privacy' },
};

// Plain-language notice. Have it reviewed before launch.
export default function PrivacyPage() {
  return (
    <main id="main" data-ground="paper" className={styles.page}>
      <article className={`wrap ${styles.article}`}>
        <p className="t-label t-muted">Last updated December 2026</p>
        <h1 className="t-h2">Privacy</h1>

        <p>
          This notice explains what {site.name} collects through this website and what we do with it.
          If anything is unclear, email <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>

        <h2>What we collect</h2>
        <p>
          When you send the contact form, we receive what you need, your name, your email address and
          your message. We also record the IP address the message came from, only to stop spam and
          repeated automated messages.
        </p>
        <p>
          This site does not use advertising or tracking cookies. It keeps one small note in your
          browser for the current visit, so the opening animation plays only once. That note is
          deleted when you close the tab.
        </p>

        <h2>Why we use it</h2>
        <p>
          We use your details to read and answer your enquiry, and to continue the conversation if you
          decide to work with us. We do not sell your details or use them for unrelated marketing.
        </p>

        <h2>Where it is kept</h2>
        <p>
          Enquiries are stored with the hosting and email services that run this website. Only the
          {` ${site.name}`} team can read them.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep an enquiry for as long as we need it to respond and follow up. If we do not end up
          working together, we delete it.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us to show you, correct or delete what we hold about you at any time by emailing{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </article>
    </main>
  );
}
