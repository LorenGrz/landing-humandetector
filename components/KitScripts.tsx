'use client';

import { useEffect } from 'react';

// The taste-skill kit (public/assets) rewrites the DOM: fragment loops, diagrams, the moment, the
// phone sheet. If it ran before React hydrated the page, React would find a different DOM and
// re-render it from scratch, dropping every change the kit made. So the kit's module scripts are
// added only after hydration, in the starter's order (async = false keeps that order).
// Paths are relative: the export has a single page at the site root (basePath included).
const KIT_SCRIPTS = [
  'assets/system.js',
  'assets/motion/motion.js',
  'assets/layout/layout.js',
  'assets/diagrams/mount.js',
] as const;

export default function KitScripts() {
  useEffect(() => {
    if (document.documentElement.dataset.kitLoaded === 'true') return;
    document.documentElement.dataset.kitLoaded = 'true';
    for (const src of KIT_SCRIPTS) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = src;
      script.async = false;
      document.body.appendChild(script);
    }
  }, []);

  return null;
}
