import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { KitMotion } from '@/components/KitMotion';
import { BASE, SITE_URL } from '@/lib/base';
import './globals.css';

// The app's own type: Geist for text, Geist Mono for the system's voice (labels, buttons).
const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

const title = 'HumanDetector: un verificador de humanidad que casi nunca aprueba';
const description =
  'Instalación satírica para una antihackathon: pide gestos frente a la cámara, los mide con MediaPipe y en cada uno de sus 10 pasos exige algo más difícil.';
const shareImage = `${SITE_URL}share.jpg`;

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: `${BASE}/favicon.svg` },
  alternates: { canonical: SITE_URL },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'es_AR',
    url: SITE_URL,
    images: [{ url: shareImage }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  other: { 'page-type': 'software', 'site-kind': 'software' },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
};

// The hero's words wait for motion.js instead of flashing (taste motion layer, hero entrance).
const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-motion=""
      className={`${geistSans.variable} ${geistMono.variable}`}
      // the head script and motion.js add classes to <html> before React hydrates
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href={`${BASE}/assets/motion/motion.css`} />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
      </head>
      <body className="bg-background font-sans text-foreground antialiased">
        {children}
        <KitMotion />
      </body>
    </html>
  );
}
