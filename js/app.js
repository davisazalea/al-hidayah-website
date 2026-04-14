/* ============================================
   APP — Router, State, Initialization
   ============================================ */

/* --- Global State --- */
window.appState = {
  searchQuery: '',
  activeCategory: 'Semua',
  currentPage: 1,
  docTab: 'foto',
  docEventFilter: 'Semua'
};

/* --- Router --- */
function getRoute() {
  const hash = window.location.hash || '#/';
  return hash;
}

function navigateTo(hash) {
  window.location.hash = hash;
}

function getCurrentPageId(route) {
  if (route === '#/' || route === '' || route === '#') return 'beranda';
  if (route.startsWith('#/berita/')) return 'berita-detail';
  if (route === '#/berita') return 'berita';
  if (route === '#/dokumentasi') return 'dokumentasi';
  if (route === '#/tentang') return 'tentang';
  if (route === '#/kontak') return 'kontak';
  return 'beranda';
}

function renderPage() {
  const route = getRoute();
  const pageId = getCurrentPageId(route);
  const app = document.getElementById('app');
  const main = document.getElementById('main-content');

  // Reset scroll
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Render content
  let content = '';
  switch (pageId) {
    case 'beranda':
      content = renderHomePage();
      break;
    case 'berita':
      content = renderBeritaPage();
      break;
    case 'berita-detail':
      const id = route.split('/').pop();
      content = renderBeritaDetailPage(id);
      break;
    case 'dokumentasi':
      content = renderDokumentasiPage();
      break;
    case 'tentang':
      content = renderTentangPage();
      break;
    case 'kontak':
      content = renderKontakPage();
      break;
    default:
      content = renderHomePage();
  }

  // Update DOM
  main.innerHTML = content;

  // Re-render navbar
  const navContainer = document.getElementById('navbar-container');
  navContainer.innerHTML = renderNavbar(pageId === 'berita-detail' ? 'berita' : pageId);

  // Update page title
  updatePageTitle(pageId);

  // Re-init components
  setTimeout(() => {
    initScrollAnimations();
    initNavbarScroll();
    initMobileMenu();
    initThemeToggle();
    updateNavbarStyle();
  }, 50);
}

/* --- Page Title --- */
function updatePageTitle(pageId) {
  const titles = {
    'beranda': 'Beranda',
    'berita': 'Berita & Kegiatan',
    'berita-detail': 'Detail Berita',
    'dokumentasi': 'Dokumentasi',
    'tentang': 'Tentang Kami',
    'kontak': 'Kontak'
  };
  document.title = `${titles[pageId] || 'Beranda'} — DPD Pengajian Al-Hidayah Kab. Jember`;
}

/* --- Navbar Scroll Effect --- */
function initNavbarScroll() {
  const navbar = document.getElementById('main-navbar');
  if (!navbar) return;

  const onScroll = () => {
    updateNavbarStyle();
  };

  window.removeEventListener('scroll', window._navbarScrollHandler);
  window._navbarScrollHandler = onScroll;
  window.addEventListener('scroll', onScroll, { passive: true });
}

function updateNavbarStyle() {
  const navbar = document.getElementById('main-navbar');
  if (!navbar) return;
  
  const route = getRoute();
  const pageId = getCurrentPageId(route);
  const isHomePage = pageId === 'beranda';

  if (window.scrollY > 50 || !isHomePage) {
    navbar.classList.remove('navbar-transparent');
    navbar.classList.add('navbar-solid');
  } else {
    navbar.classList.remove('navbar-solid');
    navbar.classList.add('navbar-transparent');
  }

  // Back to top button
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
}

/* --- Mobile Menu --- */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('navbar-menu');
  if (!toggle || !menu) return;

  toggle.onclick = () => {
    toggle.classList.toggle('open');
    menu.classList.toggle('open');
  };

  // Close on link click
  menu.querySelectorAll('.navbar-link').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      menu.classList.remove('open');
    });
  });
}

/* --- Dark Mode --- */
function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  toggle.onclick = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    toggle.innerHTML = newTheme === 'dark' ? ICONS.sun : ICONS.moon;
  };
}

