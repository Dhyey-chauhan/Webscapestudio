// Copy for the home page sections, from content.md.

export const hero = {
  heading: 'We Create What’s *Next.*',
  text: 'WebScapeStudio is a creative technology studio that designs and builds modern digital experiences for businesses of all sizes.',
  primary: { label: 'Start a Project', href: '#contact' },
  secondary: { label: 'View Our Concepts', href: '#work' },
  words: ['Design', 'Develop', 'Transform'],
};

export const about = {
  eyebrow: 'About · Who We Are',
  statement:
    'We bring together strategy, UI/UX design and technology to create digital products that are intuitive, scalable and built around real business needs.',
  pillars: ['User-Centered Design', 'Modern Technology', 'Business-Focused Solutions'],
  vision: 'To shape digital experiences that are simple, innovative, and built to create lasting value.',
  mission:
    'To transform business ideas into intuitive digital products through thoughtful design, modern technology, and reliable execution.',
};

export const challenge = {
  eyebrow: 'The Digital Challenge',
  heading: 'The Digital *Challenge*',
  intro: 'Modern businesses need digital experiences that are clear, engaging, reliable, and built to support growth.',
  problems: [
    { title: 'Outdated Digital Presence', text: 'Old websites that no longer match the brand.' },
    { title: 'Poor User Experience', text: 'Complex interfaces that frustrate users.' },
    { title: 'Disconnected Solutions', text: 'Design and technology working separately.' },
  ],
  bridge: 'That’s where WebScapeStudio brings strategy, design, and technology *together.*',
  approach: [
    { title: 'Strategy', text: 'Turning business goals into clear digital solutions.' },
    { title: 'Design', text: 'Creating intuitive, modern experiences that people love to use.' },
    { title: 'Development', text: 'Scalable, responsive and reliable digital products.' },
  ],
};

export const services = {
  eyebrow: 'Services',
  heading: 'What We *Build*',
  intro: 'From first impression to everyday operations, we create digital experiences designed around your business.',
  items: [
    {
      name: 'Custom Website Solution',
      text: 'Designed and developed around your brand, audience, goals, and functionality.',
      tags: ['Clean', 'Responsive', 'Scalable'],
      image: { src: '/concepts/modern-business-website/card.avif', alt: 'A website concept shown in a browser window' },
      tone: 'white',
    },
    {
      name: 'Custom Dashboard Solution',
      text: 'Clear, intuitive interfaces built around your data, workflows, and business operations.',
      tags: ['Insightful', 'Efficient', 'Scalable'],
      image: { src: '/concepts/business-analytics-dashboard/card.avif', alt: 'A dashboard concept with charts and figures' },
      tone: 'night',
    },
  ],
} as const;

export const deliverables = {
  eyebrow: 'What You Get',
  heading: 'What You *Get*',
  intro: 'A complete digital experience, designed, developed, tested, and ready to launch.',
  items: [
    { title: 'Strategy & Structure', text: 'Clear requirements, user flow, and information structure.', image: '/deliverables/strategy.avif', alt: 'A sitemap showing how pages connect' },
    { title: 'UI/UX Design', text: 'Modern, responsive, and brand-aligned interface design.', image: '/deliverables/design.avif', alt: 'A wireframe beside the finished interface design' },
    { title: 'Development', text: 'A functional website or dashboard built for real-world use.', image: '/deliverables/development.avif', alt: 'A code editor with colour-coded lines' },
    { title: 'Quality & Optimization', text: 'Responsive testing, usability checks, and performance refinement.', image: '/deliverables/quality.avif', alt: 'Performance and accessibility scores' },
    { title: 'Launch & Support', text: 'Deployment assistance, fixes, updates, and ongoing improvements.', image: '/deliverables/launch.avif', alt: 'A launch checklist with every item ticked' },
  ],
};

