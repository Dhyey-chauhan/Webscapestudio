import { Reveal } from './Reveal';

type Size = 'h1' | 'h2' | 'statement' | 'card' | 'accordion';

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p';
  /** "We Create What’s *Next.*" — a *marked* word or phrase is highlighted. */
  text: string;
  size?: Size;
  stagger?: number;
  /** ms before the first word moves */
  delay?: number;
  className?: string;
  /** false when a parent controls `is-on` (for example the hero entrance). */
  reveal?: boolean;
  id?: string;
};

export function Heading({
  as: Tag = 'h2',
  text,
  size = 'h2',
  stagger = 60,
  delay = 0,
  className,
  reveal = true,
  id,
}: Props) {
  // A *marked* word or phrase rises and is highlighted as one unit.
  const units = text
    .split(/\*([^*]+)\*/)
    .flatMap((part, i) =>
      i % 2 === 1
        ? [{ word: part.trim().replace(/\s+/g, ' '), mark: true }]
        : part.split(/\s+/).filter(Boolean).map((word) => ({ word, mark: false })),
    );

  const classes = ['heading', `t-${size}`, className].filter(Boolean).join(' ');
  const inner = (
    <>
      <span className="sr-only">{text.replace(/\*/g, '')}</span>
      <span aria-hidden="true">
        {units.map(({ word, mark }, i) => (
          <span key={i}>
            <span className="rise">
              <span
                className={mark ? 'mark' : undefined}
                style={{ transitionDelay: `${delay + i * stagger}ms` }}
              >
                {word}
              </span>
            </span>{' '}
          </span>
        ))}
      </span>
    </>
  );

  return reveal ? (
    <Reveal as={Tag} className={classes} id={id}>
      {inner}
    </Reveal>
  ) : (
    <Tag className={classes} id={id}>
      {inner}
    </Tag>
  );
}
