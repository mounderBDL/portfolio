/**
 * Build-time HTML rendering for the project system (runs in Node via the
 * vite-plugin-projects plugin — never shipped to the browser).
 *   renderCards()       → the Selected Work cards on the home page
 *   renderProjectPage() → a full /work/<slug>/ page
 * `hasImage(slug, file)` tells us whether an optimized image exists yet.
 */

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
const pad = (n) => String(n).padStart(2, '0');
/** Up-right arrow as an SVG (the arrow character turns into an emoji on phones) */
const ARROW = '<svg class="i-arrow" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const imgBase = (slug, file) => `/images/projects/${slug}/${file}`;

/** <picture> for an optimized image, or a placeholder naming the file to add. */
function media(p, file, { sizes, eager = false, alt = '' }, hasImage) {
  if (file && hasImage(p.slug, file)) {
    const b = imgBase(p.slug, file);
    return `<picture>
      <source type="image/avif" srcset="${b}-960.avif 960w, ${b}-1920.avif 1920w" sizes="${sizes}" />
      <img src="${b}-960.webp" srcset="${b}-960.webp 960w, ${b}-1920.webp 1920w" sizes="${sizes}"
           alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
    </picture>`;
  }
  return `<div class="ph" style="--c:${p.color}">
      <span class="ph__kanji" aria-hidden="true">${esc(p.kanji)}</span>
      <span class="ph__label">raw/projects/${esc(p.slug)}/${esc(file)}.png</span>
    </div>`;
}

/* ───────────────────────── Home page cards ───────────────────────── */

/** True for a dark #rrggbb colour — the card number then switches to cream */
function isDark(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return false;
  const n = parseInt(m[1], 16);
  return 0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255) < 128;
}

export function renderCards(projects, { hasImage }) {
  return projects
    .map((p, i) => {
      const hasCover = hasImage(p.slug, p.cover);
      const contain = hasCover && p.cardFit === 'contain';
      const darkBg = contain && isDark(p.cardBg);
      return `
        <a class="card" href="/work/${esc(p.slug)}/" style="--c:${p.color}">
          <div class="card__media${contain ? ' card__media--contain' : ''}${darkBg ? ' card__media--dark' : ''}"
               style="view-transition-name: project-${esc(p.slug)}${p.cardBg ? `; --card-bg:${p.cardBg}` : ''}">
            ${hasCover
              ? media(p, p.cover, { sizes: '(max-width: 899px) 100vw, 40vw', alt: '' }, hasImage)
              : `<div class="card__bg"></div><span class="card__kanji" aria-hidden="true">${esc(p.kanji)}</span>`}
            <span class="card__num">${pad(i + 1)}</span>
            <span class="card__view" aria-hidden="true">View project ${ARROW}</span>
          </div>
          <div class="card__info">
            <div>
              <h3 class="card__title">${esc(p.name)}</h3>
              <ul class="card__tags">${p.stack.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
            </div>
            <span class="card__year">${esc(p.year)}</span>
          </div>
        </a>`;
    })
    .join('');
}

/* ───────────────────────── Project page ───────────────────────── */

/**
 * 3D fly-to gallery: frameless pictures on an arc; positions are set in project/gallery.js.
 * Each picture gets its real shape (--ar) so it's shown complete, never cropped.
 * Until an image exists, `kind` gives the placeholder a typical shape.
 */
function renderGallery(p, hasImage, imageSize) {
  const item = (s, index) => {
    const inner = media(p, s.file, {
      sizes: s.kind === 'mobile' ? '(max-width: 899px) 60vw, 30vw' : '(max-width: 899px) 90vw, 66vw',
      alt: s.caption || `${p.name} screenshot ${index + 1}`,
    }, hasImage);
    const size = hasImage(p.slug, s.file) && imageSize(p.slug, s.file);
    const ar = size ? (size[0] / size[1]).toFixed(4) : s.kind === 'mobile' ? '0.4615' : '1.6';
    return `
          <article class="g-item" style="--ar:${ar}" data-caption="${esc(s.caption || '')}">
            <button type="button" class="g-item__btn" aria-label="Zoom into image ${index + 1}${s.caption ? `: ${esc(s.caption)}` : ''}">${inner}</button>
          </article>`;
  };

  return `
      <div class="gallery" data-gallery>
        <div class="gallery__stage">
          <div class="gallery__scene">${p.gallery.map(item).join('')}
          </div>
        </div>
        <div class="gallery__ui">
          <p class="gallery__caption" aria-live="polite"></p>
          <span class="gallery__count"><b>01</b> / ${pad(p.gallery.length)}</span>
          <div class="gallery__nav">
            <button type="button" class="gallery__btn" data-dir="-1" aria-label="Previous image">←</button>
            <button type="button" class="gallery__btn" data-dir="1" aria-label="Next image">→</button>
          </div>
        </div>
        <p class="gallery__hint">Drag to browse · click to zoom</p>
      </div>`;
}

