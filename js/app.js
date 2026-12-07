// Logika utama website PT B3P: perpindahan halaman (routing), multibahasa, filter produk, modal detail, pencarian, dan form kontak.

(function () {
  const I18N = window.B3P_I18N;
  const LANGS = window.B3P_LANGS;

  function DATA() {
    return I18N.getData();
  }

  function t(key) {
    return I18N.t(key);
  }

  // State
  const state = {
    activeCycleIndex: 0,
    productFilter: 'semua',
    prefillUnit: '',
    prefillTopic: '',
  };

  // Kumpulan ikon SVG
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

  // Elemen DOM utama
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
  const langSwitcher = document.getElementById('langSwitcher');
  const langTriggerBtn = document.getElementById('langTriggerBtn');
  const langDropdown = document.getElementById('langDropdown');
  const currentLangCode = document.getElementById('currentLangCode');
  const mobileLangBox = document.getElementById('mobileLangBox');

  // Fungsi bantu pindah halaman
  function navigate(hash) {
    window.location.hash = hash.startsWith('#') ? hash : '#' + hash;
  }

  function goToContact(unitValue, topic) {
    state.prefillUnit = unitValue || '';
    state.prefillTopic = topic || '';
    closeAllModals();
    navigate('kontak');
  }

  // Terapkan kamus ke elemen statis (header, footer, drawer, placeholder pencarian)
  function applyStaticTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const val = t(key);
      if (val) el.textContent = val;
    });
    if (searchInput) {
      searchInput.placeholder = t('searchInputPlaceholder');
    }
    initMegaMenu();
    renderLanguageMenus();
  }

  // Render dropdown bahasa di header & menu mobile
  function renderLanguageMenus() {
    const activeCode = I18N.getLang();
    const meta = I18N.getMeta();
    currentLangCode.textContent = meta.short;

    const primaryLangs = LANGS.filter((l) => l.native);
    const intlLangs = LANGS.filter((l) => !l.native);

    const buildButtons = (list) =>
      list
        .map(
          (l) => `
        <button type="button" class="lang-option ${l.code === activeCode ? 'active' : ''}" data-select-lang="${l.code}">
          <span class="lang-flag">${l.flag}</span>
          <span class="lang-option-text">
            <strong>${l.name}</strong>
            <small>${l.region}</small>
          </span>
        </button>
      `
        )
        .join('');

    const html = `
      <div class="lang-group-label">${t('langMenuPrimary')}</div>
      <div class="lang-primary-grid">${buildButtons(primaryLangs)}</div>
      <div class="lang-group-label">${t('langMenuIntl')}</div>
      <div class="lang-intl-grid">${buildButtons(intlLangs)}</div>
      <div class="lang-note">${t('langNote')}</div>
    `;

    langDropdown.innerHTML = html;
    mobileLangBox.innerHTML = html;
  }

  function handleLanguagePick(code) {
    langSwitcher.classList.remove('open');
    langTriggerBtn.setAttribute('aria-expanded', 'false');
    I18N.setLanguage(code, () => {
      applyStaticTranslations();
      handleRoute(false);
    });
  }

  // Isi mega-menu Unit Usaha di header
  function initMegaMenu() {
    const d = DATA();
    megaUnitsMenu.innerHTML = `
      <div class="mega-grid">
        ${d.units
          .map(
            (u) => `
          <a href="#unit/${u.id}" class="mega-card">
            <div class="mega-card-logo">
              <img src="${u.logo}" alt="Logo ${u.name}" />
            </div>
            <div class="mega-card-body">
              <strong class="notranslate">${u.name}</strong>
              <p>${u.sector}</p>
            </div>
          </a>
        `
          )
          .join('')}
      </div>
      <div class="mega-footer">
        <span>${t('megaFooterText')}</span>
        <a href="#unit-usaha" class="link-arrow">${t('megaFooterLink')} ${ICONS.arrow}</a>
      </div>
    `;
  }

  // Komponen kartu 4 unit usaha
  function renderUnitCards() {
    const d = DATA();
    return `
      <div class="units-grid">
        ${d.units
          .map((u) => {
            const unitProducts = u.productIds
              .map((pid) => d.products.find((p) => p.id === pid))
              .filter(Boolean);
            return `
            <article class="unit-card" data-unit="${u.id}">
              <div class="unit-card-media">
                <img class="cover-img" src="${u.image}" alt="${u.name}" loading="lazy" />
                <span class="unit-sector-pill">${u.sector}</span>
                <div class="unit-emblem">
                  <img src="${u.logo}" alt="Logo ${u.name}" />
                </div>
              </div>
              <div class="unit-card-body">
                <h3 class="notranslate">${u.name}</h3>
                <p>${u.shortDesc}</p>
                <div class="unit-chips" aria-label="Produk dan brand unggulan">
                  ${unitProducts
                    .map(
                      (p) => `
                    <button type="button" class="chip notranslate" data-open-product="${p.id}">
                      ${p.name}
                    </button>
                  `
                    )
                    .join('')}
                </div>
                <div class="unit-card-foot">
                  <a href="#unit/${u.id}" class="link-arrow">${t('learnUnit')} <span class="notranslate">${u.shortName}</span> ${ICONS.arrow}</a>
                  <button type="button" class="btn btn--outline btn--sm" data-inquire-unit="${u.contactValue}">
                    ${t('consultBtn')}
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

  // Komponen siklus ekosistem inovasi (interaktif)
  function renderEcosystemCycle() {
    const d = DATA();
    const active = d.ecosystemCycle[state.activeCycleIndex];
    return `
      <div class="cycle-wrapper" id="ecosystemCycle">
        <div class="cycle-steps" role="tablist" aria-label="Siklus Ekosistem Inovasi B3P">
          ${d.ecosystemCycle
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
                <span>${t('stageLabel')} ${c.step}</span>
                ${idx < 4 ? '<span>&rarr;</span>' : ''}
              </div>
              <div class="cycle-step-icon">${ICONS[c.icon]}</div>
              <h4 class="notranslate">${c.en}</h4>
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

  // Komponen grid produk sesuai filter
  function renderProductsGrid(filterKey) {
    const d = DATA();
    const items =
      filterKey === 'semua'
        ? d.products
        : d.products.filter((p) => p.filterKey === filterKey);

    return `
      <div class="products-grid">
        ${items
          .map(
            (p) => `
          <article class="product-card" data-open-product="${p.id}" tabindex="0" role="button" aria-label="${t('viewDetail')} ${p.name}">
            <div class="product-card-media">
              <img src="${p.image}" alt="${p.name}" loading="lazy" />
              <span class="product-unit-badge notranslate">${p.unitName}</span>
            </div>
            <div class="product-card-body">
              <span class="product-category">${p.category}</span>
              <h3 class="notranslate">${p.name}</h3>
              <p>${p.shortDesc}</p>
              <span class="link-arrow">${t('viewDetail')} ${ICONS.arrow}</span>
            </div>
          </article>
        `
          )
          .join('')}
      </div>
    `;
  }

  // Komponen banner CTA
  function renderCtaBox(title, desc, unitValue = '') {
    const d = DATA();
    return `
      <section class="section section--compact">
        <div class="container">
          <div class="cta-box">
            <img class="cta-box-bg" src="assets/cta-bali.jpg" alt="Bali landscape" loading="lazy" />
            <div class="cta-box-scrim"></div>
            <div class="cta-box-content">
              <h2>${title}</h2>
              <p>${desc}</p>
            </div>
            <div class="cta-box-actions">
              <button type="button" class="btn btn--gold btn--lg" data-inquire-unit="${unitValue}">
                ${t('navContact')} ${ICONS.arrow}
              </button>
              <a href="mailto:${d.company.email}" class="btn btn--outline-light btn--lg">
                ${t('ctaOfficialEmail')}
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // Halaman 1: Beranda (Customer-Centered Modern Corporate Layout)
  function renderHome() {
    const d = DATA();
    appRoot.innerHTML = `
      <!-- Hero Modern Corporate Split -->
      <section class="hero-corporate">
        <div class="container">
          <div class="hero-split">
            <div>
              <div class="hero-eyebrow-pill">
                <span class="hero-eyebrow-dot"></span>
                <span class="notranslate">${t('heroBadge')}</span>
              </div>
              <h1 class="hero-title">${d.company.heroTitle}</h1>
              <p class="hero-desc">${d.company.heroSubtitle}</p>
              <div class="hero-actions">
                <a href="#produk" class="btn btn--primary btn--lg">
                  ${t('productsBtnAll')} ${ICONS.arrow}
                </a>
                <a href="#tentang/profil" class="btn btn--outline btn--lg">
                  ${t('navAbout')}
                </a>
              </div>
              <div class="hero-metrics-inline">
                ${d.metrics
                  .map(
                    (m) => `
                  <div class="hero-metric-item">
                    <div class="metric-value">${m.value}<span>${m.suffix}</span></div>
                    <div class="metric-label">${m.label}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="hero-visual-card">
              <img src="assets/about-hq-bali.jpg" alt="Kantor Pusat PT Bintang Bali Bina Persada di Bali" />
              <div class="hero-visual-caption">
                <div>
                  <strong class="notranslate">PT Bintang Bali Bina Persada</strong>
                  <span class="notranslate">${d.company.cycleText}</span>
                </div>
                <a href="#unit-usaha" class="btn btn--gold btn--sm" style="min-height:38px; padding:6px 14px; font-size:12.5px;">
                  ${t('navUnits')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Panduan kebutuhan pengunjung + Pencarian Cepat -->
      <section class="section">
        <div class="container">
          <div class="section-head section-head--center">
            <span class="eyebrow">${t('needsEyebrow')}</span>
            <h2 class="section-title">${t('needsTitle')}</h2>
            <p class="section-subtitle">${t('needsSub')}</p>
          </div>

          <form class="gateway-search-bar" id="inlineGatewaySearch">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" id="gatewaySearchInput" placeholder="${t('searchInputPlaceholder')}" autocomplete="off" />
            <button type="submit" class="btn btn--primary btn--sm">${t('searchPlaceholderBtn').replace('...', '')}</button>
          </form>

          <div class="needs-grid">
            ${d.customerNeeds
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

      <!-- Produk & Solusi Unggulan (Customer-First sebelum struktur perusahaan) -->
      <section class="section section--sand">
        <div class="container">
          <div class="section-head section-head--split">
            <div>
              <span class="eyebrow">${t('productsEyebrow')}</span>
              <h2 class="section-title">${t('productsHomeTitle')}</h2>
              <p class="section-subtitle">${t('productsHomeSub')}</p>
            </div>
            <a href="#produk" class="btn btn--outline">
              ${t('productsBtnAll')} ${ICONS.arrow}
            </a>
          </div>

          <div class="filter-bar" role="tablist">
            <button type="button" class="filter-btn ${state.productFilter === 'semua' ? 'active' : ''}" data-filter="semua">${t('filterAll')} (8)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'teknologi' ? 'active' : ''}" data-filter="teknologi">${t('filterTech')}</button>
            <button type="button" class="filter-btn ${state.productFilter === 'edukasi' ? 'active' : ''}" data-filter="edukasi">${t('filterEdu')}</button>
            <button type="button" class="filter-btn ${state.productFilter === 'hospitality' ? 'active' : ''}" data-filter="hospitality">${t('filterHosp')}</button>
            <button type="button" class="filter-btn ${state.productFilter === 'agrikultur' ? 'active' : ''}" data-filter="agrikultur">${t('filterAgro')}</button>
          </div>

          <div id="productsGridWrap">
            ${renderProductsGrid(state.productFilter)}
          </div>
        </div>
      </section>

      <!-- 4 Pilar Unit Usaha -->
      <section class="section">
        <div class="container">
          <div class="section-head section-head--split">
            <div>
              <span class="eyebrow">${t('unitsEyebrow')}</span>
              <h2 class="section-title">${t('unitsHomeTitle')}</h2>
              <p class="section-subtitle">${t('unitsHomeSub')}</p>
            </div>
            <a href="#unit-usaha" class="btn btn--outline">
              ${t('unitsBtnCompare')} ${ICONS.arrow}
            </a>
          </div>
          ${renderUnitCards()}
        </div>
      </section>

      <!-- Pendekatan & Siklus Inovasi B3P -->
      <section class="section section--navy">
        <div class="container">
          <div class="section-head section-head--split">
            <div>
              <span class="eyebrow eyebrow--light">${t('cycleEyebrow')}</span>
              <h2 class="section-title">${t('cycleHomeTitle')}</h2>
              <p class="section-subtitle">${t('cycleHomeSub')}</p>
            </div>
            <a href="#tentang/filosofi" class="btn btn--outline-light">
              ${t('cycleBtn')} ${ICONS.arrow}
            </a>
          </div>
          ${renderEcosystemCycle()}
        </div>
      </section>

      <!-- Kredibilitas & Sekilas Perusahaan -->
      <section class="section section--sand">
        <div class="container">
          <div class="split-grid">
            <div>
              <span class="eyebrow">${t('aboutEyebrow')}</span>
              <h2 class="section-title">${t('aboutHomeTitle')}</h2>
              <p class="section-subtitle">${t('aboutHomeDesc')}</p>
              <div class="value-list">
                ${d.values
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
                  ${t('aboutBtnFull')} ${ICONS.arrow}
                </a>
                <a href="#tentang/visi-misi" class="btn btn--outline">
                  ${t('aboutBtnVisi')}
                </a>
              </div>
            </div>
            <div class="media-frame">
              <img src="assets/about-building.jpg" alt="Gedung PT Bintang Bali Bina Persada" loading="lazy" />
              <div class="media-caption">
                <div>
                  <strong>${t('hqCaptionTitle')}</strong>
                  <div class="notranslate">${t('hqCaptionSub')}</div>
                </div>
                <a href="#tentang/manifesto" style="color:#d8b77a; font-weight:700; font-size:13px;">Manifesto &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      ${renderCtaBox(t('ctaHomeTitle'), t('ctaHomeDesc'))}
    `;

    const inlineForm = document.getElementById('inlineGatewaySearch');
    const inlineInput = document.getElementById('gatewaySearchInput');
    if (inlineForm && inlineInput) {
      inlineForm.addEventListener('submit', (e) => {
        e.preventDefault();
        openSearchModal();
        searchInput.value = inlineInput.value;
        renderSearchResults(inlineInput.value);
      });
    }
  }

  // Halaman 2: Tentang Kami (Profil, Visi Misi, Filosofi, Manifesto)
  function renderAbout(subtab = 'profil') {
    const d = DATA();
    const validTabs = ['profil', 'visi-misi', 'filosofi', 'manifesto'];
    const current = validTabs.includes(subtab) ? subtab : 'profil';

    const bannerCopy = {
      profil: { crumb: t('navAbout'), title: t('aboutHomeTitle'), desc: t('ddProfilDesc') },
      'visi-misi': { crumb: t('tabVisi'), title: t('ddVisiTitle'), desc: t('ddVisiDesc') },
      filosofi: { crumb: t('tabFilosofi'), title: t('ddFilosofiTitle'), desc: t('ddFilosofiDesc') },
      manifesto: { crumb: t('tabManifesto'), title: t('ddManifestoTitle'), desc: t('ddManifestoDesc') },
    }[current];

    let tabBody = '';

    if (current === 'profil') {
      tabBody = `
        <section class="section">
          <div class="container">
            <div class="split-grid">
              <div>
                <span class="eyebrow">${t('aboutProfilEyebrow')}</span>
                <h2 class="section-title">${t('aboutProfilTitle')}</h2>
                <p class="section-subtitle" style="margin-bottom:16px;">${t('aboutProfilP1')}</p>
                <p class="section-subtitle">${t('aboutProfilP2')}</p>
                <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:28px;">
                  <a href="#tentang/filosofi" class="btn btn--primary">${t('aboutSeePhilosophy')} ${ICONS.arrow}</a>
                  <a href="#tentang/manifesto" class="btn btn--outline">${t('aboutReadManifesto')}</a>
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
              <span class="eyebrow">${t('valuesEyebrow')}</span>
              <h2 class="section-title">${t('valuesTitle')}</h2>
              <p class="section-subtitle">${t('valuesSub')}</p>
            </div>
            <div class="cards-3">
              ${d.values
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
                <span class="eyebrow">${t('visionEyebrow')}</span>
                <p class="vm-quote">“${d.visionMission.vision}”</p>
              </div>
            </div>

            <div class="vm-card vm-card--reverse">
              <div class="vm-content">
                <span class="eyebrow">${t('missionEyebrow')}</span>
                <h2 class="section-title" style="font-size:28px; margin-bottom:18px;">${t('missionTitle')}</h2>
                <div class="mission-list">
                  ${d.visionMission.missions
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
              <span class="eyebrow">${t('strategicEyebrow')}</span>
              <h2 class="section-title">${d.visionMission.strategicGoal}</h2>
            </div>
            <div class="cards-4">
              ${d.visionMission.goals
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
              <blockquote>${t('philosophyQuote')}</blockquote>
              <cite>${t('philosophyCite')}</cite>
            </div>

            <div class="section-head section-head--center">
              <span class="eyebrow">${t('rolesEyebrow')}</span>
              <h2 class="section-title">${t('rolesTitle')}</h2>
              <p class="section-subtitle">${t('rolesSub')}</p>
            </div>

            <div class="cards-4">
              ${d.units
                .map(
                  (u) => `
                <a href="#unit/${u.id}" class="info-card" style="text-align:center; align-items:center;">
                  <div class="unit-emblem" style="position:static; box-shadow:var(--shadow-sm); border:1px solid var(--border); margin-bottom:8px;">
                    <img src="${u.logo}" alt="Logo ${u.name}" />
                  </div>
                  <h4 class="notranslate">${u.name}</h4>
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
              <span class="eyebrow eyebrow--light">${t('cycleEyebrow')}</span>
              <h2 class="section-title">${t('cycleFormedTitle')}</h2>
              <p class="section-subtitle">${t('cycleFormedSub')}</p>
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
                <span class="eyebrow notranslate">The Bintang Bali Manifesto</span>
                <h2 class="section-title">${t('manifestoTitle')}</h2>
                <p class="section-subtitle" style="margin-bottom:22px;">${t('manifestoIntro')}</p>
                <div class="info-card info-card--sand">
                  <h4 style="color:var(--navy-800); margin-bottom:6px;">${t('manifestoBeliefTitle')}</h4>
                  <p>${t('manifestoBeliefBody')}</p>
                </div>
              </div>
              <div class="media-frame">
                <img src="assets/hero-bali.jpg" alt="Bali culture and nature" />
                <div class="media-caption">
                  <div>
                    <strong>${t('manifestoTriTitle')}</strong>
                    <div>${t('manifestoTriSub')}</div>
                  </div>
                </div>
              </div>
            </div>

            <div class="section-head section-head--center">
              <span class="eyebrow">${t('manifestoPillarsEyebrow')}</span>
              <h2 class="section-title">${t('manifestoPillarsTitle')}</h2>
              <p class="section-subtitle">${t('manifestoPillarsSub')}</p>
            </div>

            <div class="cards-4" style="margin-bottom:56px;">
              ${d.units
                .map(
                  (u) => `
                <a href="#unit/${u.id}" class="info-card">
                  <div class="unit-emblem" style="position:static; box-shadow:none; border:1px solid var(--border); margin-bottom:6px;">
                    <img src="${u.logo}" alt="Logo ${u.name}" />
                  </div>
                  <h4 class="notranslate">${u.name}</h4>
                  <p>${u.roleInManifesto}</p>
                </a>
              `
                )
                .join('')}
            </div>

            <div class="quote-banner">
              <blockquote>${t('manifestoQuote')}</blockquote>
              <cite class="notranslate">PT Bintang Bali Bina Persada</cite>
            </div>
          </div>
        </section>
      `;
    }

    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="assets/banner-ricefield.jpg" alt="Bali rice terrace" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">${t('navHome')}</a>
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
            <a href="#tentang/profil" class="subnav-tab ${current === 'profil' ? 'active' : ''}">${t('tabProfil')}</a>
            <a href="#tentang/visi-misi" class="subnav-tab ${current === 'visi-misi' ? 'active' : ''}">${t('tabVisi')}</a>
            <a href="#tentang/filosofi" class="subnav-tab ${current === 'filosofi' ? 'active' : ''}">${t('tabFilosofi')}</a>
            <a href="#tentang/manifesto" class="subnav-tab ${current === 'manifesto' ? 'active' : ''}">${t('tabManifesto')}</a>
          </div>
        </div>
      </div>

      ${tabBody}

      ${renderCtaBox(t('aboutCtaTitle'), t('aboutCtaDesc'))}
    `;
  }

  // Halaman 3: Daftar Unit Usaha
  function renderUnitsOverview() {
    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="assets/office-modern.jpg" alt="PT B3P office" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">${t('navHome')}</a>
            <span>&rsaquo;</span>
            <span class="current">${t('navUnits')}</span>
          </div>
          <h1>${t('unitsBannerTitle')}</h1>
          <p>${t('unitsBannerDesc')}</p>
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
            <span class="eyebrow">${t('unitsExploreEyebrow')}</span>
            <h2 class="section-title">${t('unitsExploreTitle')}</h2>
            <p class="section-subtitle">${t('unitsExploreSub')}</p>
          </div>
          ${renderProductsGrid('semua')}
        </div>
      </section>

      ${renderCtaBox(t('unitsCtaTitle'), t('unitsCtaDesc'))}
    `;
  }

  // Halaman 4: Detail masing-masing Unit Usaha
  function renderUnitDetail(unitId) {
    const d = DATA();
    const unit = d.units.find((u) => u.id === unitId);
    if (!unit) {
      renderUnitsOverview();
      return;
    }

    const unitProducts = unit.productIds
      .map((pid) => d.products.find((p) => p.id === pid))
      .filter(Boolean);

    appRoot.innerHTML = `<div data-unit-theme="${unit.id}">
      <section class="page-banner">
        <img class="page-banner-bg" src="${unit.image}" alt="${unit.name}" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">${t('navHome')}</a>
            <span>&rsaquo;</span>
            <a href="#unit-usaha">${t('navUnits')}</a>
            <span>&rsaquo;</span>
            <span class="current notranslate">${unit.name}</span>
          </div>
          <span class="eyebrow eyebrow--light" style="margin-bottom:10px;">${unit.sector}</span>
          <h1 class="notranslate">${unit.name}</h1>
          <p>${unit.tagline}</p>
        </div>
      </section>

      <!-- Tab pindah antar unit -->
      <div class="subnav-bar">
        <div class="container">
          <div class="subnav-tabs notranslate">
            ${d.units
              .map(
                (u) => `
              <a href="#unit/${u.id}" class="subnav-tab ${u.id === unit.id ? 'active' : ''}">${u.name}</a>
            `
              )
              .join('')}
          </div>
        </div>
      </div>

      <!-- Profil unit -->
      <section class="section">
        <div class="container">
          <div class="split-grid">
            <div>
              <div style="display:flex; align-items:center; gap:14px; margin-bottom:20px;">
                <div class="unit-emblem" style="position:static; box-shadow:var(--shadow-sm); border:1px solid var(--border);">
                  <img src="${unit.logo}" alt="Logo ${unit.name}" />
                </div>
                <div>
                  <span class="eyebrow" style="margin-bottom:2px;">${t('unitAboutEyebrow')}</span>
                  <h2 class="notranslate" style="font-size:26px;">${unit.name}</h2>
                </div>
              </div>
              <p class="section-subtitle" style="margin-bottom:24px;">${unit.fullDesc}</p>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button type="button" class="btn btn--primary" data-inquire-unit="${unit.contactValue}">
                  ${t('unitContactBtn')} <span class="notranslate">${unit.shortName}</span> ${ICONS.arrow}
                </button>
                <a href="#produk" class="btn btn--outline">${t('unitAllProductsBtn')}</a>
              </div>
            </div>
            <div class="media-frame">
              <img src="${unit.altImage}" alt="${unit.name}" />
            </div>
          </div>
        </div>
      </section>

      <!-- Fokus program & layanan -->
      <section class="section section--sand">
        <div class="container">
          <div class="section-head">
            <span class="eyebrow">${t('unitProgramsEyebrow')}</span>
            <h2 class="section-title">${t('unitProgramsTitle')} <span class="notranslate">${unit.name}</span></h2>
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

      <!-- Produk di unit ini -->
      <section class="section">
        <div class="container">
          <div class="section-head section-head--split">
            <div>
              <span class="eyebrow">${t('productsEyebrow')}</span>
              <h2 class="section-title">${t('unitSolutionsTitle')} <span class="notranslate">${unit.name}</span></h2>
              <p class="section-subtitle">${t('unitSolutionsSub')}</p>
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
                  <h3 class="notranslate">${p.name}</h3>
                  <p>${p.shortDesc}</p>
                  <span class="link-arrow">${t('openFullDetail')} ${ICONS.arrow}</span>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- Alur kerja unit -->
      <section class="section section--sand">
        <div class="container">
          <div class="section-head section-head--center">
            <span class="eyebrow">${t('unitMethodEyebrow')}</span>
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
    </div>`;
  }

  // Halaman 5: Katalog Produk & Solusi
  function renderProductsPage() {
    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="assets/unit-lab.jpg" alt="Produk B3P" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">${t('navHome')}</a>
            <span>&rsaquo;</span>
            <span class="current">${t('navProducts')}</span>
          </div>
          <h1>${t('catalogTitle')}</h1>
          <p>${t('catalogDesc')}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="filter-bar" role="tablist">
            <button type="button" class="filter-btn ${state.productFilter === 'semua' ? 'active' : ''}" data-filter="semua">${t('filterAll')} (8)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'teknologi' ? 'active' : ''}" data-filter="teknologi">${t('filterTech')} (3)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'edukasi' ? 'active' : ''}" data-filter="edukasi">${t('filterEdu')} (2)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'hospitality' ? 'active' : ''}" data-filter="hospitality">${t('filterHosp')} (2)</button>
            <button type="button" class="filter-btn ${state.productFilter === 'agrikultur' ? 'active' : ''}" data-filter="agrikultur">${t('filterAgro')} (1)</button>
          </div>
          <div id="productsGridWrap">
            ${renderProductsGrid(state.productFilter)}
          </div>
        </div>
      </section>

      ${renderCtaBox(t('catalogCtaTitle'), t('catalogCtaDesc'))}
    `;
  }

  // Halaman 6: Kontak & Formulir Kerja Sama
  function renderContact() {
    const d = DATA();
    const options = t('contactOptions');
    const selectedOpt = options.includes(state.prefillUnit) ? state.prefillUnit : options[0];

    appRoot.innerHTML = `
      <section class="page-banner">
        <img class="page-banner-bg" src="assets/banner-ricefield.jpg" alt="Hubungi PT B3P Bali" />
        <div class="page-banner-scrim"></div>
        <div class="container page-banner-inner">
          <div class="breadcrumb">
            <a href="#beranda">${t('navHome')}</a>
            <span>&rsaquo;</span>
            <span class="current">${t('navContact')}</span>
          </div>
          <h1>${t('contactBannerTitle')}</h1>
          <p>${t('contactBannerDesc')}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="contact-grid">
            <div>
              <span class="eyebrow">${t('contactInfoEyebrow')}</span>
              <h2 class="section-title" style="font-size:30px;">${t('contactInfoTitle')}</h2>
              <p class="section-subtitle">${t('contactInfoSub')}</p>

              <div class="contact-info-stack">
                <div class="contact-info-card">
                  <div class="contact-info-icon">${ICONS.mapPin}</div>
                  <div>
                    <strong>${t('contactAddrLabel')}</strong>
                    <p class="notranslate">${d.company.address}</p>
                  </div>
                </div>
                <div class="contact-info-card">
                  <div class="contact-info-icon">${ICONS.mail}</div>
                  <div>
                    <strong>${t('contactEmailLabel')}</strong>
                    <p class="notranslate">${d.company.email}<br />${d.company.partnershipEmail}</p>
                  </div>
                </div>
                <div class="contact-info-card">
                  <div class="contact-info-icon">${ICONS.phone}</div>
                  <div>
                    <strong>${t('contactPhoneLabel')}</strong>
                    <p class="notranslate">
                      ${d.company.phone} (Office)<br />
                      <a href="https://wa.me/${d.company.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer" style="color:var(--forest-600); font-weight:600; text-decoration:underline;">${d.company.whatsapp} (WhatsApp Care)</a>
                    </p>
                  </div>
                </div>
                <div class="contact-info-card">
                  <div class="contact-info-icon">${ICONS.clock}</div>
                  <div>
                    <strong>${t('contactHoursLabel')}</strong>
                    <p>${t('contactHoursVal')}</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="contact-form-card" id="contactFormWrap">
              <h2 style="font-size:24px; margin-bottom:6px;">${t('formTitle')}</h2>
              <p style="font-size:14.5px; color:var(--ink-600);">${t('formSub')}</p>

              <form class="form-grid" id="contactForm">
                <div class="field">
                  <label for="fName">${t('formName')} <span>*</span></label>
                  <input id="fName" name="name" type="text" required placeholder="${t('formNamePh')}" />
                </div>

                <div class="form-row-2">
                  <div class="field">
                    <label for="fEmail">${t('formEmail')} <span>*</span></label>
                    <input id="fEmail" name="email" type="email" required placeholder="${t('formEmailPh')}" />
                  </div>
                  <div class="field">
                    <label for="fPhone">${t('formPhone')}</label>
                    <input id="fPhone" name="phone" type="tel" placeholder="+62 812 3456 7890" />
                  </div>
                </div>

                <div class="field">
                  <label for="fUnit">${t('formUnit')} <span>*</span></label>
                  <select id="fUnit" name="unit" required>
                    ${options
                      .map(
                        (opt) => `<option value="${opt}" ${opt === selectedOpt ? 'selected' : ''}>${opt}</option>`
                      )
                      .join('')}
                  </select>
                </div>

                <div class="field">
                  <label for="fMessage">${t('formMsg')} <span>*</span></label>
                  <textarea id="fMessage" name="message" required placeholder="${t('formMsgPh')}">${state.prefillTopic}</textarea>
                </div>

                <button type="submit" class="btn btn--primary btn--lg" style="width:100%;">
                  ${t('formSubmit')} ${ICONS.arrow}
                </button>
                <div id="waRedirectBox" aria-live="polite"></div>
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
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const phone = String(fd.get('phone') || '').trim();
      const unit = String(fd.get('unit') || '').trim();
      const message = String(fd.get('message') || '').trim();

      const waNumber = d.company.whatsapp.replace(/\D/g, '');
      const isId = I18N.getBaseLang() === 'id';
      const waLines = isId
        ? [
            'Halo PT Bintang Bali Bina Persada (B3P),',
            '',
            'Saya menghubungi melalui formulir website dengan detail berikut:',
            `• Nama Lengkap: ${name}`,
            `• Alamat Email: ${email}`,
            `• Nomor Telepon / WhatsApp: ${phone || '-'}`,
            `• Unit Usaha yang Dituju: ${unit}`,
            '',
            'Pesan / Topik Kerja Sama:',
            message,
          ]
        : [
            'Hello PT Bintang Bali Bina Persada (B3P),',
            '',
            'I am reaching out via the website inquiry form with the following details:',
            `• Full Name: ${name}`,
            `• Email Address: ${email}`,
            `• Phone / WhatsApp: ${phone || '-'}`,
            `• Target Business Unit: ${unit}`,
            '',
            'Message / Collaboration Topic:',
            message,
          ];

      const encodedText = encodeURIComponent(waLines.join('\n'));
      const waAppUrl = `whatsapp://send?phone=${waNumber}&text=${encodedText}`;
      const waWebUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

      // Tampilkan info tanpa menghapus formulir agar customer sendiri yang menekan kirim di WhatsApp
      const redirectBox = document.getElementById('waRedirectBox');
      if (redirectBox) {
        redirectBox.innerHTML = `
          <div class="form-success" style="text-align:left; padding:18px 20px; margin-top:4px;">
            <strong style="display:block; font-family:var(--font-display); font-size:14.5px; color:var(--ocean-900); margin-bottom:4px;">
              ${t('formWaReadyTitle')}
            </strong>
            <p style="font-size:13.5px; color:var(--ink-700); margin-bottom:14px;">
              ${t('formWaReadyDesc')}
            </p>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <a href="${waAppUrl}" class="btn btn--primary btn--sm">
                ${t('formOpenWaApp')} ${ICONS.arrow}
              </a>
              <a href="${waWebUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">
                ${t('formOpenWaWeb')}
              </a>
            </div>
          </div>
        `;
      }

      // Alihkan langsung ke aplikasi WhatsApp (desktop/HP) sehingga customer tinggal klik Kirim sendiri
      window.location.href = waAppUrl;
    });
  }

  // Modal detail produk / brand
  function openProductModal(productId) {
    const d = DATA();
    const p = d.products.find((item) => item.id === productId);
    if (!p) return;
    const unit = d.units.find((u) => u.id === p.unitId);

    productModalBox.innerHTML = `
      <div class="modal-header">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="search-type-badge notranslate">${p.unitName}</span>
          <span style="font-size:13px; color:var(--ink-500);">${p.category}</span>
        </div>
        <button type="button" class="modal-close" id="closeProductModalBtn" aria-label="Close">
          ${ICONS.close}
        </button>
      </div>

      <div class="product-modal-hero">
        <img src="${p.image}" alt="${p.name}" />
        <div class="product-modal-hero-text">
          <span style="font-size:12px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:var(--gold-400);">${p.subtitle}</span>
          <h2 class="notranslate">${p.name}</h2>
          <p>${p.shortDesc}</p>
        </div>
      </div>

      <div class="product-modal-body">
        <div>
          <div class="modal-section-title">${t('modalAbout')} <span class="notranslate">${p.name}</span></div>
          <p style="font-size:15px; color:var(--ink-700); line-height:1.7;">${p.about}</p>
        </div>

        <div>
          <div class="modal-section-title">${t('modalFeatures')}</div>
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
          <div class="modal-section-title">${t('modalWorkflow')}</div>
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
          <div class="modal-section-title">${t('modalAudience')}</div>
          <p style="font-size:14.5px; color:var(--ink-700);">${p.audience}</p>
        </div>
      </div>

      <div class="product-modal-footer">
        <a href="#unit/${p.unitId}" class="link-arrow" id="modalGoUnit">${t('modalVisit')} <span class="notranslate">${p.unitName}</span> ${ICONS.arrow}</a>
        <button type="button" class="btn btn--primary" id="modalInquireBtn">
          ${t('modalDiscuss')} <span class="notranslate">${p.name}</span> ${ICONS.arrow}
        </button>
      </div>
    `;

    productModal.classList.add('open');
    document.body.style.overflow = 'hidden';

    document.getElementById('closeProductModalBtn').addEventListener('click', closeAllModals);
    document.getElementById('modalGoUnit').addEventListener('click', closeAllModals);
    document.getElementById('modalInquireBtn').addEventListener('click', () => {
      goToContact(unit ? unit.contactValue : '', `${t('modalPrefillPrefix')} ${p.name}.`);
    });
  }

  // Modal pencarian cepat
  function getSearchIndex() {
    const d = DATA();
    const items = [
      { title: t('ddProfilTitle'), sub: t('ddProfilDesc'), type: t('searchTypeCompany'), action: () => navigate('tentang/profil') },
      { title: t('ddVisiTitle'), sub: t('ddVisiDesc'), type: t('searchTypeCompany'), action: () => navigate('tentang/visi-misi') },
      { title: t('ddFilosofiTitle'), sub: t('ddFilosofiDesc'), type: t('searchTypeCompany'), action: () => navigate('tentang/filosofi') },
      { title: t('ddManifestoTitle'), sub: t('ddManifestoDesc'), type: t('searchTypeCompany'), action: () => navigate('tentang/manifesto') },
      { title: t('navContact'), sub: d.company.address, type: t('searchTypeContact'), action: () => navigate('kontak') },
    ];

    d.units.forEach((u) => {
      items.push({
        title: u.name,
        sub: `${u.sector} — ${u.shortDesc}`,
        type: t('searchTypeUnit'),
        action: () => navigate(`unit/${u.id}`),
      });
    });

    d.products.forEach((p) => {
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
      searchResults.innerHTML = `<div style="padding:28px; text-align:center; color:var(--ink-500); font-size:14px;">${t('searchEmpty')} "<strong>${escapeHtml(query)}</strong>". ${t('searchHint')}</div>`;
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

  // Router halaman & event listener
  function updateActiveNav(routeKey) {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('active', el.dataset.nav === routeKey);
    });
  }

  function handleRoute(shouldScroll = true) {
    const raw = (window.location.hash || '#beranda').replace(/^#/, '');
    const [section, sub] = raw.split('/');

    // Tutup menu mobile saat pindah halaman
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

    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    I18N.reapplyIfExternal();
  }

  // Event klik untuk komponen dinamis di dalam appRoot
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

  // Dukungan keyboard (Enter/Spasi) pada kartu produk
  appRoot.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const prodTrigger = e.target.closest('.product-card[data-open-product]');
      if (prodTrigger) {
        e.preventDefault();
        openProductModal(prodTrigger.dataset.openProduct);
      }
    }
  });

  // Event pemilih bahasa (header & mobile drawer)
  langTriggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = langSwitcher.classList.toggle('open');
    langTriggerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (e) => {
    const langBtn = e.target.closest('[data-select-lang]');
    if (langBtn) {
      handleLanguagePick(langBtn.dataset.selectLang);
      return;
    }
    if (!e.target.closest('#langSwitcher')) {
      langSwitcher.classList.remove('open');
      langTriggerBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Event global
  window.addEventListener('hashchange', () => handleRoute(true));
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
      langSwitcher.classList.remove('open');
    }
  });

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Inisialisasi awal
  document.documentElement.lang = I18N.getLang();
  document.documentElement.dir = I18N.getLang() === 'ar' ? 'rtl' : 'ltr';
  applyStaticTranslations();
  handleRoute(true);
})();
