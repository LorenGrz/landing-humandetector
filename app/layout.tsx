import type { Metadata, Viewport } from 'next';
import KitScripts from '../components/KitScripts';

// Design: taste-skill 2.5 (see AGENTS.md, "Diseño"). Every kit file is loaded as a plain file from
// public/assets, never bundled, so the finish gate can compare it with the skill's copy.
// Paths are relative ("assets/..."): the export is one page at the site root, so they resolve under
// the basePath on GitHub Pages (/landing-humandetector/) and at / in a local build.

const SITE = 'https://lorengrz.github.io/landing-humandetector/';

export const metadata: Metadata = {
  title: 'HumanDetector: verificador de humanidad satírico con MediaPipe',
  description:
    'Instalación para una antihackathon que pide gestos por cámara, los detecta con MediaPipe y casi nunca te deja pasar. El código completo está en GitHub.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a0a0a',
};

const KIT_STYLES = [
  'assets/system.css',
  'assets/ui/cards.css',
  'assets/motion/motion.css',
  'assets/backgrounds/backgrounds.css',
  'assets/layout/layout.css',
  'assets/icons/icon.css',
  'assets/ui/base.css',
  'assets/ui/window/fragment.css',
  'assets/ui/terminal-run/fragment.css',
  'assets/ui/checklist/fragment.css',
  'assets/ui/notify/fragment.css',
  'assets/diagrams/diagram.css',
] as const;

// The hero's entrance and the moment's guard, set before the first paint (starter.html).
const ENTER = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)";
const MOMENTS_GUARD = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-radius="soft"
      data-ground="sage"
      data-buttons="solid"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="HumanDetector: un verificador de humanidad que casi nunca aprueba" />
        <meta
          property="og:description"
          content="Pide gestos por cámara, los detecta con MediaPipe y en cada uno de sus 10 pasos exige algo más difícil."
        />
        <meta property="og:image" content={`${SITE}share.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={SITE} />
        <link rel="icon" href="favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Urbanist:wght@400..700&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        {KIT_STYLES.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        {/* the :root palette from start.mjs brand, then the page CSS: after the kit, as starter.html orders it */}
        <link rel="stylesheet" href="page.css" />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src="assets/backgrounds/backgrounds.js" />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS_GUARD }} />
        <link rel="modulepreload" href="assets/moments/moments.js" />
        <link rel="modulepreload" href="assets/moments/lib.js" />
        <link rel="modulepreload" href="assets/moments/counter-rolls/moment.js" />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