export function renderNav({ home, light = false }) {
  const h = home ? '' : '/';
  return `
  <header class="nav${light ? ' nav--on-dark' : ''}">
    <a href="${home ? '#top' : '/'}" class="logo" aria-label="Mounder Boudellioua — home"></a>
    <nav aria-label="Main">
      <ul class="nav__links">
        <li><a href="${h}#about"><span class="jp">私</span>About</a></li>
        <li><a href="${h}#work"><span class="jp">作品</span>Work</a></li>
        <li><a href="${h}#experience"><span class="jp">経歴</span>Experience</a></li>
        <li><a href="${h}#contact"><span class="jp">連絡</span>Contact</a></li>
      </ul>
    </nav>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span></button>
  </header>
  <!-- Phone menu (sections/nav.js) -->
  <div class="menu" id="menu" inert>
    <nav aria-label="Menu">
      <ol class="menu__list">
        <li style="--i:0"><a href="${h}#about"><span class="menu__num">01</span><span class="menu__name">About</span><span class="menu__jp" lang="ja">私</span></a></li>
        <li style="--i:1"><a href="${h}#work"><span class="menu__num">02</span><span class="menu__name">Work</span><span class="menu__jp" lang="ja">作品</span></a></li>
        <li style="--i:2"><a href="${h}#experience"><span class="menu__num">03</span><span class="menu__name">Experience</span><span class="menu__jp" lang="ja">経歴</span></a></li>
        <li style="--i:3"><a href="${h}#contact"><span class="menu__num">04</span><span class="menu__name">Contact</span><span class="menu__jp" lang="ja">連絡</span></a></li>
      </ol>
    </nav>
    <p class="menu__foot">Mounder Boudellioua · Software Engineer</p>
  </div>`;
}

