import { About } from '@/components/home/About';
import { Beyond } from '@/components/home/Beyond';
import { Challenge } from '@/components/home/Challenge';
import { Contact } from '@/components/home/Contact';
import { Hero } from '@/components/home/Hero';
import { Process } from '@/components/home/Process';
import { Services } from '@/components/home/Services';
import { Technology } from '@/components/home/Technology';
import { WhatYouGet } from '@/components/home/WhatYouGet';
import { Why } from '@/components/home/Why';
import { Work } from '@/components/home/Work';
import { Buddy } from '@/components/layout/Buddy';
import { site } from '@/content/site';

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phones[0],
  sameAs: site.instagram.map((i) => i.url),
};

// Section order and grounds: ui_design.md section 2.
export default function Home() {
  return (
    <>
      <main id="main">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }}
        />
        <Hero />
        <About />
        <Challenge />
        <Services />
        <WhatYouGet />
        <Process />
        <Technology />
        <Work />
        <Why />
        <Beyond />
        <Contact />
      </main>
      <Buddy />
    </>
  );
}
