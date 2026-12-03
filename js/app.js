/* ==========================================================================
   PT Bintang Bali Bina Persada (B3P) — Interactive SPA Application
   Clean routing, executive mega-menu, ecosystem explorer, product detail modal,
   live search, and unit-routed contact form.
   ========================================================================== */

(function () {
  const DATA = window.B3P_DATA;

  // State
  const state = {
    activeCycleIndex: 0,
    productFilter: 'semua',
    prefillUnit: '',
    prefillTopic: '',
  };

  // Crisp inline SVG icon library (consistent stroke weight & visual language)
  const ICONS = {
    arrow: `<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`,
    book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    sprout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    handshake: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  };

  // DOM References
  const appRoot = document.getElementById('appRoot');
  const siteHeader = document.getElementById('siteHeader');
  const megaUnitsMenu = document.getElementById('megaUnitsMenu');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const productModal = document.getElementById('productModal');
  const productModalBox = document.getElementById('productModalBox');

  // Helper: Navigate programmatically
  function navigate(hash) {
    window.location.hash = hash.startsWith('#') ? hash : '#' + hash;
  }

  function goToContact(unitValue, topic) {
    state.prefillUnit = unitValue || '';
    state.prefillTopic = topic || '';
    closeAllModals();
    navigate('kontak');
  }

  // Render Header Mega Menu
  function initMegaMenu() {
    megaUnitsMenu.innerHTML = `
      <div class="mega-grid">
        ${DATA.units
          .map(
            (u) => `
          <a href="#unit/${u.id}" class="mega-card">
            <div class="mega-card-logo">
              <img src="${u.logo}" alt="Logo ${u.name}" />
            </div>
            <div class="mega-card-body">
              <strong>${u.name}</strong>
              <p>${u.sector}</p>
            </div>
          </a>
        `
          )
          .join('')}
      </div>
      <div class="mega-footer">
        <span>Empat pilar saling terintegrasi dalam satu ekosistem B3P.</span>
        <a href="#unit-usaha" class="link-arrow">Lihat Semua Unit ${ICONS.arrow}</a>
      </div>
    `;
  }

  // Reusable Component: 4 Unit Cards
  function renderUnitCards() {
    return `
      <div class="units-grid">
        ${DATA.units
          .map((u) => {
            const unitProducts = u.productIds
              .map((pid) => DATA.products.find((p) => p.id === pid))
              .filter(Boolean);
            return `
            <article class="unit-card">
              <div class="unit-card-media">
                <img class="cover-img" src="${u.image}" alt="${u.name}" loading="lazy" />
                <span class="unit-sector-pill">${u.sector}</span>
                <div class="unit-emblem">
                  <img src="${u.logo}" alt="Logo ${u.name}" />
                </div>
              </div>
              <div class="unit-card-body">
                <h3>${u.name}</h3>
                <p>${u.shortDesc}</p>
                <div class="unit-chips" aria-label="Produk dan brand unggulan">
                  ${unitProducts
                    .map(
                      (p) => `
                    <button type="button" class="chip" data-open-product="${p.id}">
                      ${p.name}
                    </button>
                  `
                    )
                    .join('')}
                </div>
                <div class="unit-card-foot">
                  <a href="#unit/${u.id}" class="link-arrow">Pelajari ${u.shortName} ${ICONS.arrow}</a>
                  <button type="button" class="btn btn--outline btn--sm" data-inquire-unit="${u.contactValue}">
                    Konsultasi
                  </button>
                </div>
              </div>
            </article>
          `;
          })
          .join('')}
      </div>
    `;
  }

  // Reusable Component: Interactive Innovation Cycle
  function renderEcosystemCycle() {
    const active = DATA.ecosystemCycle[state.activeCycleIndex];
    return `
      <div class="cycle-wrapper" id="ecosystemCycle">
        <div class="cycle-steps" role="tablist" aria-label="Siklus Ekosistem Inovasi B3P">
          ${DATA.ecosystemCycle
            .map(
              (c, idx) => `
            <button
              type="button"
              role="tab"
              aria-selected="${idx === state.activeCycleIndex}"
              class="cycle-step ${idx === state.activeCycleIndex ? 'active' : ''}"
              data-cycle-idx="${idx}"
            >
              <div class="cycle-num">
                <span>TAHAP ${c.step}</span>
                ${idx < 4 ? '<span>&rarr;</span>' : ''}
              </div>
              <div class="cycle-step-icon">${ICONS[c.icon]}</div>
              <h4>${c.en}</h4>
              <span>${c.id}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <div class="cycle-detail-bar" id="cycleDetailBar">
          <div class="cycle-detail-text">
            <h4>${active.step}. ${active.title}</h4>
            <p>${active.desc}</p>
          </div>
          <span class="cycle-unit-tag">${active.unit}</span>
        </div>
      </div>
    `;
  }

  // Reusable Component: Filterable Products Grid
  function renderProductsGrid(filterKey) {
    const items =
      filterKey === 'semua'
        ? DATA.products
        : DATA.products.filter((p) => p.filterKey === filterKey);

    return `
      <div class="products-grid">
        ${items
          .map(
            (p) => `
          <article class="product-card" data-open-product="${p.id}" tabindex="0" role="button" aria-label="Lihat detail ${p.name}">
            <div class="product-card-media">
              <img src="${p.image}" alt="${p.name}" loading="lazy" />
              <span class="product-unit-badge">${p.unitName}</span>
            </div>
            <div class="product-card-body">
              <span class="product-category">${p.category}</span>
              <h3>${p.name}</h3>
              <p>${p.shortDesc}</p>
              <span class="link-arrow">Lihat Detail ${ICONS.arrow}</span>
            </div>
          </article>
        `
          )
          .join('')}
      </div>
    `;
  }

  // Reusable Component: CTA Banner
  function renderCtaBox(title, desc, unitValue = '') {
    return `
      <section class="section section--compact">
        <div class="container">
          <div class="cta-box">
            <img class="cta-box-bg" src="assets/cta-bali.jpg" alt="Lanskap hijau Bali" loading="lazy" />
            <div class="cta-box-scrim"></div>
            <div class="cta-box-content">
              <h2>${title}</h2>
              <p>${desc}</p>
            </div>
            <div class="cta-box-actions">
              <button type="button" class="btn btn--white btn--lg" data-inquire-unit="${unitValue}">
                Hubungi Kami ${ICONS.arrow}
              </button>
              <a href="mailto:${DATA.company.email}" class="btn btn--outline-light btn--lg">
                Email Resmi
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // VIEW 1: BERANDA (HOME)
  // =========================================================================
  function renderHome() {
    appRoot.innerHTML = `
      <!-- Hero -->
      <section class="hero">
        <img class="hero-bg" src="assets/hero-bali.jpg" alt="Pura Ulun Danu Beratan Bali saat matahari terbit" />
        <div class="hero-scrim"></div>
        <div class="container">
          <div class="hero-content">
            <div class="hero-badge">
              <span class="hero-badge-dot"></span>
              <span>PT Bintang Bali Bina Persada &bull; Bali, Indonesia</span>
            </div>
            <h1 class="hero-title">${DATA.company.heroTitle}</h1>
            <p class="hero-desc">${DATA.company.heroSubtitle}</p>
            <div class="hero-actions">
              <a href="#unit-usaha" class="btn btn--gold btn--lg">
                Jelajahi Unit Usaha ${ICONS.arrow}
              </a>
              <a href="#kontak" class="btn btn--outline-light btn--lg">
                Konsultasi &amp; Kolaborasi
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Floating Trust & Scale Metrics -->
      <div class="metrics-strip">
        <div class="container">
          <div class="metrics-card">
            ${DATA.metrics
              .map(
                (m) => `
              <div class="metric-item">
                <div class="metric-value">${m.value}<span>${m.suffix}</span></div>
                <div class="metric-label">${m.label}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <!-- Customer Wayfinding: Instant Clarity for Visitors -->
      <section class="section">
        <div class="container">
          <div class="section-head section-head--center">
            <span class="eyebrow">Mulai dari Kebutuhan Anda</span>
            <h2 class="section-title">Bagaimana B3P Dapat Membantu Anda?</h2>
            <p class="section-subtitle">
              Pilih bidang yang paling relevan dengan kebutuhan institusi, bisnis, atau perjalanan Anda untuk langsung terhubung dengan unit usaha yang tepat.
            </p>
          </div>
          <div class="needs-grid">
            ${DATA.customerNeeds
              .map(
                (n) => `
              <a href="#${n.route}" class="need-card">
                <div class="need-icon">${ICONS[n.icon]}</div>
                <span class="need-audience">${n.audience}</span>
                <h3>${n.title}</h3>
                <p>${n.desc}</p>
                <span class="need-target">${n.targetText} ${ICONS.arrow}</span>
              </a>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- About Preview -->
      <section class="section section--sand">
        <div class="container">
          <div class="split-grid">
            <div>
              <span class="eyebrow">Tentang Kami</span>
              <h2 class="section-title">Ekosistem Bisnis &amp; Inovasi yang Berakar di Bali</h2>
              <p class="section-subtitle">
                PT Bintang Bali Bina Persada (B3P) dibangun bukan sekadar sebagai penyedia jasa, melainkan sebagai <strong>business and innovation ecosystem</strong> yang menghubungkan pendidikan, penelitian, teknologi, penerbitan, agrikultur, dan hospitality agar menghasilkan dampak terukur bagi masyarakat.
              </p>
              <div class="value-list">
                ${DATA.values
                  .map(
                    (v) => `
                  <div class="value-row">
                    <div class="value-check">${ICONS.check}</div>
                    <div>
                      <strong>${v.title}</strong>
                      <span>${v.desc}</span>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <a href="#tentang/profil" class="btn btn--primary">
                  Profil Lengkap B3P ${ICONS.arrow}
                </a>
                <a href="#tentang/visi-misi" class="btn btn--outline">
                  Visi &amp; Misi
                </a>
              </div>
            </div>
            <div class="media-frame">
              <img src="assets/about-building.jpg" alt="Gedung PT Bintang Bali Bina Persada di Bali" loading="lazy" />
              <div class="media-caption">
                <div>
                  <strong>Kantor Pusat &amp; Ekosistem B3P</strong>
                  <div>Denpasar &amp; Badung, Bali</div>
                </div>
                <a href="#tentang/manifesto" style="color:#f4a21c; font-weight:700; font-size:13px;">Manifesto &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Four Business Pillars -->
      <section class="section">
        <div class="container">
          <div class="section-head section-head--split">
            <div>
              <span class="eyebrow">Unit Usaha</span>
              <h2 class="section-title">Empat Pilar untuk Kemajuan Bersama</h2>
              <p class="section-subtitle">
                Setiap unit usaha memiliki spesialisasi tersendiri namun saling terhubung untuk mengubah riset menjadi produk, pengalaman, dan keberlanjutan.
              </p>
            </div>
            <a href="#unit-usaha" class="btn btn--outline">
              Bandingkan Semua Unit ${ICONS.arrow}
            </a>
          </div>
          ${renderUnitCards()}
        </div>
      </section>

      <!-- Interactive Innovation Cycle -->
      <section class="section section--navy">
        <div class="container">
          <div class="section-head section-head--split">
            <div>
              <span class="eyebrow eyebrow--light">Filosofi Ekosistem B3P</span>
              <h2 class="section-title">Dari Pengetahuan Menuju Dampak Nyata</h2>
              <p class="section-subtitle">
                Klik setiap tahapan di bawah ini untuk melihat bagaimana keempat unit usaha B3P bekerja sebagai satu siklus yang saling menguatkan.
              </p>
            </div>
            <a href="#tentang/filosofi" class="btn btn--outline-light">
              Pelajari Filosofi ${ICONS.arrow}
            </a>
          </div>
          ${renderEcosystemCycle()}
        </div>
      </section>

      <!-- Filterable Flagship Products & Brands -->
      <section class="section section--sand">
        <div class="container">
          <div class="section-head section-head--split">
            <div>
              <span class="eyebrow">Produk &amp; Brand Unggulan</span>
              <h2 class="section-title">Solusi Nyata dari Setiap Unit Usaha</h2>
              <p class="section-subtitle">
                Klik kartu produk atau brand mana saja untuk melihat fitur, cara kerja, dan opsi kolaborasi.
              </p>
            </div>
            <a href="#produk" class="btn btn--outline">
              Lihat Katalog Lengkap ${ICONS.arrow}
            </a>
          </div>

          <div class="filter-bar" role="tablist" aria-label="Filter kategori produk">
            <button type="button" class="filter-btn ${state.productFilter === 'semua' ? 'active' : ''}" data-filter="semua">Semua (8)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'teknologi' ? 'active' : ''}" data-filter="teknologi">Teknologi &amp; IoT</button>
            <button type="button" class="filter-btn ${state.productFilter === 'edukasi' ? 'active' : ''}" data-filter="edukasi">Edukasi &amp; Jurnal</button>
            <button type="button" class="filter-btn ${state.productFilter === 'hospitality' ? 'active' : ''}" data-filter="hospitality">Hospitality</button>
            <button type="button" class="filter-btn ${state.productFilter === 'agrikultur' ? 'active' : ''}" data-filter="agrikultur">Agrikultur</button>
          </div>

          <div id="productsGridWrap">
            ${renderProductsGrid(state.productFilter)}
          </div>
        </div>
      </section>

      ${renderCtaBox(
        'Bersama B3P, Menuju Bali yang Lebih Baik',
        'Terbuka untuk kerja sama riset teknologi, penerbitan ilmiah, agrikultur berkelanjutan, hingga pengalaman hospitality khas Bali.'
      )}
    `;
  }

  // =========================================================================
  // VIEW 2: TENTANG KAMI (UNIFIED: PROFIL / VISI MISI / FILOSOFI / MANIFESTO)
  // =========================================================================
  function renderAbout(subtab = 'profil') {
    const validTabs = ['profil', 'visi-misi', 'filosofi', 'manifesto'];
    const current = validTabs.includes(subtab) ? subtab : 'profil';

    const bannerCopy = {
      profil: {
        crumb: 'Tentang Kami',
        title: 'Tentang PT Bintang Bali Bina Persada',
        desc: 'Membangun ekosistem bisnis dan inovasi berbasis pengetahuan, teknologi modern, serta kearifan lokal Bali.',
      },
      'visi-misi': {
        crumb: 'Visi & Misi',
        title: 'Arah dan Tujuan Kami untuk Bali',
        desc: 'Berkomitmen menghadirkan inovasi berkelanjutan, SDM unggul, dan kontribusi nyata bagi masyarakat.',
      },
      filosofi: {
        crumb: 'Filosofi Perusahaan',
        title: 'Filosofi & Siklus Inovasi B3P',
        desc: 'Fondasi nilai dan pemikiran yang menyatukan keempat unit usaha dalam satu ekosistem berkelanjutan.',
      },
      manifesto: {
        crumb: 'The B3P Manifesto',
        title: 'The Bintang Bali Manifesto',
        desc: 'Prinsip-prinsip yang menuntun kami dalam mengejar pengetahuan, kreasi, dan dampak abadi bagi negeri.',
      },
    }[current];

    let tabBody = '';

    if (current === 'profil') {
      tabBody = `
        <section class="section">
          <div class="container">
            <div class="split-grid">
              <div>
                <span class="eyebrow">Profil Singkat</span>
                <h2 class="section-title">Lebih dari Penyedia Jasa—Sebuah Ekosistem Inovasi</h2>
                <p class="section-subtitle" style="margin-bottom:16px;">
                  <strong>PT Bintang Bali Bina Persada (B3P)</strong> adalah perusahaan berbasis pengetahuan, teknologi, kreativitas, dan pengembangan pengalaman yang dibangun untuk menghubungkan dunia pendidikan, penelitian, teknologi, industri, penerbitan, agrikultur, serta hospitality.
                </p>
                <p class="section-subtitle">
                  B3P dikembangkan bukan hanya sebagai perusahaan yang menawarkan jasa, tetapi sebagai sebuah <em>business and innovation ecosystem</em> yang menghasilkan berbagai produk, pengetahuan, teknologi, dan pengalaman yang dapat dimanfaatkan oleh masyarakat, institusi pendidikan, industri, pemerintah, serta mitra strategis.
                </p>
                <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:28px;">
                  <a href="#tentang/filosofi" class="btn btn--primary">Lihat Filosofi Kami ${ICONS.arrow}</a>
                  <a href="#tentang/manifesto" class="btn btn--outline">Baca B3P Manifesto</a>
                </div>
              </div>
              <div class="media-frame">
                <img src="assets/about-hq-bali.jpg" alt="Kompleks Kantor PT B3P Bali" />
              </div>
            </div>
          </div>
        </section>

        <section class="section section--sand">
          <div class="container">
            <div class="section-head section-head--center">
              <span class="eyebrow">Nilai-Nilai Perusahaan</span>
              <h2 class="section-title">Nilai yang Menjadi Landasan Kami</h2>
              <p class="section-subtitle">
                Kami menjunjung tinggi tiga nilai utama yang menjadi pedoman dalam setiap langkah, kolaborasi, dan karya kami.
              </p>
            </div>
            <div class="cards-3">
              ${DATA.values
                .map(
                  (v) => `
                <div class="info-card">
                  <div class="info-card-icon">${ICONS[v.icon]}</div>
                  <h3>${v.title}</h3>
                  <p>${v.desc}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </section>
      `;
    } else if (current === 'visi-misi') {
      tabBody = `
        <section class="section">
          <div class="container">
            <div class="vm-card">
              <div class="vm-media">
                <img src="assets/visi-beach.jpg" alt="Pesisir alam Bali" />
              </div>
              <div class="vm-content">
                <span class="eyebrow">Visi Perusahaan</span>
                <p class="vm-quote">“${DATA.visionMission.vision}”</p>
              </div>
            </div>

            <div class="vm-card vm-card--reverse">
              <div class="vm-content">
                <span class="eyebrow">Misi Perusahaan</span>
                <h2 class="section-title" style="font-size:28px; margin-bottom:18px;">Empat Langkah Utama Kami</h2>
                <div class="mission-list">
                  ${DATA.visionMission.missions
                    .map(
                      (m, i) => `
                    <div class="mission-item">
                      <span class="mission-num">0${i + 1}</span>
                      <span>${m}</span>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>
              <div class="vm-media">
                <img src="assets/misi-penjor.jpg" alt="Penjor budaya Bali" />
              </div>
            </div>
          </div>
        </section>

        <section class="section section--sand">
          <div class="container">
            <div class="section-head section-head--center">
              <span class="eyebrow">Tujuan Strategis</span>
              <h2 class="section-title">${DATA.visionMission.strategicGoal}</h2>
            </div>
            <div class="cards-4">
              ${DATA.visionMission.goals
                .map(
                  (g) => `
                <div class="info-card">
                  <div class="info-card-icon">${ICONS[g.icon]}</div>
                  <h4>${g.title}</h4>
                  <p>${g.desc}</p>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </section>
      `;
    } else if (current === 'filosofi') {
      tabBody = `
        <section class="section">
          <div class="container">
            <div class="quote-banner" style="margin-bottom:52px;">
              <blockquote>
                “B3P dibangun dengan pemikiran bahwa masa depan tidak hanya perlu diprediksi, tetapi perlu dirancang, dikembangkan, diajarkan, dan dibudidayakan.”
              </blockquote>
              <cite>Filosofi PT Bintang Bali Bina Persada</cite>
            </div>

            <div class="section-head section-head--center">
              <span class="eyebrow">Peran Antarunit</span>
              <h2 class="section-title">Fungsi Berbeda, Satu Ekosistem Terhubung</h2>
              <p class="section-subtitle">Setiap unit perusahaan mengemban peran spesifik yang saling melengkapi dari hulu ke hilir.</p>
            </div>

            <div class="cards-4">
              ${DATA.units
                .map(
                  (u) => `
                <a href="#unit/${u.id}" class="info-card" style="text-align:center; align-items:center;">
                  <div class="unit-emblem" style="position:static; box-shadow:var(--shadow-sm); border:1px solid var(--border); margin-bottom:8px;">
                    <img src="${u.logo}" alt="Logo ${u.name}" />
                  </div>
                  <h4>${u.name}</h4>
                  <p>${u.roleInPhilosophy}</p>
                </a>
              `
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="section section--navy">
          <div class="container">
            <div class="section-head section-head--center">
              <span class="eyebrow eyebrow--light">Ekosistem Inovasi B3P</span>
              <h2 class="section-title">Siklus yang Terbentuk</h2>
              <p class="section-subtitle">
                Alur ini memastikan bahwa setiap riset tidak berhenti pada publikasi, melainkan diwujudkan menjadi produk, dinikmati melalui pengalaman, dan membawa kebaikan terukur bagi masyarakat.
              </p>
            </div>
            ${renderEcosystemCycle()}
          </div>
        </section>
      `;
    } else if (current === 'manifesto') {
      tabBody = `
        <section class="section">
          <div class="container">
            <div class="split-grid" style="margin-bottom:64px;">
              <div>
                <span class="eyebrow">The Bintang Bali Manifesto</span>
                <h2 class="section-title">Masa Depan yang Dirancang &amp; Dialami Secara Nyata</h2>
                <p class="section-subtitle" style="margin-bottom:22px;">
                  Di <strong>PT Bintang Bali Bina Persada</strong>, kami meyakini bahwa masa depan bukanlah sesuatu yang hanya dinanti—melainkan sesuatu yang dirancang, diajarkan, dibudidayakan, dan dialami secara nyata.
                </p>
                <div class="info-card info-card--sand">
                  <h4 style="color:var(--navy-800); margin-bottom:6px;">Keyakinan Ekosistem Kami</h4>
                  <p>
                    Pengetahuan menginspirasi ide. Ide menciptakan inovasi. Inovasi melahirkan produk. Produk menciptakan pengalaman berharga. Dan pengalaman bermakna menghasilkan dampak nyata.
                  </p>
                </div>
              </div>
              <div class="media-frame">
                <img src="assets/hero-bali.jpg" alt="Harmonisasi budaya Bali dan alam" />
                <div class="media-caption">
                  <div>
                    <strong>Berakar pada Budaya, Digerakkan oleh Inovasi</strong>
                    <div>Harmonisasi filosofi luhur Tri Hita Karana Bali dengan sains &amp; teknologi modern.</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="section-head section-head--center">
              <span class="eyebrow">Pilar Terpadu</span>
              <h2 class="section-title">Setiap Unit Memiliki Peran</h2>
              <p class="section-subtitle">Setiap divisi beroperasi sebagai pilar yang terarah dan saling melengkapi dalam misi terpadu kami.</p>
            </div>

            <div class="cards-4" style="margin-bottom:56px;">
              ${DATA.units
                .map(
                  (u) => `
                <a href="#unit/${u.id}" class="info-card">
                  <div class="unit-emblem" style="position:static; box-shadow:none; border:1px solid var(--border); margin-bottom:6px;">
                    <img src="${u.logo}" alt="Logo ${u.name}" />
                  </div>
                  <h4>${u.name}</h4>
                  <p>${u.roleInManifesto}</p>
                </a>
              `
                )
                .join('')}
            </div>

            <div class="quote-banner">
              <blockquote>
                “Bersama-sama, seluruh elemen ini membentuk <em>The Architecture of Excellence</em>—sebuah ekosistem di mana pengetahuan, teknologi, kreativitas, bisnis, dan pengalaman saling menguatkan satu sama lain secara berkelanjutan.”
              </blockquote>
              <cite>PT Bintang Bali Bina Persada</cite>
            </div>
          </div>
        </section>
      `;
    }

    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="assets/banner-ricefield.jpg" alt="Terasering hijau Bali" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">Beranda</a>
            <span>&rsaquo;</span>
            <span class="current">${bannerCopy.crumb}</span>
          </div>
          <h1>${bannerCopy.title}</h1>
          <p>${bannerCopy.desc}</p>
        </div>
      </section>

      <div class="subnav-bar">
        <div class="container">
          <div class="subnav-tabs" role="tablist">
            <a href="#tentang/profil" class="subnav-tab ${current === 'profil' ? 'active' : ''}">Profil &amp; Nilai</a>
            <a href="#tentang/visi-misi" class="subnav-tab ${current === 'visi-misi' ? 'active' : ''}">Visi &amp; Misi</a>
            <a href="#tentang/filosofi" class="subnav-tab ${current === 'filosofi' ? 'active' : ''}">Filosofi &amp; Siklus</a>
            <a href="#tentang/manifesto" class="subnav-tab ${current === 'manifesto' ? 'active' : ''}">The B3P Manifesto</a>
          </div>
        </div>
      </div>

      ${tabBody}

      ${renderCtaBox(
        'Mulai Perjalanan & Kolaborasi Bersama Kami',
        'Mari bersama membangun masa depan Bali yang lebih baik melalui inovasi, kolaborasi, dan keberlanjutan.'
      )}
    `;
  }

  // =========================================================================
  // VIEW 3: UNIT USAHA OVERVIEW
  // =========================================================================
  function renderUnitsOverview() {
    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="assets/office-modern.jpg" alt="Kantor modern PT B3P" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">Beranda</a>
            <span>&rsaquo;</span>
            <span class="current">Unit Usaha</span>
          </div>
          <h1>Empat Pilar Unit Usaha B3P</h1>
          <p>
            B3P mengembangkan empat bidang utama—teknologi &amp; inovasi, pendidikan &amp; penerbitan, hospitality, serta agrikultur—yang saling terhubung dalam satu ekosistem perusahaan.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${renderUnitCards()}
        </div>
      </section>

      <section class="section section--sand">
        <div class="container">
          <div class="section-head section-head--center">
            <span class="eyebrow">Produk &amp; Brand Terkait</span>
            <h2 class="section-title">Eksplorasi Seluruh Solusi Kami</h2>
            <p class="section-subtitle">Pilih produk atau brand di bawah untuk melihat spesifikasi layanan dan alur kerja secara lengkap.</p>
          </div>
          ${renderProductsGrid('semua')}
        </div>
      </section>

      ${renderCtaBox(
        'Bingung Memilih Unit yang Paling Tepat?',
        'Sampaikan tujuan atau kebutuhan kolaborasi Anda—tim manajemen B3P akan menghubungkan Anda ke unit yang paling sesuai.'
      )}
    `;
  }

  // =========================================================================
  // VIEW 4: DEDICATED UNIT DETAIL PAGE (Lab / Press / Living / Agro)
  // =========================================================================
  function renderUnitDetail(unitId) {
    const unit = DATA.units.find((u) => u.id === unitId);
    if (!unit) {
      renderUnitsOverview();
      return;
    }

    const unitProducts = unit.productIds
      .map((pid) => DATA.products.find((p) => p.id === pid))
      .filter(Boolean);

    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="${unit.image}" alt="${unit.name}" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">Beranda</a>
            <span>&rsaquo;</span>
            <a href="#unit-usaha">Unit Usaha</a>
            <span>&rsaquo;</span>
            <span class="current">${unit.name}</span>
          </div>
          <span class="eyebrow eyebrow--light" style="margin-bottom:10px;">${unit.sector}</span>
          <h1>${unit.name}</h1>
          <p>${unit.tagline}</p>
        </div>
      </section>

      <!-- Unit Switcher Bar -->
      <div class="subnav-bar">
        <div class="container">
          <div class="subnav-tabs">
            ${DATA.units
              .map(
                (u) => `
              <a href="#unit/${u.id}" class="subnav-tab ${u.id === unit.id ? 'active' : ''}">${u.name}</a>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <!-- About This Unit -->
      <section class="section">
        <div class="container">
          <div class="split-grid">
            <div>
              <div style="display:flex; align-items:center; gap:14px; margin-bottom:20px;">
                <div class="unit-emblem" style="position:static; box-shadow:var(--shadow-sm); border:1px solid var(--border);">
                  <img src="${unit.logo}" alt="Logo ${unit.name}" />
                </div>
                <div>
                  <span class="eyebrow" style="margin-bottom:2px;">Tentang Unit Usaha</span>
                  <h2 style="font-size:26px;">${unit.name}</h2>
                </div>
              </div>
              <p class="section-subtitle" style="margin-bottom:24px;">${unit.fullDesc}</p>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button type="button" class="btn btn--primary" data-inquire-unit="${unit.contactValue}">
                  Hubungi Tim ${unit.shortName} ${ICONS.arrow}
                </button>
                <a href="#produk" class="btn btn--outline">Lihat Semua Produk</a>
              </div>
            </div>
            <div class="media-frame">
              <img src="${unit.altImage}" alt="Aktivitas ${unit.name}" />
            </div>
          </div>
        </div>
      </section>

      <!-- Focus Programs & Services -->
      <section class="section section--sand">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">Fokus Program &amp; Layanan</span>
            <h2 class="section-title">Apa yang Kami Kerjakan di ${unit.name}</h2>
          </div>
          <div class="cards-4">
            ${unit.services
              .map(
                (s, i) => `
              <div class="info-card">
                <span class="process-num">0${i + 1}</span>
                <h4>${s.title}</h4>
                <p>${s.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Products / Brands under this unit -->
      <section class="section">
        <div class="container">
          <div class="section-head section-head--split">
            <div>
              <span class="eyebrow">Produk &amp; Brand Unggulan</span>
              <h2 class="section-title">Solusi yang Dikembangkan ${unit.name}</h2>
              <p class="section-subtitle">Klik kartu di bawah untuk melihat rincian fitur, alur kerja, dan manfaat tiap solusi.</p>
            </div>
          </div>
          <div class="${unitProducts.length === 2 ? 'units-grid' : 'cards-3'}">
            ${unitProducts
              .map(
                (p) => `
              <article class="product-card" data-open-product="${p.id}" tabindex="0" role="button">
                <div class="product-card-media" style="height:210px;">
                  <img src="${p.image}" alt="${p.name}" loading="lazy" />
                  <span class="product-unit-badge">${p.category}</span>
                </div>
                <div class="product-card-body">
                  <span class="product-category">${p.subtitle}</span>
                  <h3>${p.name}</h3>
                  <p>${p.shortDesc}</p>
                  <span class="link-arrow">Buka Detail Lengkap ${ICONS.arrow}</span>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Unit-Specific Process Steps -->
      <section class="section section--sand">
        <div class="container">
          <div class="section-head section-head--center">
            <span class="eyebrow">Metodologi &amp; Standar</span>
            <h2 class="section-title">${unit.processTitle}</h2>
          </div>
          <div class="cards-5">
            ${unit.processSteps
              .map(
                (st, i) => `
              <div class="process-step">
                <span class="process-num">0${i + 1}</span>
                <h4>${st.title}</h4>
                <p>${st.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      ${renderCtaBox(unit.ctaTitle, unit.ctaDesc, unit.contactValue)}
    `;
  }

  // =========================================================================
  // VIEW 5: PRODUK & SOLUSI CATALOG
  // =========================================================================
  function renderProductsPage() {
    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="assets/unit-lab.jpg" alt="Produk dan inovasi B3P" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">Beranda</a>
            <span>&rsaquo;</span>
            <span class="current">Produk &amp; Solusi</span>
          </div>
          <h1>Katalog Produk, Inovasi &amp; Brand</h1>
          <p>
            Temukan solusi teknologi pertanian, simulasi pembelajaran, penerbitan jurnal, villa tropis, hingga produk hortikultura dari seluruh unit usaha PT B3P.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="filter-bar" role="tablist">
            <button type="button" class="filter-btn ${state.productFilter === 'semua' ? 'active' : ''}" data-filter="semua">Semua (8)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'teknologi' ? 'active' : ''}" data-filter="teknologi">Teknologi &amp; IoT (3)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'edukasi' ? 'active' : ''}" data-filter="edukasi">Edukasi &amp; Jurnal (2)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'hospitality' ? 'active' : ''}" data-filter="hospitality">Hospitality (2)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'agrikultur' ? 'active' : ''}" data-filter="agrikultur">Agrikultur (1)</button>
          </div>
          <div id="productsGridWrap">
            ${renderProductsGrid(state.productFilter)}
          </div>
        </div>
      </section>

      ${renderCtaBox(
        'Ingin Demo Produk atau Penawaran Kerja Sama?',
        'Tim kami siap menjadwalkan presentasi, uji coba teknologi, atau kunjungan langsung ke lokasi di Bali.'
      )}
    `;
  }

  // =========================================================================
  // VIEW 6: HUBUNGI KAMI (CONTACT PORTAL)
  // =========================================================================
  function renderContact() {
    const options = [
      'Umum / Manajemen B3P',
      'Bintang Bali Lab (Riset & Teknologi)',
      'Bintang Bali Press (Penerbitan & Edukasi)',
      'Bintang Bali Living Collection (Hospitality)',
      'Bintang Bali Agro (Pertanian & Agrowisata)',
    ];

    const selectedOpt = options.includes(state.prefillUnit) ? state.prefillUnit : options[0];

    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="assets/banner-ricefield.jpg" alt="Hubungi PT B3P Bali" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">Beranda</a>
            <span>&rsaquo;</span>
            <span class="current">Hubungi Kami</span>
          </div>
          <h1>Mari Terhubung &amp; Berkolaborasi</h1>
          <p>
            Kami siap berdiskusi mengenai kerja sama riset, penerbitan ilmiah, agrikultur modern, reservasi hospitality, maupun kemitraan strategis.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="contact-grid">
            <div>
              <span class="eyebrow">Informasi Kantor</span>
              <h2 class="section-title" style="font-size:30px;">Kantor Pusat &amp; Layanan Mitra</h2>
              <p class="section-subtitle">
                Pintu kantor dan laboratorium kami terbuka bagi akademisi, peneliti, mitra industri, instansi pemerintah, serta masyarakat yang memiliki visi kemajuan bersama.
              </p>

              <div class="contact-info-stack">
                <div class="contact-info-card">
                  <div class="contact-info-icon">${ICONS.mapPin}</div>
                  <div>
                    <strong>Alamat Kantor Pusat</strong>
                    <p>${DATA.company.address}</p>
                  </div>
                </div>
                <div class="contact-info-card">
                  <div class="contact-info-icon">${ICONS.mail}</div>
                  <div>
                    <strong>Surel Resmi (Email)</strong>
                    <p>${DATA.company.email}<br />${DATA.company.partnershipEmail}</p>
                  </div>
                </div>
                <div class="contact-info-card">
                  <div class="contact-info-icon">${ICONS.phone}</div>
                  <div>
                    <strong>Telepon &amp; WhatsApp</strong>
                    <p>${DATA.company.phone} (Office)<br />${DATA.company.whatsapp} (WhatsApp Care)</p>
                  </div>
                </div>
                <div class="contact-info-card">
                  <div class="contact-info-icon">${ICONS.clock}</div>
                  <div>
                    <strong>Jam Operasional</strong>
                    <p>Senin – Jumat: 08.30 – 17.00 WITA<br />Sabtu: 09.00 – 13.00 WITA (Layanan Janji Temu)</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="contact-form-card" id="contactFormWrap">
              <h2 style="font-size:24px; margin-bottom:6px;">Kirimkan Pesan atau Pertanyaan</h2>
              <p style="font-size:14.5px; color:var(--ink-600);">
                Lengkapi formulir di bawah ini agar pesan Anda langsung diarahkan ke tim unit usaha terkait.
              </p>

              <form class="form-grid" id="contactForm">
                <div class="field">
                  <label for="fName">Nama Lengkap <span>*</span></label>
                  <input id="fName" name="name" type="text" required placeholder="Contoh: I Made Ari" />
                </div>

                <div class="form-row-2">
                  <div class="field">
                    <label for="fEmail">Alamat Email <span>*</span></label>
                    <input id="fEmail" name="email" type="email" required placeholder="nama@institusi.com" />
                  </div>
                  <div class="field">
                    <label for="fPhone">Nomor Telepon / WhatsApp</label>
                    <input id="fPhone" name="phone" type="tel" placeholder="+62 812 3456 7890" />
                  </div>
                </div>

                <div class="field">
                  <label for="fUnit">Unit Usaha yang Dituju <span>*</span></label>
                  <select id="fUnit" name="unit" required>
                    ${options
                      .map(
                        (opt) => `<option value="${opt}" ${opt === selectedOpt ? 'selected' : ''}>${opt}</option>`
                      )
                      .join('')}
                  </select>
                </div>

                <div class="field">
                  <label for="fMessage">Pesan atau Topik Kerja Sama <span>*</span></label>
                  <textarea id="fMessage" name="message" required placeholder="Tuliskan secara singkat kebutuhan riset, usulan publikasi jurnal, rencana reservasi, atau bentuk kerja sama yang Anda harapkan...">${state.prefillTopic}</textarea>
                </div>

                <button type="submit" class="btn btn--primary btn--lg" style="width:100%;">
                  Kirim Pesan Sekarang ${ICONS.arrow}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;

    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const name = fd.get('name');
      const unit = fd.get('unit');
      document.getElementById('contactFormWrap').innerHTML = `
        <div class="form-success">
          <div style="width:52px;height:52px;border-radius:50%;background:#194d2b;color:#fff;display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;">
            ${ICONS.check}
          </div>
          <h3>Terima Kasih, ${escapeHtml(String(name))}!</h3>
          <p style="font-size:15px; margin-bottom:20px;">
            Pesan Anda telah diterima dan diarahkan kepada tim <strong>${escapeHtml(String(unit))}</strong>. Kami akan menghubungi Anda kembali dalam 1 hari kerja (WITA).
          </p>
          <button type="button" class="btn btn--primary" id="resetContactBtn">Kirim Pesan Lainnya</button>
        </div>
      `;
      state.prefillUnit = '';
      state.prefillTopic = '';
      document.getElementById('resetContactBtn').addEventListener('click', () => renderContact());
    });
  }

  // =========================================================================
  // PRODUCT DETAIL MODAL
  // =========================================================================
  function openProductModal(productId) {
    const p = DATA.products.find((item) => item.id === productId);
    if (!p) return;
    const unit = DATA.units.find((u) => u.id === p.unitId);

    productModalBox.innerHTML = `
      <div class="modal-header">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="search-type-badge">${p.unitName}</span>
          <span style="font-size:13px; color:var(--ink-500);">${p.category}</span>
        </div>
        <button type="button" class="modal-close" id="closeProductModalBtn" aria-label="Tutup detail produk">
          ${ICONS.close}
        </button>
      </div>

      <div class="product-modal-hero">
        <img src="${p.image}" alt="${p.name}" />
        <div class="product-modal-hero-text">
          <span style="font-size:12px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--gold-400);">${p.subtitle}</span>
          <h2>${p.name}</h2>
          <p>${p.shortDesc}</p>
        </div>
      </div>

      <div class="product-modal-body">
        <div>
          <div class="modal-section-title">Tentang ${p.name}</div>
          <p style="font-size:15px; color:var(--ink-700); line-height:1.7;">${p.about}</p>
        </div>

        <div>
          <div class="modal-section-title">Fitur &amp; Keunggulan Utama</div>
          <div class="modal-features">
            ${p.features
              .map(
                (f) => `
              <div class="modal-feature">
                <strong>${f.title}</strong>
                <span>${f.desc}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div>
          <div class="modal-section-title">Alur Kerja &amp; Pengalaman</div>
          <div class="modal-steps">
            ${p.workflow
              .map(
                (step, i) => `
              <span class="modal-step-pill"><b>0${i + 1}</b> ${step}</span>
            `
              )
              .join('')}
          </div>
        </div>

        <div>
          <div class="modal-section-title">Cocok Untuk</div>
          <p style="font-size:14.5px; color:var(--ink-700);">${p.audience}</p>
        </div>
      </div>

      <div class="product-modal-footer">
        <a href="#unit/${p.unitId}" class="link-arrow" id="modalGoUnit">Kunjungi ${p.unitName} ${ICONS.arrow}</a>
        <button
          type="button"
          class="btn btn--primary"
          id="modalInquireBtn"
        >
          Diskusikan ${p.name} ${ICONS.arrow}
        </button>
      </div>
    `;

    productModal.classList.add('open');
    document.body.style.overflow = 'hidden';

    document.getElementById('closeProductModalBtn').addEventListener('click', closeAllModals);
    document.getElementById('modalGoUnit').addEventListener('click', closeAllModals);
    document.getElementById('modalInquireBtn').addEventListener('click', () => {
      goToContact(unit ? unit.contactValue : '', `Halo tim B3P, saya tertarik untuk mengetahui lebih lanjut / berkolaborasi terkait ${p.name}.`);
    });
  }

  // =========================================================================
  // GLOBAL QUICK SEARCH MODAL
  // =========================================================================
  function getSearchIndex() {
    const items = [
      { title: 'Tentang Kami — Profil & Nilai Perusahaan', sub: 'Sekilas PT Bintang Bali Bina Persada', type: 'Perusahaan', action: () => navigate('tentang/profil') },
      { title: 'Visi, Misi & Tujuan Strategis', sub: 'Arah jangka panjang B3P untuk Bali & Indonesia', type: 'Perusahaan', action: () => navigate('tentang/visi-misi') },
      { title: 'Filosofi & Siklus Inovasi B3P', sub: 'Knowledge • Innovation • Product • Experience • Impact', type: 'Perusahaan', action: () => navigate('tentang/filosofi') },
      { title: 'The B3P Manifesto', sub: 'Tri Hita Karana & The Architecture of Excellence', type: 'Perusahaan', action: () => navigate('tentang/manifesto') },
      { title: 'Hubungi Kami & Alamat Kantor Pusat', sub: 'Jl. Sunset Road No. 88, Badung & Denpasar, Bali', type: 'Kontak', action: () => navigate('kontak') },
    ];

    DATA.units.forEach((u) => {
      items.push({
        title: u.name,
        sub: `${u.sector} — ${u.shortDesc}`,
        type: 'Unit Usaha',
        action: () => navigate(`unit/${u.id}`),
      });
    });

    DATA.products.forEach((p) => {
      items.push({
        title: `${p.name} (${p.unitName})`,
        sub: `${p.subtitle} — ${p.shortDesc}`,
        type: p.category,
        action: () => openProductModal(p.id),
      });
    });

    return items;
  }

  function renderSearchResults(query = '') {
    const q = query.trim().toLowerCase();
    const index = getSearchIndex();
    const matches = q
      ? index.filter((item) => (item.title + ' ' + item.sub + ' ' + item.type).toLowerCase().includes(q))
      : index.slice(0, 8);

    if (!matches.length) {
      searchResults.innerHTML = `<div style="padding:28px; text-align:center; color:var(--ink-500); font-size:14px;">Tidak ditemukan hasil untuk "<strong>${escapeHtml(query)}</strong>". Coba kata kunci: TOYA, jurnal, villa, agro, atau visi.</div>`;
      return;
    }

    searchResults.innerHTML = matches
      .map(
        (m, idx) => `
      <button type="button" class="search-result-item" data-search-idx="${idx}">
        <div>
          <strong>${m.title}</strong>
          <span>${m.sub.slice(0, 92)}${m.sub.length > 92 ? '...' : ''}</span>
        </div>
        <span class="search-type-badge">${m.type}</span>
      </button>
    `
      )
      .join('');

    searchResults.querySelectorAll('.search-result-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = matches[Number(btn.dataset.searchIdx)];
        closeAllModals();
        if (item) item.action();
      });
    });
  }

  function openSearchModal() {
    searchModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    searchInput.value = '';
    renderSearchResults('');
    setTimeout(() => searchInput.focus(), 50);
  }

  function closeAllModals() {
    searchModal.classList.remove('open');
    productModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  // =========================================================================
  // ROUTER & DELEGATED INTERACTIONS
  // =========================================================================
  function updateActiveNav(routeKey) {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('active', el.dataset.nav === routeKey);
    });
  }

  function handleRoute() {
    const raw = (window.location.hash || '#beranda').replace(/^#/, '');
    const [section, sub] = raw.split('/');

    // Close mobile drawer on route change
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');

    if (!section || section === 'beranda') {
      updateActiveNav('beranda');
      renderHome();
    } else if (section === 'tentang') {
      updateActiveNav('tentang');
      renderAbout(sub || 'profil');
    } else if (section === 'unit-usaha') {
      updateActiveNav('unit');
      renderUnitsOverview();
    } else if (section === 'unit' && sub) {
      updateActiveNav('unit');
      renderUnitDetail(sub);
    } else if (section === 'produk') {
      updateActiveNav('produk');
      renderProductsPage();
    } else if (section === 'kontak') {
      updateActiveNav('kontak');
      renderContact();
    } else {
      updateActiveNav('beranda');
      renderHome();
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Delegated click handlers inside appRoot
  appRoot.addEventListener('click', (e) => {
    const prodTrigger = e.target.closest('[data-open-product]');
    if (prodTrigger) {
      e.preventDefault();
      openProductModal(prodTrigger.dataset.openProduct);
      return;
    }

    const inquireBtn = e.target.closest('[data-inquire-unit]');
    if (inquireBtn) {
      e.preventDefault();
      goToContact(inquireBtn.dataset.inquireUnit, '');
      return;
    }

    const cycleBtn = e.target.closest('[data-cycle-idx]');
    if (cycleBtn) {
      state.activeCycleIndex = Number(cycleBtn.dataset.cycleIdx);
      const wrap = document.getElementById('ecosystemCycle');
      if (wrap) {
        wrap.outerHTML = renderEcosystemCycle();
      }
      return;
    }

    const filterBtn = e.target.closest('[data-filter]');
    if (filterBtn) {
      state.productFilter = filterBtn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === state.productFilter);
      });
      const gridWrap = document.getElementById('productsGridWrap');
      if (gridWrap) {
        gridWrap.innerHTML = renderProductsGrid(state.productFilter);
      }
    }
  });

  // Keyboard support for clickable product cards
  appRoot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const prodTrigger = e.target.closest('.product-card[data-open-product]');
      if (prodTrigger) {
        e.preventDefault();
        openProductModal(prodTrigger.dataset.openProduct);
      }
    }
  });

  // Global Events
  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  });

  document.getElementById('openSearchBtn').addEventListener('click', openSearchModal);
  document.getElementById('closeSearchBtn').addEventListener('click', closeAllModals);
  searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));

  [searchModal, productModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      closeAllModals();
    }
  });

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Boot
  initMegaMenu();
  handleRoute();
})();
