/* ============================================
   REUSABLE COMPONENTS
   ============================================ */

/* --- SVG Icons (inline) --- */
const ICONS = {
  search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  calendar: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  user: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  mapPin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  globe: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  arrowRight: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  arrowLeft: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
  arrowUp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>',
  sun: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  moon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  users: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  book: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  heart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
  award: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
  chevronRight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  chevronLeft: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  star: '☆',
  mosque: '🕌',
  sparkles: '✨',
  play: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  image: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
  video: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
  facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
  instagram: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  youtube: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white"/></svg>',
  whatsapp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>'
};

/* --- Helper Functions --- */
function formatDate(dateStr) {
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

function generatePlaceholderImage(width, height, text, bgColor = '#2E7D32') {
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1"/>
        <stop offset="100%" style="stop-color:${adjustColor(bgColor, -30)};stop-opacity:1"/>
      </linearGradient>
      <pattern id="p" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M20 0L40 20L20 40L0 20Z" fill="rgba(255,255,255,0.04)"/>
      </pattern>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#g)"/>
    <rect width="${width}" height="${height}" fill="url(#p)"/>
    <text x="50%" y="45%" font-family="Poppins,sans-serif" font-size="${Math.min(width, height) * 0.06}" fill="rgba(255,255,255,0.9)" text-anchor="middle" dominant-baseline="middle" font-weight="600">${escapeXml(text)}</text>
    <text x="50%" y="58%" font-family="Poppins,sans-serif" font-size="${Math.min(width, height) * 0.035}" fill="rgba(255,255,255,0.5)" text-anchor="middle" dominant-baseline="middle">Al-Hidayah Jember</text>
  </svg>`)}`;
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
  return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
}

function escapeXml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* --- Component Renderers --- */

function renderNavbar(currentPage = 'beranda') {
  const pages = [
    { id: 'beranda', label: 'Beranda', hash: '#/' },
    { id: 'berita', label: 'Berita', hash: '#/berita' },
    { id: 'dokumentasi', label: 'Dokumentasi', hash: '#/dokumentasi' },
    { id: 'tentang', label: 'Tentang', hash: '#/tentang' },
    { id: 'kontak', label: 'Kontak', hash: '#/kontak' }
  ];

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

  return `
    <nav class="navbar navbar-transparent" id="main-navbar">
      <div class="navbar-inner">
        <a href="#/" class="navbar-brand" id="navbar-brand">
          <div class="brand-icon">🕌</div>
          <div class="brand-text">
            <span class="brand-name">Al-Hidayah</span>
            <span class="brand-sub">Kab. Jember</span>
          </div>
        </a>
        <div class="navbar-menu" id="navbar-menu">
          ${pages.map(p => `
            <a href="${p.hash}" class="navbar-link ${currentPage === p.id ? 'active' : ''}" data-page="${p.id}">${p.label}</a>
          `).join('')}
        </div>
        <div class="navbar-actions">
          <button class="theme-toggle" id="theme-toggle" aria-label="Toggle dark mode" title="Toggle Dark Mode">
            ${isDark ? ICONS.sun : ICONS.moon}
          </button>
          <button class="mobile-toggle" id="mobile-toggle" aria-label="Toggle menu">
            <div class="hamburger">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-about">
            <div class="footer-brand">
              <div class="footer-brand-icon">🕌</div>
              <span class="footer-brand-name">Al-Hidayah Jember</span>
            </div>
            <p>${ORG_DATA.shortDesc}</p>
            <div class="footer-social">
              <a href="#" class="footer-social-link" title="Facebook">${ICONS.facebook}</a>
              <a href="#" class="footer-social-link" title="Instagram">${ICONS.instagram}</a>
              <a href="#" class="footer-social-link" title="YouTube">${ICONS.youtube}</a>
              <a href="#" class="footer-social-link" title="WhatsApp">${ICONS.whatsapp}</a>
            </div>
          </div>
          <div class="footer-col">
            <h4 class="footer-title">Menu</h4>
            <div class="footer-links">
              <a href="#/" class="footer-link">${ICONS.chevronRight} Beranda</a>
              <a href="#/berita" class="footer-link">${ICONS.chevronRight} Berita</a>
              <a href="#/dokumentasi" class="footer-link">${ICONS.chevronRight} Dokumentasi</a>
              <a href="#/tentang" class="footer-link">${ICONS.chevronRight} Tentang Kami</a>
              <a href="#/kontak" class="footer-link">${ICONS.chevronRight} Kontak</a>
            </div>
          </div>
          <div class="footer-col">
            <h4 class="footer-title">Kegiatan</h4>
            <div class="footer-links">
              <a href="#/berita" class="footer-link">${ICONS.chevronRight} Pengajian Rutin</a>
              <a href="#/berita" class="footer-link">${ICONS.chevronRight} Bakti Sosial</a>
              <a href="#/berita" class="footer-link">${ICONS.chevronRight} Pendidikan</a>
              <a href="#/berita" class="footer-link">${ICONS.chevronRight} Ramadhan</a>
            </div>
          </div>
          <div class="footer-col">
            <h4 class="footer-title">Kontak</h4>
            <div class="footer-links">
              <span class="footer-link">${ICONS.mapPin} Kab. Jember, Jawa Timur</span>
              <span class="footer-link">${ICONS.phone} ${CONTACT_DATA.phone}</span>
              <span class="footer-link">${ICONS.mail} ${CONTACT_DATA.email}</span>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${new Date().getFullYear()} DPD Pengajian Al-Hidayah Kabupaten Jember. All rights reserved.</span>
          <span>Dibuat dengan ❤️ untuk Umat</span>
        </div>
      </div>
    </footer>
  `;
}

function renderNewsCard(news, size = 'normal') {
  const imgSrc = news.image || generatePlaceholderImage(600, 400, news.title.substring(0, 30), news.category === 'Pengajian' ? '#1B5E20' : news.category === 'Sosial' ? '#2E7D32' : news.category === 'Pendidikan' ? '#43A047' : '#F9A825');

  if (size === 'featured') {
    return `
      <article class="card card-featured fade-up" onclick="navigateTo('#/berita/${news.id}')">
        <div class="card-image-wrapper">
          <img src="${imgSrc}" alt="${news.title}" class="card-image" loading="lazy">
          <div class="card-overlay"></div>
        </div>
        <div class="card-body" style="display:flex;flex-direction:column;justify-content:center;">
          <span class="badge badge-primary">${news.category}</span>
          <h3 class="card-title" style="font-size:var(--font-size-2xl);margin-top:var(--space-3);-webkit-line-clamp:3;">${news.title}</h3>
          <p class="card-text" style="-webkit-line-clamp:4;">${news.excerpt}</p>
          <div class="card-meta">
            <span class="card-meta-item">${ICONS.calendar} ${formatDate(news.date)}</span>
            <span class="card-meta-item">${ICONS.clock} ${news.readTime}</span>
          </div>
          <a class="btn btn-ghost" style="align-self:flex-start;margin-top:var(--space-4);">Baca Selengkapnya ${ICONS.arrowRight}</a>
        </div>
      </article>
    `;
  }

  return `
    <article class="card fade-up" onclick="navigateTo('#/berita/${news.id}')" style="cursor:pointer;">
      <div class="card-image-wrapper">
        <img src="${imgSrc}" alt="${news.title}" class="card-image" loading="lazy">
        <div class="card-overlay"></div>
      </div>
      <div class="card-body">
        <span class="badge badge-primary" style="margin-bottom:var(--space-2);">${news.category}</span>
        <h3 class="card-title">${news.title}</h3>
        <p class="card-text">${news.excerpt}</p>
        <div class="card-meta">
          <span class="card-meta-item">${ICONS.calendar} ${formatDate(news.date)}</span>
          <span class="card-meta-item">${ICONS.user} ${news.author}</span>
        </div>
      </div>
    </article>
  `;
}

function renderGalleryItem(item) {
  const imgSrc = item.image || generatePlaceholderImage(600, 450, item.title.substring(0, 25), item.color || '#2E7D32');

  return `
    <div class="gallery-item scale-in" onclick="openLightbox('${imgSrc}', '${escapeXml(item.title)}')">
      <img src="${imgSrc}" alt="${item.title}" loading="lazy">
      <div class="gallery-item-overlay">
        <span class="gallery-item-title">${item.title}</span>
        <span class="gallery-item-event">${item.event} • ${formatDate(item.date)}</span>
      </div>
    </div>
  `;
}

function renderVideoCard(video) {
  return `
    <div class="video-card fade-up">
      <div class="video-wrapper">
        <iframe 
          src="https://www.youtube.com/embed/${video.embedId}" 
          title="${video.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowfullscreen
          loading="lazy">
        </iframe>
      </div>
      <div class="video-info">
        <h4 class="video-title">${video.title}</h4>
        <span class="video-date">${ICONS.calendar} ${formatDate(video.date)}</span>
      </div>
    </div>
  `;
}

function renderPagination(currentPage, totalPages) {
  if (totalPages <= 1) return '';

  let buttons = '';

  buttons += `<button class="pagination-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">${ICONS.chevronLeft}</button>`;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
      buttons += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      buttons += `<span class="pagination-btn" style="border:none;cursor:default;">...</span>`;
    }
  }

  buttons += `<button class="pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">${ICONS.chevronRight}</button>`;

  return `<div class="pagination">${buttons}</div>`;
}

