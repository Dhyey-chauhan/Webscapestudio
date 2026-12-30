import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { LoopDemo } from './LoopDemo';
import styles from './kit.module.css';

export const metadata: Metadata = {
  title: 'Kit: WebScapeStudio',
  robots: { index: false },
};

const grounds = [
  { ground: 'paper', heading: 'We Create What’s *Next.*' },
  { ground: 'paper-2', heading: 'From first impression to *everyday* operations.' },
  { ground: 'white', heading: 'Designed with *purpose.*' },
  { ground: 'night', heading: 'The digital *challenge.*' },
  { ground: 'accent', heading: 'From Idea To *Impact.*' },
] as const;

const scale = [
  { cls: 't-h1', name: 'H1 hero', sample: 'Design • Develop' },
  { cls: 't-h2', name: 'H2 section', sample: 'How we work' },
  { cls: 't-statement', name: 'Statement', sample: 'Strategy, design and technology.' },
  { cls: 't-numeral', name: 'Numeral', sample: '06' },
  { cls: 't-accordion', name: 'Accordion name', sample: 'UI/UX Design' },
  { cls: 't-card', name: 'Card title', sample: 'Business Analytics Dashboard' },
  { cls: 't-body-l', name: 'Body large', sample: 'A complete digital experience, designed, developed, tested, and ready to launch.' },
  { cls: 't-body', name: 'Body', sample: 'We understand your business, users, goals, and challenges.' },
  { cls: 't-label', name: 'Label', sample: 'Featured concepts' },
];

export default function KitPage() {
  return (
    <main>
      <section data-ground="paper" className="section">
        <div className="wrap">
          <Eyebrow dot="accent">Phase 1 · Foundation kit</Eyebrow>
          <Heading as="h1" size="h1" text="Every part on every *ground.*" className={styles.title} />
          <div className={styles.scale}>
            {scale.map((s) => (
              <div key={s.cls} className={styles.scaleRow}>
                <span className="t-label t-muted">{s.name}</span>
                <span className={s.cls}>{s.sample}</span>
              </div>
            ))}
          </div>
          <LoopDemo />
        </div>
      </section>

      {grounds.map(({ ground, heading }) => (
        <section key={ground} data-ground={ground} className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <Eyebrow dot={ground === 'night' ? 'live' : 'accent'}>Ground: {ground}</Eyebrow>
                <Heading text={heading} className={styles.headingGap} />
              </div>
              <div className="section-head__side">
                <Reveal as="p" className="t-body-l t-muted fade-up">
                  Muted text reads the ground’s own colour. Lines below use the hairline token.
                </Reveal>
                <Button href="#">Start a Project</Button>
              </div>
            </div>

            <Reveal className={styles.row}>
              {['solid', 'ink', 'ghost'].map((variant, i) => (
                <div key={variant} className="rise-up" style={{ '--delay': `${i * 90}ms` } as React.CSSProperties}>
                  <Button variant={variant as 'solid' | 'ink' | 'ghost'}>
                    {variant[0].toUpperCase() + variant.slice(1)}
                  </Button>
                </div>
              ))}
              <div className="rise-up" style={{ '--delay': '270ms' } as React.CSSProperties}>
                <Button size="sm" variant="ink">Small</Button>
              </div>
            </Reveal>

            <div className={styles.chips}>
              {['Clean', 'Responsive', 'Scalable', 'UI/UX', 'Next.js'].map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </div>

            <ul className={styles.hairlines}>
              {['Strategy', 'Design', 'Development'].map((t, i) => (
                <li key={t}>
                  <span className="t-label t-muted">0{i + 1}</span>
                  <span className="t-body-l">{t}</span>
                  <span className={`t-label ${styles.accentText}`}>accent text</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </main>
  );
}
