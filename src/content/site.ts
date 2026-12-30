// Copy from content.md (sections 1, 13 and footer).
export const site = {
  name: 'WebScapeStudio',
  // Set NEXT_PUBLIC_SITE_URL to the real domain before launch.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  tagline: 'Design • Develop • Transform',
  description:
    'WebScapeStudio is a creative technology studio that designs and builds modern digital experiences for businesses of all sizes.',
  email: 'webscapestudio88@gmail.com',
  phones: ['+91 90546 80228', '+91 92654 44822'],
  instagram: [
    { handle: 'Webscapestidio', url: 'https://www.instagram.com/webscapestidio/' },
    { handle: 'havit_creativedesigner', url: 'https://www.instagram.com/havit_creativedesigner/' },
  ],
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Work', href: '#work' },
    { label: 'Team', href: '#team' },
  ],
  cta: { label: 'Start a Project', href: '#contact' },
} as const;