function renderSearchBar(placeholder = 'Cari berita...', value = '') {
  return `
    <div class="search-input-wrapper">
      <span class="search-icon">${ICONS.search}</span>
      <input type="text" class="search-input" id="search-input" placeholder="${placeholder}" value="${value}" oninput="handleSearch(this.value)">
    </div>
  `;
}

function renderFilterTabs(categories, activeCategory) {
  return `
    <div class="filter-tabs" id="filter-tabs">
      ${categories.map(cat => `
        <button class="filter-tab ${activeCategory === cat ? 'active' : ''}" onclick="handleFilter('${cat}')">${cat}</button>
      `).join('')}
    </div>
  `;
}

function renderBreadcrumb(items) {
  return `
    <div class="breadcrumb">
      ${items.map((item, i) => {
        if (i === items.length - 1) {
          return `<span>${item.label}</span>`;
        }
        return `<a href="${item.href}">${item.label}</a><span class="breadcrumb-separator">${ICONS.chevronRight}</span>`;
      }).join('')}
    </div>
  `;
}

function renderStatCard(icon, number, label, iconClass = 'stat-icon-primary') {
  return `
    <div class="stat-card fade-up">
      <div class="stat-icon ${iconClass}">${icon}</div>
      <div class="stat-number">${number}</div>
      <div class="stat-label">${label}</div>
    </div>
  `;
}

function renderTeamCard(member) {
  return `
    <div class="team-card fade-up">
      <div class="team-avatar">${member.initials}</div>
      <h4 class="team-name">${member.name}</h4>
      <p class="team-role">${member.role}</p>
    </div>
  `;
}

function renderContactCard(icon, title, content) {
  return `
    <div class="contact-card fade-up">
      <div class="contact-icon">${icon}</div>
      <div class="contact-info">
        <h4>${title}</h4>
        <p>${content}</p>
      </div>
    </div>
  `;
}

function renderBackToTop() {
  return `
    <button class="back-to-top" id="back-to-top" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Back to top">
      ${ICONS.arrowUp}
    </button>
  `;
}

function renderLightbox() {
  return `
    <div class="lightbox" id="lightbox" onclick="closeLightbox(event)">
      <button class="lightbox-close" onclick="closeLightbox()">${ICONS.x}</button>
      <div class="lightbox-content">
        <img id="lightbox-img" src="" alt="">
      </div>
      <div class="lightbox-caption" id="lightbox-caption"></div>
    </div>
  `;
}
