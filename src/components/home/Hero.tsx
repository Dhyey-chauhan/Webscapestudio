import { Button } from '@/components/ui/Button';
import { Heading } from '@/components/ui/Heading';
import { hero } from '@/content/sections';
import { wallTiles } from '@/lib/content';
import { HeroScene } from './HeroScene';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section id="top" data-ground="night" className={styles.hero}>
      <HeroScene tiles={wallTiles} words={hero.words}>
        <Heading as="h1" size="h1" text={hero.heading} reveal={false} stagger={90} delay={350} className={styles.title} />
        <p className={`t-body-l fade-up ${styles.lede}`} style={{ '--delay': '800ms' } as React.CSSProperties}>
          {hero.text}
        </p>
        <div className={`fade-up ${styles.actions}`} style={{ '--delay': '950ms' } as React.CSSProperties}>
          <Button href={hero.primary.href}>{hero.primary.label}</Button>
          <Button href={hero.secondary.href} variant="ghost">
            {hero.secondary.label}
          </Button>
        </div>
      </HeroScene>
    </section>
  );
}