function loadTheme() {
  const saved = localStorage.getItem('theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
}

/* --- Scroll Animations --- */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-up, .fade-in, .slide-left, .slide-right, .scale-in');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Stagger animations
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all
    elements.forEach(el => el.classList.add('visible'));
  }
}

/* --- Search & Filter --- */
function handleSearch(query) {
  window.appState.searchQuery = query;
  window.appState.currentPage = 1;
  renderPageContent();
}

function handleFilter(category) {
  const pageId = getCurrentPageId(getRoute());

  if (pageId === 'dokumentasi') {
    window.appState.docEventFilter = category;
  } else {
    window.appState.activeCategory = category;
    window.appState.currentPage = 1;
  }
  renderPageContent();
}

function changePage(page) {
  window.appState.currentPage = page;
  renderPageContent();
  // Scroll to top of content
  const toolbar = document.querySelector('.berita-toolbar');
  if (toolbar) {
    toolbar.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function switchDocTab(tab) {
  window.appState.docTab = tab;
  renderPageContent();
}

/* --- Re-render just the main content --- */
function renderPageContent() {
  const route = getRoute();
  const pageId = getCurrentPageId(route);
  const main = document.getElementById('main-content');

  let content = '';
  switch (pageId) {
    case 'berita': content = renderBeritaPage(); break;
    case 'dokumentasi': content = renderDokumentasiPage(); break;
    default: return;
  }

  main.innerHTML = content;

  setTimeout(() => {
    initScrollAnimations();
  }, 50);
}

/* --- Lightbox --- */
function openLightbox(src, caption) {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');

  if (lightbox && img) {
    img.src = src;
    img.alt = caption;
    captionEl.textContent = caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox(event) {
  if (event && event.target !== event.currentTarget && !event.target.closest('.lightbox-close')) return;
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* --- Contact Form --- */
function handleContactSubmit(event) {
  event.preventDefault();
  const btn = document.getElementById('contact-submit-btn');
  btn.innerHTML = '✓ Pesan Terkirim!';
  btn.style.background = 'var(--gradient-accent)';
  btn.style.color = 'var(--primary-900)';
  btn.disabled = true;
  
  showToast('Pesan Anda berhasil dikirim! Kami akan segera merespons.');

  setTimeout(() => {
    btn.innerHTML = `${ICONS.send} Kirim Pesan`;
    btn.style.background = '';
    btn.style.color = '';
    btn.disabled = false;
    document.getElementById('contact-form').reset();
  }, 3000);
}

/* --- Share Article --- */
function shareArticle(platform) {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(document.title);

  const urls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    whatsapp: `https://wa.me/?text=${title}%20${url}`,
    twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`
  };

  window.open(urls[platform], '_blank', 'width=600,height=400');
}

/* --- Toast --- */
function showToast(message) {
  let toast = document.getElementById('app-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* --- Keyboard Navigation --- */
function initKeyboardNav() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      const menu = document.getElementById('navbar-menu');
      const toggle = document.getElementById('mobile-toggle');
      if (menu && toggle) {
        menu.classList.remove('open');
        toggle.classList.remove('open');
      }
    }
  });
}

/* --- INIT --- */
function init() {
  loadTheme();

  const app = document.getElementById('app');
  app.innerHTML = `
    <div id="navbar-container"></div>
    <main id="main-content"></main>
    <div id="footer-container"></div>
    ${renderBackToTop()}
    ${renderLightbox()}
  `;

  // Render footer (persistent)
  document.getElementById('footer-container').innerHTML = renderFooter();

  // Initial render
  renderPage();

  // Listen for route changes
  window.addEventListener('hashchange', () => {
    // Reset state on page change
    const pageId = getCurrentPageId(getRoute());
    if (pageId !== 'berita') {
      window.appState.searchQuery = '';
      window.appState.activeCategory = 'Semua';
      window.appState.currentPage = 1;
    }
    if (pageId !== 'dokumentasi') {
      window.appState.docTab = 'foto';
      window.appState.docEventFilter = 'Semua';
    }
    renderPage();
  });

  // Keyboard nav
  initKeyboardNav();

  // Hide loading screen
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    if (loader) loader.classList.add('hidden');
  }, 800);
}

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
