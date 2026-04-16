/* ============================================
   PAGE RENDERERS
   ============================================ */

/* --- HOMEPAGE --- */
function renderHomePage() {
  return `
    <section class="hero" id="hero-section">
      <div class="hero-bg-pattern"></div>
      <div class="hero-geometric hero-geometric-1"></div>
      <div class="hero-geometric hero-geometric-2"></div>
      <div class="hero-geometric hero-geometric-3"></div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-badge fade-up">
            <span>✨</span>
            <span>Portal Resmi Al-Hidayah Jember</span>
          </div>
          <h1 class="hero-title fade-up">
            DPD Pengajian<br>
            <span class="highlight">Al-Hidayah</span><br>
            Kabupaten Jember
          </h1>
          <p class="hero-description fade-up">
            Menjadi wadah silaturahmi, dakwah, dan pembinaan keagamaan 
            bagi masyarakat Muslim di Kabupaten Jember dan sekitarnya.
          </p>
          <div class="hero-actions fade-up">
            <a href="#/berita" class="btn btn-accent btn-lg">
              Lihat Kegiatan ${ICONS.arrowRight}
            </a>
            <a href="#/tentang" class="btn btn-outline-white btn-lg">
              Tentang Kami
            </a>
          </div>
          <div class="hero-stats fade-up">
            <div class="hero-stat">
              <div class="hero-stat-number">${ORG_DATA.stats.members}</div>
              <div class="hero-stat-label">Jamaah Aktif</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-number">${ORG_DATA.stats.branches}</div>
              <div class="hero-stat-label">Cabang</div>
            </div>
            <div class="hero-stat">
              <div class="hero-stat-number">${ORG_DATA.stats.events}</div>
              <div class="hero-stat-label">Kegiatan</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Berita Terbaru -->
    <section class="section home-news-section" id="news-section">
      <div class="container">
        <div class="section-header">
          <h2 class="fade-up">Berita Terbaru</h2>
          <p class="fade-up">Ikuti perkembangan terkini kegiatan DPD Pengajian Al-Hidayah Kabupaten Jember</p>
        </div>

        <div class="featured-news">
          ${renderNewsCard(NEWS_DATA[0], 'featured')}
        </div>

        <div class="news-grid">
          ${NEWS_DATA.slice(1, 4).map(n => renderNewsCard(n)).join('')}
        </div>

        <div class="text-center mt-8 fade-up">
          <a href="#/berita" class="btn btn-outline btn-lg">Lihat Semua Berita ${ICONS.arrowRight}</a>
        </div>
      </div>
    </section>

    <!-- Tentang Singkat -->
    <section class="section section-alt" id="about-section">
      <div class="container">
        <div class="home-about">
          <div class="home-about-content slide-left">
            <span class="badge badge-accent" style="margin-bottom:var(--space-4);">Tentang Kami</span>
            <h2>Menebar Dakwah,<br>Membangun Ukhuwah</h2>
            <p>${ORG_DATA.description}</p>
            <p>Dengan visi menjadi organisasi dakwah terdepan, Al-Hidayah terus berkomitmen menyelenggarakan program-program berkualitas di bidang pendidikan, sosial, dan keagamaan.</p>
            <a href="#/tentang" class="btn btn-primary" style="margin-top:var(--space-4);">Selengkapnya ${ICONS.arrowRight}</a>
          </div>
          <div class="home-about-image slide-right">
            <img src="${generatePlaceholderImage(600, 400, 'Pengajian Al-Hidayah', '#1B5E20')}" alt="Kegiatan Al-Hidayah">
          </div>
        </div>
      </div>
    </section>

    <!-- Statistik -->
    <section class="section" id="stats-section">
      <div class="container">
        <div class="section-header">
          <h2 class="fade-up">Al-Hidayah dalam Angka</h2>
          <p class="fade-up">Pencapaian dan dampak yang telah kami raih bersama</p>
        </div>
        <div class="home-stats">
          ${renderStatCard(ICONS.users, ORG_DATA.stats.members, 'Jamaah Aktif', 'stat-icon-primary')}
          ${renderStatCard(ICONS.home, ORG_DATA.stats.branches, 'Cabang Kecamatan', 'stat-icon-accent')}
          ${renderStatCard(ICONS.book, ORG_DATA.stats.events, 'Kegiatan Terselenggara', 'stat-icon-primary')}
          ${renderStatCard(ICONS.heart, ORG_DATA.stats.beneficiaries, 'Penerima Manfaat', 'stat-icon-accent')}
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="home-cta" id="cta-section">
      <div class="hero-bg-pattern"></div>
      <div class="container">
        <div class="home-cta-content fade-up">
          <h2>Mari Bergabung Bersama Kami</h2>
          <p>Jadilah bagian dari keluarga besar Al-Hidayah Jember. Bersama kita wujudkan masyarakat yang beriman, berilmu, dan berakhlak mulia.</p>
          <div class="flex justify-center gap-4" style="margin-top:var(--space-6);">
            <a href="#" class="footer-social-link" title="Facebook" style="width:50px;height:50px;font-size:1.5rem;">${ICONS.facebook}</a>
            <a href="#" class="footer-social-link" title="Instagram" style="width:50px;height:50px;font-size:1.5rem;">${ICONS.instagram}</a>
            <a href="#" class="footer-social-link" title="YouTube" style="width:50px;height:50px;font-size:1.5rem;">${ICONS.youtube}</a>
            <a href="#" class="footer-social-link" title="WhatsApp" style="width:50px;height:50px;font-size:1.5rem;">${ICONS.whatsapp}</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* --- BERITA PAGE --- */
function renderBeritaPage() {
  const state = window.appState || {};
  const searchQuery = state.searchQuery || '';
  const activeCategory = state.activeCategory || 'Semua';
  const currentPage = state.currentPage || 1;
  const perPage = 6;

  let filtered = [...NEWS_DATA];
  
  if (activeCategory !== 'Semua') {
    filtered = filtered.filter(n => n.category === activeCategory);
  }
  
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(n => 
      n.title.toLowerCase().includes(q) || 
      n.excerpt.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q)
    );
  }

  filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalPages = Math.ceil(filtered.length / perPage);
  const startIdx = (currentPage - 1) * perPage;
  const paged = filtered.slice(startIdx, startIdx + perPage);

  return `
    <div class="page-header">
      <div class="hero-bg-pattern"></div>
      <div class="container">
        <div class="page-header-content">
          ${renderBreadcrumb([
            { label: 'Beranda', href: '#/' },
            { label: 'Berita' }
          ])}
          <h1 class="fade-up">Berita & Kegiatan</h1>
          <p class="fade-up">Ikuti perkembangan terkini kegiatan DPD Pengajian Al-Hidayah Kabupaten Jember</p>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="container">
        <div class="berita-toolbar fade-up">
          <div class="search-bar">
            ${renderSearchBar('Cari berita...', searchQuery)}
          </div>
          ${renderFilterTabs(CATEGORIES, activeCategory)}
        </div>

        <div class="berita-results-info fade-up">
          Menampilkan ${paged.length} dari ${filtered.length} berita
          ${searchQuery ? ` untuk "<strong>${searchQuery}</strong>"` : ''}
          ${activeCategory !== 'Semua' ? ` dalam kategori <strong>${activeCategory}</strong>` : ''}
        </div>

        ${paged.length > 0 ? `
          <div class="berita-grid">
            ${paged.map(n => renderNewsCard(n)).join('')}
          </div>
          ${renderPagination(currentPage, totalPages)}
        ` : `
          <div class="empty-state fade-up">
            <div class="empty-state-icon">📰</div>
            <h3>Tidak Ada Berita</h3>
            <p>Tidak ditemukan berita yang sesuai dengan pencarian atau filter Anda.</p>
            <button class="btn btn-outline" style="margin-top:var(--space-4)" onclick="handleFilter('Semua');document.getElementById('search-input').value='';window.appState.searchQuery='';">Reset Filter</button>
          </div>
        `}
      </div>
    </section>
  `;
}

/* --- BERITA DETAIL --- */
function renderBeritaDetailPage(id) {
  const news = NEWS_DATA.find(n => n.id === parseInt(id));
  if (!news) {
    return `
      <div class="page-header">
        <div class="hero-bg-pattern"></div>
        <div class="container"><div class="page-header-content">
          <h1>Artikel Tidak Ditemukan</h1>
          <p>Artikel yang Anda cari tidak ditemukan.</p>
        </div></div>
      </div>
      <section class="section">
        <div class="container text-center">
          <a href="#/berita" class="btn btn-primary">Kembali ke Berita</a>
        </div>
      </section>
    `;
  }

  const imgSrc = news.image || generatePlaceholderImage(800, 400, news.title.substring(0, 35), '#1B5E20');
  
  const relatedNews = NEWS_DATA.filter(n => n.id !== news.id && n.category === news.category).slice(0, 3);
  const extraRelated = relatedNews.length < 3 ? NEWS_DATA.filter(n => n.id !== news.id && n.category !== news.category).slice(0, 3 - relatedNews.length) : [];
  const allRelated = [...relatedNews, ...extraRelated];

  return `
    <div class="page-header">
      <div class="hero-bg-pattern"></div>
      <div class="container">
        <div class="page-header-content">
          ${renderBreadcrumb([
            { label: 'Beranda', href: '#/' },
            { label: 'Berita', href: '#/berita' },
            { label: news.title.substring(0, 40) + '...' }
          ])}
        </div>
      </div>
    </div>

    <section class="section" style="padding-top:var(--space-8);">
      <div class="container">
        <article class="article-container">
          <header class="article-header fade-up">
            <div class="article-category">
              <span class="badge badge-primary">${news.category}</span>
            </div>
            <h1 class="article-title">${news.title}</h1>
            <div class="article-meta">
              <span class="article-meta-item">${ICONS.calendar} ${formatDate(news.date)}</span>
              <span class="article-meta-item">${ICONS.user} ${news.author}</span>
              <span class="article-meta-item">${ICONS.clock} ${news.readTime}</span>
            </div>
          </header>

          <div class="article-cover fade-up">
            <img src="${imgSrc}" alt="${news.title}">
          </div>

          <div class="article-content fade-up">
            ${news.content}
          </div>

          <div class="article-share fade-up">
            <span>Bagikan:</span>
            <button class="btn btn-sm btn-outline" onclick="shareArticle('facebook')">Facebook</button>
            <button class="btn btn-sm btn-outline" onclick="shareArticle('whatsapp')">WhatsApp</button>
            <button class="btn btn-sm btn-outline" onclick="shareArticle('twitter')">Twitter</button>
          </div>

          ${allRelated.length > 0 ? `
            <div class="related-news fade-up">
              <h3>Berita Lainnya</h3>
              <div class="related-news-grid">
                ${allRelated.map(n => renderNewsCard(n)).join('')}
              </div>
            </div>
          ` : ''}
        </article>
      </div>
    </section>
  `;
}

/* --- TENTANG PAGE --- */
function renderTentangPage() {
  return `
    <div class="page-header">
      <div class="hero-bg-pattern"></div>
      <div class="container">
        <div class="page-header-content">
          ${renderBreadcrumb([
            { label: 'Beranda', href: '#/' },
            { label: 'Tentang Kami' }
          ])}
          <h1 class="fade-up">Tentang Kami</h1>
          <p class="fade-up">Mengenal lebih dekat DPD Pengajian Al-Hidayah Kabupaten Jember</p>
        </div>
      </div>
    </div>

    <!-- Profil -->
    <section class="section">
      <div class="container">
        <div class="tentang-hero fade-up">
          <span class="badge badge-accent" style="margin-bottom:var(--space-4);">Profil Organisasi</span>
          <h2 style="font-size:var(--font-size-4xl);margin-bottom:var(--space-6);">${ORG_DATA.fullName}</h2>
          <p>${ORG_DATA.description}</p>
        </div>

        <!-- Visi Misi -->
        <div class="visi-misi">
          <div class="visi-card fade-up">
            <h3>🎯 Visi</h3>
            <p>${ORG_DATA.visi}</p>
          </div>
          <div class="misi-card fade-up">
            <h3>📋 Misi</h3>
            <div class="misi-list">
              ${ORG_DATA.misi.map((m, i) => `
                <div class="misi-item">
                  <span class="misi-item-number">${i + 1}</span>
                  <span>${m}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sejarah -->
    <section class="section section-alt">
      <div class="container">
        <div class="sejarah-section">
          <div class="sejarah-content slide-left">
            <span class="badge badge-primary" style="margin-bottom:var(--space-4);">Sejarah</span>
            <h2>Perjalanan Al-Hidayah</h2>
            <p>${ORG_DATA.sejarah}</p>
            <div class="flex gap-4" style="margin-top:var(--space-6);">
              ${renderStatCard('🕌', '2010', 'Tahun Berdiri', 'stat-icon-primary')}
              ${renderStatCard('📍', '15', 'Kecamatan', 'stat-icon-accent')}
            </div>
          </div>
          <div class="sejarah-image slide-right">
            <img src="${generatePlaceholderImage(600, 380, 'Sejarah Al-Hidayah', '#1B5E20')}" alt="Sejarah Al-Hidayah">
          </div>
        </div>
      </div>
    </section>

    <!-- Struktur -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2 class="fade-up">Struktur Kepengurusan</h2>
          <p class="fade-up">Pengurus DPD Pengajian Al-Hidayah Kabupaten Jember Periode 2024-2029</p>
        </div>
        <div class="struktur-grid">
          ${TEAM_DATA.map(m => renderTeamCard(m)).join('')}
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <h2 class="fade-up">Pencapaian Kami</h2>
          <p class="fade-up">Dampak nyata yang telah kami berikan kepada masyarakat Jember</p>
        </div>
        <div class="home-stats">
          ${renderStatCard(ICONS.users, ORG_DATA.stats.members, 'Jamaah Aktif', 'stat-icon-primary')}
          ${renderStatCard(ICONS.home, ORG_DATA.stats.branches, 'Cabang Kecamatan', 'stat-icon-accent')}
          ${renderStatCard(ICONS.book, ORG_DATA.stats.events, 'Kegiatan Terselenggara', 'stat-icon-primary')}
          ${renderStatCard(ICONS.heart, ORG_DATA.stats.beneficiaries, 'Penerima Manfaat', 'stat-icon-accent')}
        </div>
      </div>
    </section>
  `;
}