export function renderProjectPage(projects, index, { hasImage, imageSize }) {
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const num = pad(index + 1);
  const showNext = next.slug !== p.slug;

  const meta = [
    ['Role', p.role],
    ['Year', p.year],
    ['Type', p.type],
    ['Stack', p.stack.join(' · ')],
  ];

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <!-- Page-to-page morph opt-in: must be inline so the browser sees it before anything else loads -->
  <style>@view-transition{navigation:auto}@media (prefers-reduced-motion:reduce){@view-transition{navigation:none}}</style>
  <title>${esc(p.name)} — Mounder Boudellioua</title>
  <meta name="description" content="${esc(p.tagline)}" />
  <meta name="theme-color" content="#0b0b0c" />
  <link rel="icon" href="/favicon.png" type="image/png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="preconnect" href="https://api.fontshare.com" crossorigin />
  <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&family=Shippori+Mincho:wght@600;800&display=swap" />
  <link rel="stylesheet" href="/src/styles/project-page.css" />
</head>
<body class="project-page">
  <div class="grain" aria-hidden="true"></div>
  ${renderNav({ home: false, light: true })}

  <main class="project" id="top" style="--c:${p.color}">
    <!-- ───────── Hero: a card with the cover as its background (the home card grows into it) ───────── -->
    <section class="p-hero" data-theme="dark">
      <div class="p-hero__card">
        <figure class="p-hero__bg" style="view-transition-name: project-${esc(p.slug)}">
          <div class="p-hero__media">
            ${media(p, p.cover, { sizes: '100vw', eager: true, alt: '' }, hasImage)}
          </div>
        </figure>
        <div class="p-hero__shade" aria-hidden="true"></div>

        <div class="p-hero__content">
          <a class="p-back" href="/#work"><span aria-hidden="true">←</span> Back to work</a>
          <p class="p-hero__num"><span>${num}</span> Case study</p>
          <h1 class="p-hero__title">${esc(p.name)}</h1>
          <p class="p-hero__tagline">${esc(p.tagline)}</p>
        </div>
        <span class="p-hero__scroll" aria-hidden="true">Scroll <i></i></span>
      </div>
    </section>

    <section class="p-info">
      <dl class="p-meta">
        ${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>

      ${p.live || p.repo ? `<div class="p-links">
        ${p.live ? `<a class="btn btn--primary" href="${esc(p.live)}" target="_blank" rel="noopener">Visit live ${ARROW}</a>` : ''}
        ${p.repo ? `<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener">GitHub ${ARROW}</a>` : ''}
      </div>` : ''}
    </section>

    <!-- ───────── 壱 Overview ───────── -->
    <section class="section p-overview">
      <div class="section__head">
        <span class="section__num" aria-hidden="true">壱</span>
        <h2 class="section__title">Overview</h2>
        <span class="section__jp" aria-hidden="true">概要</span>
      </div>
      <div class="p-overview__text">
        ${p.overview.map((t) => `<p>${esc(t)}</p>`).join('')}
      </div>
    </section>

    <!-- Gallery + Highlights share a wrapper: the gallery sticks inside it while
         Highlights slides over, and is released when the wrapper ends -->
    <div class="layer">
    <!-- ───────── 弐 Gallery ───────── -->
    <section class="section p-gallery layer__under">
      <div class="section__head">
        <span class="section__num" aria-hidden="true">弐</span>
        <h2 class="section__title">Gallery</h2>
        <span class="section__jp" aria-hidden="true">画像</span>
      </div>
      ${renderGallery(p, hasImage, imageSize)}
    </section>

    <!-- ───────── 参 Highlights ───────── -->
    <section class="section section--dark p-features layer__over" data-theme="dark">
      <div class="section__head">
        <span class="section__num" aria-hidden="true">参</span>
        <h2 class="section__title">Highlights</h2>
        <span class="section__jp" aria-hidden="true">要点</span>
      </div>
      <ol class="p-features__list">
        ${p.features.map((f, i) => `
        <li class="feature" data-reveal>
          <span class="feature__num" aria-hidden="true">${NUMERALS[i] ?? i + 1}</span>
          <h3>${esc(f.title)}</h3>
          <p>${esc(f.text)}</p>
        </li>`).join('')}
      </ol>
    </section>
    </div>

    <!-- ───────── 肆 Stack ───────── -->
    <section class="section p-stack">
      <div class="section__head">
        <span class="section__num" aria-hidden="true">肆</span>
        <h2 class="section__title">Stack</h2>
        <span class="section__jp" aria-hidden="true">技術</span>
      </div>
      <div class="p-stack__groups">
        ${p.stackGroups.map((g) => `
        <div class="p-stack__group" data-reveal>
          <h3>${esc(g.label)}</h3>
          <ul class="p-stack__tags">${g.items.map((t) => `<li class="tag">${esc(t)}</li>`).join('')}</ul>
        </div>`).join('')}
      </div>
      ${p.architecture ? `<p class="p-arch" data-reveal><span>Architecture</span>${esc(p.architecture)}</p>` : ''}
    </section>

    <!-- ───────── Next project ───────── -->
    ${showNext ? `
    <a class="p-next" href="/work/${esc(next.slug)}/" style="--c:${next.color}">
      <span class="p-next__media" style="view-transition-name: project-${esc(next.slug)}">
        ${media(next, next.cover, { sizes: '40vw', alt: '' }, hasImage)}
      </span>
      <span class="p-next__label">次 · Next project</span>
      <span class="p-next__name">${esc(next.name)}</span>
    </a>` : ''}

    <footer class="p-footer">
      <span>© 2026 Mounder Boudellioua</span>
      <a href="/#contact">Get in touch</a>
      <a href="#top">Back to top ↑</a>
    </footer>
  </main>

  <script type="module" src="/src/project.js"></script>
</body>
</html>`;
}
