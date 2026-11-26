/**
 * ─────────────────────────────────────────────────────────────
 *  PROJECTS — the single source of truth.
 *  Edit this file to change the home page cards AND the project
 *  pages (/work/<slug>/). Order here = order on the site.
 *
 *  Images: put raw files in  raw/projects/<slug>/<file>.png|jpg
 *  then run  npm run images . Any image that doesn't exist yet
 *  shows a styled placeholder telling you which file to add.
 *
 *  Fields
 *    slug        URL part → /work/<slug>/
 *    kanji       big background character on the card + page
 *    color       accent glow for the placeholders
 *    live/repo   URLs, or null to hide the button
 *    cover       image file name (any landscape ratio; shown in full on the page)
 *    cardFit     optional: 'contain' shows the whole cover inside the home card
 *                instead of cropping it (good for wide screenshots)
 *    cardBg      optional: background colour behind a 'contain' cover
 *    gallery     kind: 'desktop' (browser frame) | 'mobile' (phone frame)
 *                Consecutive mobile shots are shown side by side.
 * ─────────────────────────────────────────────────────────────
 */
export const projects = [
  {
    slug: 'lunelle',
    name: 'Lunelle',
    kanji: '月',
    color: '#c8102e',
    year: '2026',
    tagline: 'TODO — One-line description of Lunelle: what it is and who it is for.',
    role: 'Full-Stack Developer',
    type: 'Web platform',
    stack: ['Next.js', 'Spring Boot', 'PostgreSQL', 'Docker'],
    live: 'https://example.com',          // TODO: real URL, or null
    repo: null,                            // TODO: GitHub URL if public
    cover: 'cover',
    cardFit: 'contain',
    cardBg: '#f3e9d8',
    overview: [
      'TODO — The problem. What did the client or users need, and why did it matter?',
      'TODO — What you built. The main parts of the platform and the decisions behind them.',
    ],
    gallery: [
      { file: 'desktop-1', kind: 'desktop', caption: 'TODO — Home page' },
      { file: 'desktop-2', kind: 'desktop', caption: 'TODO — Product / catalogue page' },
      { file: 'mobile-1', kind: 'mobile', caption: 'TODO — Mobile home' },
      { file: 'mobile-2', kind: 'mobile', caption: 'TODO — Mobile menu' },
      { file: 'mobile-3', kind: 'mobile', caption: 'TODO — Mobile detail' },
      { file: 'desktop-3', kind: 'desktop', caption: 'TODO — Admin dashboard' },
    ],
    features: [
      { title: 'TODO — Feature one', text: 'TODO — What it does, and the interesting technical part behind it.' },
      { title: 'TODO — Feature two', text: 'TODO — A challenge you hit and how you solved it.' },
      { title: 'TODO — Feature three', text: 'TODO — Something about performance, security or UX.' },
      { title: 'Containerised deployment', text: 'TODO — Dockerised services behind Caddy on a VPS, built and published by GitHub Actions, with automated database backups.' },
    ],
    stackGroups: [
      { label: 'Front-end', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Zustand', 'next-intl'] },
      { label: 'Back-end', items: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Flyway', 'PostgreSQL'] },
      { label: 'Infra', items: ['Docker', 'Docker Compose', 'Caddy', 'GitHub Actions', 'GHCR'] },
    ],
    architecture: 'Next.js → Spring Boot REST API → PostgreSQL · Docker Compose · Caddy on a VPS',
  },

  {
    slug: 'project-two',
    name: 'Project Two',
    kanji: '速',
    color: '#3b3f9e',
    year: '2025',
    tagline: 'TODO — One-line description of the project.',
    role: 'Mobile Developer',
    type: 'Mobile app',
    stack: ['Flutter', 'Firebase'],
    live: null,
    repo: null,
    cover: 'cover',
    overview: [
      'TODO — The problem.',
      'TODO — What you built.',
    ],
    gallery: [
      { file: 'mobile-1', kind: 'mobile', caption: 'TODO' },
      { file: 'mobile-2', kind: 'mobile', caption: 'TODO' },
      { file: 'mobile-3', kind: 'mobile', caption: 'TODO' },
      { file: 'desktop-1', kind: 'desktop', caption: 'TODO' },
    ],
    features: [
      { title: 'TODO — Feature one', text: 'TODO' },
      { title: 'TODO — Feature two', text: 'TODO' },
      { title: 'TODO — Feature three', text: 'TODO' },
    ],
    stackGroups: [
      { label: 'Mobile', items: ['Flutter', 'Dart'] },
      { label: 'Back-end', items: ['Firebase'] },
    ],
    architecture: 'TODO — e.g. Flutter app → Firebase Auth + Firestore',
  },

  {
    slug: 'project-three',
    name: 'Project Three',
    kanji: '繋',
    color: '#9a7432',
    year: '2025',
    tagline: 'TODO — One-line description of the project.',
    role: 'Full-Stack Developer',
    type: 'Web app',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    live: null,
    repo: null,
    cover: 'cover',
    overview: [
      'TODO — The problem.',
      'TODO — What you built.',
    ],
    gallery: [
      { file: 'desktop-1', kind: 'desktop', caption: 'TODO' },
      { file: 'desktop-2', kind: 'desktop', caption: 'TODO' },
      { file: 'mobile-1', kind: 'mobile', caption: 'TODO' },
      { file: 'mobile-2', kind: 'mobile', caption: 'TODO' },
    ],
    features: [
      { title: 'TODO — Feature one', text: 'TODO' },
      { title: 'TODO — Feature two', text: 'TODO' },
      { title: 'TODO — Feature three', text: 'TODO' },
    ],
    stackGroups: [
      { label: 'Front-end', items: ['React', 'TypeScript'] },
      { label: 'Back-end', items: ['Node.js', 'PostgreSQL'] },
    ],
    architecture: 'TODO — e.g. React SPA → Node.js API → PostgreSQL',
  },
];
