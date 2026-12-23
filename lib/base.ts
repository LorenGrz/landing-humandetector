// next/image with `unoptimized: true` and plain <link>/<script> tags do not prefix basePath
// for public/ files, so it is applied by hand, matching next.config.js.
export const BASE = process.env.GITHUB_ACTIONS ? '/landing-humandetector' : '';

export const REPO_URL = 'https://github.com/LorenGrz/HumanDetector';
export const PORTFOLIO_URL = 'https://lorengrz.github.io/';
export const SITE_URL = 'https://lorengrz.github.io/landing-humandetector/';
