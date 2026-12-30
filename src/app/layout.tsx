import type { Metadata, Viewport } from 'next';
import { DM_Mono, Inter_Tight, Schibsted_Grotesk } from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Loader } from '@/components/layout/Loader';
import { ReadyMark } from '@/components/layout/ReadyMark';
import { site } from '@/content/site';
import './globals.css';

const display = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: '800',
  variable: '--font-display',
});

const text = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-text',
});

const mono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#0b0b0c',
};

// Runs before first paint. Start states apply only once `js` exists, and
// everything is shown after 3s if the app has not started. It also decides
// whether the loader plays (first visit in a session, motion allowed).
const bootScript = `(function(d){d.classList.add('js');try{if(!sessionStorage.getItem('wss-seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('curtain')}catch(e){}setTimeout(function(){if(!d.classList.contains('ready'))d.classList.add('reveal-all')},3000)})(document.documentElement)`;

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <a href="#main" className="skip">Skip to content</a>
        <ReadyMark />
        <Loader />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
