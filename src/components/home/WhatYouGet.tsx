import { Eyebrow } from '@/components/ui/Eyebrow';
import { Heading } from '@/components/ui/Heading';
import { Reveal } from '@/components/ui/Reveal';
import { deliverables } from '@/content/sections';
import { Deliverables } from './Deliverables';

export function WhatYouGet() {
  return (
    <section id="what-you-get" data-ground="night" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Eyebrow dot="accent">{deliverables.eyebrow}</Eyebrow>
            <Heading text={deliverables.heading} className="heading-gap" />
          </div>
          <Reveal className="section-head__side">
            <p className="t-body-l t-muted fade-up">{deliverables.intro}</p>
          </Reveal>
        </div>
        <Deliverables items={deliverables.items} />
      </div>
    </section>
  );
}