export const process = {
  eyebrow: 'Process',
  heading: 'How We *Work*',
  intro: 'A clear, collaborative process from the first idea to a launch-ready digital experience.',
  steps: [
    { title: 'Discover', text: 'We understand your business, users, goals, and challenges.' },
    { title: 'Define', text: 'We define the scope, features, content structure, and project priorities.' },
    { title: 'Design', text: 'We create user flows, wireframes, and modern UI/UX designs.' },
    { title: 'Develop', text: 'We build responsive, scalable, and functional websites and dashboards.' },
    { title: 'Test & Launch', text: 'We test, optimize, and deploy the final product for a smooth launch.' },
    { title: 'Support', text: 'We continue with maintenance, updates, and future enhancements.' },
  ],
};

export const technology = {
  eyebrow: 'Technology & Quality',
  heading: 'Technology & *Quality*',
  stack: [
    { area: 'Frontend', tools: ['Next.js', 'React.js'] },
    { area: 'Backend & Data', tools: ['Node.js', 'Express.js', 'MongoDB', 'PostgreSQL'] },
    { area: 'Design & UI', tools: ['Figma', 'Tailwind CSS', 'Material UI'] },
    { area: 'Deployment', tools: ['Vercel', 'Git', 'GitHub'] },
  ],
  qualities: [
    { title: 'Responsive', text: 'Smooth across all screen sizes.' },
    { title: 'Scalable', text: 'Ready for future growth.' },
    { title: 'Performance', text: 'Fast, efficient and user-friendly.' },
    { title: 'Maintainable', text: 'Easy to update and improve.' },
  ],
};

export const why = {
  eyebrow: 'Why Us',
  heading: 'Why *WebScapeStudio*',
  items: [
    { title: 'Business-First Thinking', text: 'We understand the goal behind the product before designing the solution.' },
    { title: 'Design + Development', text: 'From UI/UX to implementation, the experience stays connected at every stage.' },
    { title: 'Direct Collaboration', text: 'Clear communication and close collaboration throughout the project.' },
    { title: 'Built to Evolve', text: 'Flexible solutions that adapt as your business grows.' },
  ],
};

export const team = {
  eyebrow: 'Team',
  heading: 'The *Team*',
  people: [
    {
      name: 'Piya Tank',
      role: 'UI/UX & Product Designer',
      bio: 'I design digital products and experiences that connect user needs with business goals through thoughtful UX, clear interfaces, and purposeful interactions.',
      skills: ['UI/UX Design', 'Product Design', 'Web Design', 'Mobile App Design', 'Figma'],
      photo: { src: '/team/piya.avif', alt: 'Portrait of Piya Tank' },
    },
    {
      name: 'Dhyey Chauhan',
      role: 'Forward Deployed Engineer',
      bio: 'I work across frontend, backend, integrations, testing, and deployment to turn product concepts into functional, production-ready digital solutions.',
      skills: ['Frontend', 'Backend', 'API Integration', 'Testing', 'Deployment', 'Full-Stack Development'],
      photo: { src: '/team/dhyey.avif', alt: 'Portrait of Dhyey Chauhan' },
    },
  ],
};

export const beyond = {
  eyebrow: 'Beyond Launch',
  heading: 'Launch is only the *beginning.*',
  text: 'As your business, users, and requirements evolve, your digital experience should evolve with them.',
  items: [
    { title: 'Support', text: 'Ongoing assistance when you need it.' },
    { title: 'Improvements', text: 'Refinements based on real-world feedback.' },
    { title: 'Maintenance', text: 'Fixes, updates, and continuous improvements.' },
    { title: 'Future Growth', text: 'New features and enhancements as your business evolves.' },
  ],
};

export const contact = {
  eyebrow: 'Taking new projects',
  heading: 'From Idea To *Impact.*',
  text: 'Your business, users, and goals shape every solution we create. Tell us what you want to build.',
  button: 'Start the Conversation',
  next: 'We read every message ourselves and reply by email.',
};
