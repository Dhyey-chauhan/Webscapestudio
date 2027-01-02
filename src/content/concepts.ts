// content.md section 9. The pictures in public/concepts are placeholders
// drawn by scripts/placeholders.mjs; replace them with real exports.
export const work = {
  eyebrow: 'Work',
  heading: 'Featured *Concepts*',
  intro: 'Self-initiated concepts created to explore our approach to design, usability, and technology.',
  closing:
    'Designed With Purpose: Every interface is crafted around clarity, intuitive navigation, visual consistency, and effortless interaction.',
};

const base = (slug: string) => `/concepts/${slug}`;

export const concepts = [
  {
    slug: 'modern-business-website',
    index: '01',
    name: 'Modern Business Website',
    summary: 'A clean, responsive web experience focused on brand, clarity, and conversion.',
    tags: ['UI/UX', 'Web Design', 'Responsive Experience'],
    tone: 'white',
    card: {
      src: `${base('modern-business-website')}/featured-hd.avif`,
      alt: 'Modern Business Website concept: a property website with a large photo of a modern house',
    },
    screens: [
      { src: `${base('modern-business-website')}/screen-01.avif`, shape: 'tall', alt: 'Modern Business Website concept: home page and feature cards' },
      { src: `${base('modern-business-website')}/screen-02.avif`, shape: 'wide', alt: 'Modern Business Website concept: services section' },
      { src: `${base('modern-business-website')}/screen-03.avif`, shape: 'tall', alt: 'Modern Business Website concept: two mobile pages' },
      { src: `${base('modern-business-website')}/screen-04.avif`, shape: 'tall', alt: 'Modern Business Website concept: pricing section' },
    ],
  },
  {
    slug: 'business-analytics-dashboard',
    index: '02',
    name: 'Business Analytics Dashboard',
    summary: 'A structured dashboard concept designed to simplify complex data and everyday workflows.',
    tags: ['UI/UX', 'Data Visualization', 'Dashboard Design'],
    tone: 'night',
    card: {
      src: `${base('business-analytics-dashboard')}/featured-hd.avif`,
      alt: 'Business Analytics Dashboard concept: an invoices screen with totals, charts and payment details',
    },
    screens: [
      { src: `${base('business-analytics-dashboard')}/screen-01.avif`, shape: 'wide', alt: 'Business Analytics Dashboard concept: dark overview' },
      { src: `${base('business-analytics-dashboard')}/screen-02.avif`, shape: 'tall', alt: 'Business Analytics Dashboard concept: sales analytics' },
      { src: `${base('business-analytics-dashboard')}/screen-03.avif`, shape: 'tall', alt: 'Business Analytics Dashboard concept: two mobile views' },
      { src: `${base('business-analytics-dashboard')}/screen-04.avif`, shape: 'wide', alt: 'Business Analytics Dashboard concept: workflow board' },
    ],
  },
  {
    slug: 'custom-digital-experience',
    index: '03',
    name: 'Custom Digital Experience',
    summary: 'A conceptual product exploring intuitive navigation, visual hierarchy, and modern interaction.',
    tags: ['Research', 'UI/UX', 'Product Thinking'],
    tone: 'accent',
    card: {
      src: `${base('custom-digital-experience')}/featured-hd.avif`,
      alt: 'Custom Digital Experience concept: a person at a desk viewing a website on a laptop',
    },
    screens: [
      { src: `${base('custom-digital-experience')}/screen-01.avif`, shape: 'tall', alt: 'Custom Digital Experience concept: onboarding screens' },
      { src: `${base('custom-digital-experience')}/screen-02.avif`, shape: 'wide', alt: 'Custom Digital Experience concept: product landing page' },
      { src: `${base('custom-digital-experience')}/screen-03.avif`, shape: 'tall', alt: 'Custom Digital Experience concept: bookings list' },
      { src: `${base('custom-digital-experience')}/screen-04.avif`, shape: 'tall', alt: 'Custom Digital Experience concept: component sheet' },
    ],
  },
] as const;
