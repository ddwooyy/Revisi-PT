// Modul terjemahan website PT B3P:
// - Bahasa Indonesia (id) & English (en) pakai kamus native (instan & jalan offline)
// - 10 bahasa wisatawan internasional (Jepang, Mandarin, Korea, Prancis, Jerman, dll.)
//   terhubung ke layanan Google Translate saat online, dengan fallback otomatis ke English jika offline.

window.B3P_LANGS = [
  { code: 'id', short: 'ID', name: 'Bahasa Indonesia', region: 'Indonesia', flag: '🇮🇩', native: true },
  { code: 'en', short: 'EN', name: 'English', region: 'International', flag: '🇬🇧', native: true },
  { code: 'ja', short: 'JA', name: '日本語', region: 'Japan', flag: '🇯🇵', native: false },
  { code: 'zh-CN', short: 'ZH', name: '中文 (简体)', region: 'China', flag: '🇨🇳', native: false },
  { code: 'ko', short: 'KO', name: '한국어', region: 'South Korea', flag: '🇰🇷', native: false },
  { code: 'fr', short: 'FR', name: 'Français', region: 'France', flag: '🇫🇷', native: false },
  { code: 'de', short: 'DE', name: 'Deutsch', region: 'Germany', flag: '🇩🇪', native: false },
  { code: 'es', short: 'ES', name: 'Español', region: 'Spain', flag: '🇪🇸', native: false },
  { code: 'ru', short: 'RU', name: 'Русский', region: 'Russia', flag: '🇷🇺', native: false },
  { code: 'nl', short: 'NL', name: 'Nederlands', region: 'Netherlands', flag: '🇳🇱', native: false },
  { code: 'it', short: 'IT', name: 'Italiano', region: 'Italy', flag: '🇮🇹', native: false },
  { code: 'ar', short: 'AR', name: 'العربية', region: 'Arabic', flag: '🇸🇦', native: false },
];

// Kamus teks antarmuka (ID & EN)
window.B3P_UI = {
  id: {
    brandSub: 'Ekosistem Inovasi B3P',
    navHome: 'Beranda',
    navAbout: 'Tentang Kami',
    navUnits: 'Unit Usaha',
    navProducts: 'Produk & Solusi',
    navContact: 'Hubungi Kami',
    searchPlaceholderBtn: 'Cari...',
    searchInputPlaceholder: 'Cari unit usaha, TOYA, jurnal AKSA, villa, atau kontak...',
    ddProfilTitle: 'Profil & Nilai Perusahaan',
    ddProfilDesc: 'Sekilas B3P dan tiga nilai landasan kami',
    ddVisiTitle: 'Visi, Misi & Tujuan Strategis',
    ddVisiDesc: 'Arah jangka panjang B3P untuk Bali & Indonesia',
    ddFilosofiTitle: 'Filosofi & Siklus Inovasi',
    ddFilosofiDesc: 'Alur Knowledge hingga Impact lintas unit usaha',
    ddManifestoTitle: 'The B3P Manifesto',
    ddManifestoDesc: 'Harmonisasi Tri Hita Karana & teknologi modern',
    megaFooterText: 'Empat pilar saling terintegrasi dalam satu ekosistem B3P.',
    megaFooterLink: 'Lihat Semua Unit',
    footerDesc: 'Menghubungkan dunia pendidikan, penelitian, teknologi, industri, penerbitan, agrikultur, serta hospitality dalam satu ekosistem inovasi yang berkelanjutan.',
    footerColCompany: 'Perusahaan',
    footerColUnits: 'Unit Usaha',
    footerColOffice: 'Kantor Pusat',
    footerAllProducts: 'Semua Produk & Solusi',
    footerProfil: 'Profil Perusahaan',
    footerVisi: 'Visi & Misi',
    footerFilosofi: 'Filosofi Perusahaan',
    footerManifesto: 'The B3P Manifesto',
    langMenuPrimary: 'Bahasa Utama',
    langMenuIntl: 'Bahasa Wisatawan Internasional',
    langNote: 'Bahasa internasional otomatis menyesuaikan konten saat terhubung internet.',
    langOfflineToast: 'Koneksi internet diperlukan untuk terjemahan bahasa tersebut. Menampilkan versi English.',
    heroBadge: 'PT Bintang Bali Bina Persada • Bali, Indonesia',
    heroBtnUnits: 'Jelajahi Unit Usaha',
    heroBtnConsult: 'Konsultasi & Kolaborasi',
    needsEyebrow: 'Mulai dari Kebutuhan Anda',
    needsTitle: 'Bagaimana B3P Dapat Membantu Anda?',
    needsSub: 'Pilih bidang yang paling relevan dengan kebutuhan institusi, bisnis, atau perjalanan Anda untuk langsung terhubung dengan unit usaha yang tepat.',
    aboutEyebrow: 'Tentang Kami',
    aboutHomeTitle: 'Ekosistem Bisnis & Inovasi yang Berakar di Bali',
    aboutHomeDesc: 'PT Bintang Bali Bina Persada (B3P) dibangun bukan sekadar sebagai penyedia jasa, melainkan sebagai <strong>business and innovation ecosystem</strong> yang menghubungkan pendidikan, penelitian, teknologi, penerbitan, agrikultur, dan hospitality agar menghasilkan dampak terukur bagi masyarakat.',
    aboutBtnFull: 'Profil Lengkap B3P',
    aboutBtnVisi: 'Visi & Misi',
    hqCaptionTitle: 'Kantor Pusat & Ekosistem B3P',
    hqCaptionSub: 'Denpasar & Badung, Bali',
    unitsEyebrow: 'Unit Usaha',
    unitsHomeTitle: 'Empat Pilar untuk Kemajuan Bersama',
    unitsHomeSub: 'Setiap unit usaha memiliki spesialisasi tersendiri namun saling terhubung untuk mengubah riset menjadi produk, pengalaman, dan keberlanjutan.',
    unitsBtnCompare: 'Bandingkan Semua Unit',
    learnUnit: 'Pelajari',
    consultBtn: 'Konsultasi',
    cycleEyebrow: 'Filosofi Ekosistem B3P',
    cycleHomeTitle: 'Dari Pengetahuan Menuju Dampak Nyata',
    cycleHomeSub: 'Klik setiap tahapan di bawah ini untuk melihat bagaimana keempat unit usaha B3P bekerja sebagai satu siklus yang saling menguatkan.',
    cycleBtn: 'Pelajari Filosofi',
    stageLabel: 'TAHAP',
    productsEyebrow: 'Produk & Brand Unggulan',
    productsHomeTitle: 'Solusi Nyata dari Setiap Unit Usaha',
    productsHomeSub: 'Klik kartu produk atau brand mana saja untuk melihat fitur, cara kerja, dan opsi kolaborasi.',
    productsBtnAll: 'Lihat Katalog Lengkap',
    filterAll: 'Semua',
    filterTech: 'Teknologi & IoT',
    filterEdu: 'Edukasi & Jurnal',
    filterHosp: 'Hospitality',
    filterAgro: 'Agrikultur',
    viewDetail: 'Lihat Detail',
    openFullDetail: 'Buka Detail Lengkap',
    ctaHomeTitle: 'Bersama B3P, Menuju Bali yang Lebih Baik',
    ctaHomeDesc: 'Terbuka untuk kerja sama riset teknologi, penerbitan ilmiah, agrikultur berkelanjutan, hingga pengalaman hospitality khas Bali.',
    ctaOfficialEmail: 'Email Resmi',
    tabProfil: 'Profil & Nilai',
    tabVisi: 'Visi & Misi',
    tabFilosofi: 'Filosofi & Siklus',
    tabManifesto: 'The B3P Manifesto',
    aboutProfilEyebrow: 'Profil Singkat',
    aboutProfilTitle: 'Lebih dari Penyedia Jasa—Sebuah Ekosistem Inovasi',
    aboutProfilP1: '<strong>PT Bintang Bali Bina Persada (B3P)</strong> adalah perusahaan berbasis pengetahuan, teknologi, kreativitas, dan pengembangan pengalaman yang dibangun untuk menghubungkan dunia pendidikan, penelitian, teknologi, industri, penerbitan, agrikultur, serta hospitality.',
    aboutProfilP2: 'B3P dikembangkan bukan hanya sebagai perusahaan yang menawarkan jasa, tetapi sebagai sebuah <em>business and innovation ecosystem</em> yang menghasilkan berbagai produk, pengetahuan, teknologi, dan pengalaman yang dapat dimanfaatkan oleh masyarakat, institusi pendidikan, industri, pemerintah, serta mitra strategis.',
    aboutSeePhilosophy: 'Lihat Filosofi Kami',
    aboutReadManifesto: 'Baca B3P Manifesto',
    valuesEyebrow: 'Nilai-Nilai Perusahaan',
    valuesTitle: 'Nilai yang Menjadi Landasan Kami',
    valuesSub: 'Kami menjunjung tinggi tiga nilai utama yang menjadi pedoman dalam setiap langkah, kolaborasi, dan karya kami.',
    visionEyebrow: 'Visi Perusahaan',
    missionEyebrow: 'Misi Perusahaan',
    missionTitle: 'Empat Langkah Utama Kami',
    strategicEyebrow: 'Tujuan Strategis',
    philosophyQuote: '“B3P dibangun dengan pemikiran bahwa masa depan tidak hanya perlu diprediksi, tetapi perlu dirancang, dikembangkan, diajarkan, dan dibudidayakan.”',
    philosophyCite: 'Filosofi PT Bintang Bali Bina Persada',
    rolesEyebrow: 'Peran Antarunit',
    rolesTitle: 'Fungsi Berbeda, Satu Ekosistem Terhubung',
    rolesSub: 'Setiap unit perusahaan mengemban peran spesifik yang saling melengkapi dari hulu ke hilir.',
    cycleFormedTitle: 'Siklus yang Terbentuk',
    cycleFormedSub: 'Alur ini memastikan bahwa setiap riset tidak berhenti pada publikasi, melainkan diwujudkan menjadi produk, dinikmati melalui pengalaman, dan membawa kebaikan terukur bagi masyarakat.',
    manifestoTitle: 'Masa Depan yang Dirancang & Dialami Secara Nyata',
    manifestoIntro: 'Di <strong>PT Bintang Bali Bina Persada</strong>, kami meyakini bahwa masa depan bukanlah sesuatu yang hanya dinanti—melainkan sesuatu yang dirancang, diajarkan, dibudidayakan, dan dialami secara nyata.',
    manifestoBeliefTitle: 'Keyakinan Ekosistem Kami',
    manifestoBeliefBody: 'Pengetahuan menginspirasi ide. Ide menciptakan inovasi. Inovasi melahirkan produk. Produk menciptakan pengalaman berharga. Dan pengalaman bermakna menghasilkan dampak nyata.',
    manifestoTriTitle: 'Berakar pada Budaya, Digerakkan oleh Inovasi',
    manifestoTriSub: 'Harmonisasi filosofi luhur Tri Hita Karana Bali dengan sains & teknologi modern.',
    manifestoPillarsEyebrow: 'Pilar Terpadu',
    manifestoPillarsTitle: 'Setiap Unit Memiliki Peran',
    manifestoPillarsSub: 'Setiap divisi beroperasi sebagai pilar yang terarah dan saling melengkapi dalam misi terpadu kami.',
    manifestoQuote: '“Bersama-sama, seluruh elemen ini membentuk <em>The Architecture of Excellence</em>—sebuah ekosistem di mana pengetahuan, teknologi, kreativitas, bisnis, dan pengalaman saling menguatkan satu sama lain secara berkelanjutan.”',
    aboutCtaTitle: 'Mulai Perjalanan & Kolaborasi Bersama Kami',
    aboutCtaDesc: 'Mari bersama membangun masa depan Bali yang lebih baik melalui inovasi, kolaborasi, dan keberlanjutan.',
    unitsBannerTitle: 'Empat Pilar Unit Usaha B3P',
    unitsBannerDesc: 'B3P mengembangkan empat bidang utama—teknologi & inovasi, pendidikan & penerbitan, hospitality, serta agrikultur—yang saling terhubung dalam satu ekosistem perusahaan.',
    unitsExploreEyebrow: 'Produk & Brand Terkait',
    unitsExploreTitle: 'Eksplorasi Seluruh Solusi Kami',
    unitsExploreSub: 'Pilih produk atau brand di bawah untuk melihat spesifikasi layanan dan alur kerja secara lengkap.',
    unitsCtaTitle: 'Bingung Memilih Unit yang Paling Tepat?',
    unitsCtaDesc: 'Sampaikan tujuan atau kebutuhan kolaborasi Anda—tim manajemen B3P akan menghubungkan Anda ke unit yang paling sesuai.',
    unitAboutEyebrow: 'Tentang Unit Usaha',
    unitContactBtn: 'Hubungi Tim',
    unitAllProductsBtn: 'Lihat Semua Produk',
    unitProgramsEyebrow: 'Fokus Program & Layanan',
    unitProgramsTitle: 'Apa yang Kami Kerjakan di',
    unitSolutionsTitle: 'Solusi yang Dikembangkan',
    unitSolutionsSub: 'Klik kartu di bawah untuk melihat rincian fitur, alur kerja, dan manfaat tiap solusi.',
    unitMethodEyebrow: 'Metodologi & Standar',
    catalogTitle: 'Katalog Produk, Inovasi & Brand',
    catalogDesc: 'Temukan solusi teknologi pertanian, simulasi pembelajaran, penerbitan jurnal, villa tropis, hingga produk hortikultura dari seluruh unit usaha PT B3P.',
    catalogCtaTitle: 'Ingin Demo Produk atau Penawaran Kerja Sama?',
    catalogCtaDesc: 'Tim kami siap menjadwalkan presentasi, uji coba teknologi, atau kunjungan langsung ke lokasi di Bali.',
    contactBannerTitle: 'Mari Terhubung & Berkolaborasi',
    contactBannerDesc: 'Kami siap berdiskusi mengenai kerja sama riset, penerbitan ilmiah, agrikultur modern, reservasi hospitality, maupun kemitraan strategis.',
    contactInfoEyebrow: 'Informasi Kantor',
    contactInfoTitle: 'Kantor Pusat & Layanan Mitra',
    contactInfoSub: 'Pintu kantor dan laboratorium kami terbuka bagi akademisi, peneliti, mitra industri, instansi pemerintah, serta masyarakat yang memiliki visi kemajuan bersama.',
    contactAddrLabel: 'Alamat Kantor Pusat',
    contactEmailLabel: 'Surel Resmi (Email)',
    contactPhoneLabel: 'Telepon & WhatsApp',
    contactHoursLabel: 'Jam Operasional',
    contactHoursVal: 'Senin – Jumat: 08.30 – 17.00 WITA<br />Sabtu: 09.00 – 13.00 WITA (Layanan Janji Temu)',
    formTitle: 'Kirimkan Pesan atau Pertanyaan',
    formSub: 'Lengkapi formulir di bawah ini agar pesan Anda langsung diarahkan ke tim unit usaha terkait.',
    formName: 'Nama Lengkap',
    formNamePh: 'Contoh: I Made Ari',
    formEmail: 'Alamat Email',
    formEmailPh: 'nama@institusi.com',
    formPhone: 'Nomor Telepon / WhatsApp',
    formUnit: 'Unit Usaha yang Dituju',
    formMsg: 'Pesan atau Topik Kerja Sama',
    formMsgPh: 'Tuliskan secara singkat kebutuhan riset, usulan publikasi jurnal, rencana reservasi, atau bentuk kerja sama yang Anda harapkan...',
    formSubmit: 'Kirim Pesan Sekarang',
    formSuccessTitle: 'Terima Kasih,',
    formSuccessBody1: 'WhatsApp sedang dibuka dengan data lengkap Anda untuk tim',
    formSuccessBody2: 'Seluruh isian formulir sudah terisi otomatis — Anda tinggal menekan tombol kirim di ruang obrolan WhatsApp.',
    formWaReadyTitle: 'Dialihkan ke Aplikasi WhatsApp',
    formWaReadyDesc: 'Pesan belum terkirim otomatis. Silakan cek kembali teks yang sudah terisi di ruang obrolan WhatsApp lalu tekan tombol Kirim sendiri dari aplikasi.',
    formOpenWaApp: 'Buka Aplikasi WhatsApp',
    formOpenWaWeb: 'Buka WhatsApp Web',
    formReset: 'Kirim Pesan Lainnya',
    modalAbout: 'Tentang',
    modalFeatures: 'Fitur & Keunggulan Utama',
    modalWorkflow: 'Alur Kerja & Pengalaman',
    modalAudience: 'Cocok Untuk',
    modalVisit: 'Kunjungi',
    modalDiscuss: 'Diskusikan',
    modalPrefillPrefix: 'Halo tim B3P, saya tertarik untuk mengetahui lebih lanjut / berkolaborasi terkait',
    searchEmpty: 'Tidak ditemukan hasil untuk',
    searchHint: 'Coba kata kunci: TOYA, jurnal, villa, agro, atau visi.',
    searchTypeCompany: 'Perusahaan',
    searchTypeContact: 'Kontak',
    searchTypeUnit: 'Unit Usaha',
    contactOptions: [
      'Umum / Manajemen B3P',
      'Bintang Bali Lab (Riset & Teknologi)',
      'Bintang Bali Press (Penerbitan & Edukasi)',
      'Bintang Bali Living Collection (Hospitality)',
      'Bintang Bali Agro (Pertanian & Agrowisata)',
    ],
  },

  en: {
    brandSub: 'B3P Innovation Ecosystem',
    navHome: 'Home',
    navAbout: 'About Us',
    navUnits: 'Business Units',
    navProducts: 'Products & Solutions',
    navContact: 'Contact Us',
    searchPlaceholderBtn: 'Search...',
    searchInputPlaceholder: 'Search business units, TOYA, AKSA journal, villa, or contact...',
    ddProfilTitle: 'Company Profile & Values',
    ddProfilDesc: 'Overview of B3P and our three core pillars',
    ddVisiTitle: 'Vision, Mission & Strategy',
    ddVisiDesc: 'Our long-term direction for Bali & Indonesia',
    ddFilosofiTitle: 'Philosophy & Innovation Cycle',
    ddFilosofiDesc: 'How Knowledge transforms into Impact across units',
    ddManifestoTitle: 'The B3P Manifesto',
    ddManifestoDesc: 'Harmonizing Tri Hita Karana with modern technology',
    megaFooterText: 'Four integrated pillars operating as one cohesive B3P ecosystem.',
    megaFooterLink: 'Explore All Units',
    footerDesc: 'Connecting education, research, technology, industry, publishing, agriculture, and hospitality within one sustainable innovation ecosystem.',
    footerColCompany: 'Company',
    footerColUnits: 'Business Units',
    footerColOffice: 'Headquarters',
    footerAllProducts: 'All Products & Solutions',
    footerProfil: 'Company Profile',
    footerVisi: 'Vision & Mission',
    footerFilosofi: 'Corporate Philosophy',
    footerManifesto: 'The B3P Manifesto',
    langMenuPrimary: 'Primary Languages',
    langMenuIntl: 'International Visitor Languages',
    langNote: 'International languages translate automatically when connected to the internet.',
    langOfflineToast: 'Internet connection is required for that language. Switched to English.',
    heroBadge: 'PT Bintang Bali Bina Persada • Bali, Indonesia',
    heroBtnUnits: 'Explore Business Units',
    heroBtnConsult: 'Partnership & Inquiry',
    needsEyebrow: 'Start With Your Goal',
    needsTitle: 'How Can B3P Support You?',
    needsSub: 'Choose the sector that best matches your institution, business, or travel plans to connect directly with the right business unit.',
    aboutEyebrow: 'About Us',
    aboutHomeTitle: 'A Business & Innovation Ecosystem Rooted in Bali',
    aboutHomeDesc: 'PT Bintang Bali Bina Persada (B3P) was founded not merely as a service vendor, but as a <strong>business and innovation ecosystem</strong> uniting education, applied research, technology, publishing, sustainable agriculture, and authentic Balinese hospitality.',
    aboutBtnFull: 'Full Company Profile',
    aboutBtnVisi: 'Vision & Mission',
    hqCaptionTitle: 'B3P Headquarters & Ecosystem',
    hqCaptionSub: 'Denpasar & Badung, Bali',
    unitsEyebrow: 'Business Units',
    unitsHomeTitle: 'Four Pillars for Shared Progress',
    unitsHomeSub: 'Each unit carries specialized expertise while working together to turn research into real products, memorable experiences, and lasting sustainability.',
    unitsBtnCompare: 'Compare All Units',
    learnUnit: 'Explore',
    consultBtn: 'Inquire',
    cycleEyebrow: 'B3P Ecosystem Philosophy',
    cycleHomeTitle: 'From Knowledge to Measurable Impact',
    cycleHomeSub: 'Click any stage below to see how our four business units operate together as one self-reinforcing innovation cycle.',
    cycleBtn: 'Read Philosophy',
    stageLabel: 'STAGE',
    productsEyebrow: 'Flagship Products & Brands',
    productsHomeTitle: 'Real-World Solutions Across Every Unit',
    productsHomeSub: 'Select any product or brand card to inspect key features, workflow, and collaboration options.',
    productsBtnAll: 'View Full Catalog',
    filterAll: 'All',
    filterTech: 'Technology & IoT',
    filterEdu: 'Education & Journals',
    filterHosp: 'Hospitality',
    filterAgro: 'Agriculture',
    viewDetail: 'View Details',
    openFullDetail: 'Open Full Details',
    ctaHomeTitle: 'Together with B3P, Building a Better Bali',
    ctaHomeDesc: 'Open for technology research partnerships, academic publishing, sustainable agriculture, and authentic Balinese hospitality stays.',
    ctaOfficialEmail: 'Official Email',
    tabProfil: 'Profile & Values',
    tabVisi: 'Vision & Mission',
    tabFilosofi: 'Philosophy & Cycle',
    tabManifesto: 'The B3P Manifesto',
    aboutProfilEyebrow: 'Company Overview',
    aboutProfilTitle: 'More Than a Service Provider—An Innovation Ecosystem',
    aboutProfilP1: '<strong>PT Bintang Bali Bina Persada (B3P)</strong> is a knowledge-, technology-, creativity-, and experience-driven enterprise built to connect education, research, technology, industry, publishing, agriculture, and hospitality.',
    aboutProfilP2: 'Rather than operating as a standalone vendor, B3P is architected as a <em>business and innovation ecosystem</em> delivering practical products, research, technology, and curated experiences for communities, academic institutions, industry, government, and global partners.',
    aboutSeePhilosophy: 'View Our Philosophy',
    aboutReadManifesto: 'Read B3P Manifesto',
    valuesEyebrow: 'Core Values',
    valuesTitle: 'Principles That Guide Every Step',
    valuesSub: 'We uphold three foundational values across every collaboration, research initiative, and guest experience.',
    visionEyebrow: 'Corporate Vision',
    missionEyebrow: 'Corporate Mission',
    missionTitle: 'Our Four Core Commitments',
    strategicEyebrow: 'Strategic Objective',
    philosophyQuote: '“B3P is built on the conviction that the future should not merely be predicted—it must be designed, developed, taught, and cultivated.”',
    philosophyCite: 'Philosophy of PT Bintang Bali Bina Persada',
    rolesEyebrow: 'Inter-Unit Roles',
    rolesTitle: 'Distinct Functions, One Connected Ecosystem',
    rolesSub: 'Each business unit fulfills a focused role that reinforces the others from research to real-world experience.',
    cycleFormedTitle: 'The Innovation Cycle',
    cycleFormedSub: 'This continuous flow ensures research never stops at publication—it becomes tangible products, meaningful experiences, and measurable good.',
    manifestoTitle: 'A Future Designed, Cultivated, and Truly Experienced',
    manifestoIntro: 'At <strong>PT Bintang Bali Bina Persada</strong>, we believe the future is not something we wait for—it is something we design, teach, cultivate, and experience together.',
    manifestoBeliefTitle: 'Our Ecosystem Conviction',
    manifestoBeliefBody: 'Knowledge inspires ideas. Ideas spark innovation. Innovation creates products. Products craft meaningful experiences. And meaningful experiences generate lasting impact.',
    manifestoTriTitle: 'Rooted in Culture, Driven by Innovation',
    manifestoTriSub: 'Harmonizing Bali’s noble Tri Hita Karana philosophy with modern science and technology.',
    manifestoPillarsEyebrow: 'Unified Pillars',
    manifestoPillarsTitle: 'Every Unit Plays a Vital Role',
    manifestoPillarsSub: 'Each division operates as a purposeful pillar advancing our shared mission.',
    manifestoQuote: '“Together, these elements form <em>The Architecture of Excellence</em>—an ecosystem where knowledge, technology, creativity, enterprise, and human experience continuously elevate one another.”',
    aboutCtaTitle: 'Start Your Journey & Collaboration With Us',
    aboutCtaDesc: 'Let us shape a brighter future for Bali through meaningful innovation, partnership, and sustainability.',
    unitsBannerTitle: 'Four Pillars of B3P Business Units',
    unitsBannerDesc: 'B3P develops four interconnected sectors—technology & innovation, education & publishing, hospitality, and sustainable agriculture—within one unified corporate ecosystem.',
    unitsExploreEyebrow: 'Related Products & Brands',
    unitsExploreTitle: 'Explore All Solutions',
    unitsExploreSub: 'Click any product or brand below to view complete features, workflow, and inquiry options.',
    unitsCtaTitle: 'Not Sure Which Business Unit Fits Your Needs?',
    unitsCtaDesc: 'Share your goals or project ideas—B3P management will connect you directly with the right team.',
    unitAboutEyebrow: 'About This Unit',
    unitContactBtn: 'Contact Team',
    unitAllProductsBtn: 'All Products',
    unitProgramsEyebrow: 'Core Programs & Services',
    unitProgramsTitle: 'What We Do at',
    unitSolutionsTitle: 'Solutions Developed by',
    unitSolutionsSub: 'Click any card below to inspect features, workflow, and collaboration opportunities.',
    unitMethodEyebrow: 'Methodology & Standards',
    catalogTitle: 'Products, Innovations & Brands Catalog',
    catalogDesc: 'Discover smart agriculture systems, corporate learning simulations, academic journals, tropical villas, and sustainable farm products across PT B3P.',
    catalogCtaTitle: 'Interested in a Product Demo or Partnership?',
    catalogCtaDesc: 'Our team is ready to arrange a presentation, technology trial, or on-site visit in Bali.',
    contactBannerTitle: 'Connect & Collaborate With Us',
    contactBannerDesc: 'We welcome discussions on applied research, academic publishing, smart farming, villa stays & retreats, and strategic partnerships.',
    contactInfoEyebrow: 'Office Information',
    contactInfoTitle: 'Headquarters & Partner Desk',
    contactInfoSub: 'Our offices and laboratories welcome academics, researchers, industry partners, travelers, and institutions who share a vision for sustainable progress.',
    contactAddrLabel: 'Headquarters Address',
    contactEmailLabel: 'Official Email',
    contactPhoneLabel: 'Phone & WhatsApp',
    contactHoursLabel: 'Operating Hours',
    contactHoursVal: 'Monday – Friday: 08:30 – 17:00 WITA (GMT+8)<br />Saturday: 09:00 – 13:00 WITA (By Appointment)',
    formTitle: 'Send a Message or Inquiry',
    formSub: 'Fill out the form below so your message is routed directly to the right business unit team.',
    formName: 'Full Name',
    formNamePh: 'Example: Alex Morgan',
    formEmail: 'Email Address',
    formEmailPh: 'name@company.com',
    formPhone: 'Phone / WhatsApp Number',
    formUnit: 'Target Business Unit',
    formMsg: 'Message or Collaboration Topic',
    formMsgPh: 'Briefly describe your research inquiry, journal submission, villa/retreat booking, or partnership proposal...',
    formSubmit: 'Send Message Now',
    formSuccessTitle: 'Thank You,',
    formSuccessBody1: 'WhatsApp is opening with your complete inquiry for our',
    formSuccessBody2: 'All your form details are pre-filled automatically — simply tap Send in the WhatsApp chat.',
    formWaReadyTitle: 'Redirecting to WhatsApp App',
    formWaReadyDesc: 'Your message has not been sent yet. Review the pre-filled text inside WhatsApp chat and tap Send yourself when ready.',
    formOpenWaApp: 'Open WhatsApp App',
    formOpenWaWeb: 'Open WhatsApp Web',
    formReset: 'Send Another Message',
    modalAbout: 'About',
    modalFeatures: 'Key Features & Highlights',
    modalWorkflow: 'Workflow & Experience',
    modalAudience: 'Ideal For',
    modalVisit: 'Visit',
    modalDiscuss: 'Inquire About',
    modalPrefillPrefix: 'Hello B3P team, I would like to learn more / collaborate regarding',
    searchEmpty: 'No results found for',
    searchHint: 'Try keywords: TOYA, journal, villa, agro, or vision.',
    searchTypeCompany: 'Company',
    searchTypeContact: 'Contact',
    searchTypeUnit: 'Business Unit',
    contactOptions: [
      'General / B3P Management',
      'Bintang Bali Lab (Research & Tech)',
      'Bintang Bali Press (Publishing & Education)',
      'Bintang Bali Living Collection (Hospitality)',
      'Bintang Bali Agro (Agriculture & Agrotourism)',
    ],
  },
};

// Versi Bahasa Inggris penuh dari data konten B3P (dipakai saat EN atau sebagai sumber bersih untuk bahasa asing lainnya)
window.B3P_DATA_EN = {
  company: {
    ...window.B3P_DATA.company,
    heroTitle: 'Creating for the Future of Bali',
    heroSubtitle:
      'A knowledge-driven business and innovation ecosystem from Bali connecting applied technology, academic publishing, authentic hospitality, and sustainable agriculture for measurable real-world impact.',
    shortAddress: 'Denpasar & Badung, Bali, Indonesia',
  },
  metrics: [
    { value: '4', suffix: '', label: 'Integrated Business Units' },
    { value: '8', suffix: '+', label: 'Flagship Products & Brands' },
    { value: '5', suffix: '', label: 'Innovation Cycle Stages' },
    { value: '100', suffix: '%', label: 'Rooted in Balinese Wisdom' },
  ],
  customerNeeds: [
    {
      audience: 'Industry, Universities & Government',
      title: 'Tech Research, IoT & Simulation',
      desc: 'AI/IoT smart systems, agricultural automation, and scenario-based corporate readiness simulations.',
      targetText: 'Go to Bintang Bali Lab',
      route: 'unit/lab',
      icon: 'cpu',
    },
    {
      audience: 'Lecturers, Researchers & Schools',
      title: 'Academic Journals & Learning Media',
      desc: 'Multidisciplinary scholarly journal publishing alongside modules, videos, and interactive learning media.',
      targetText: 'Go to Bintang Bali Press',
      route: 'unit/press',
      icon: 'book',
    },
    {
      audience: 'Travelers, Communities & Retreats',
      title: 'Tropical Villa & Balinese Retreats',
      desc: 'Authentic stays at Batan Pohgedang Villa and curated cultural, nature, and wellness experiences in Bali.',
      targetText: 'Go to Living Collection',
      route: 'unit/living',
      icon: 'home',
    },
    {
      audience: 'Food Partners, Growers & Educators',
      title: 'Smart Farming & Fresh Produce',
      desc: 'Modern horticulture & hydroponics, field-testing lab for agri-tech, and educational agrotourism visits.',
      targetText: 'Go to Bintang Bali Agro',
      route: 'unit/agro',
      icon: 'sprout',
    },
  ],
  values: [
    {
      title: 'Integrity & Quality',
      desc: 'Upholding ethical standards, scientific honesty, and execution excellence in every product and service.',
      icon: 'shield',
    },
    {
      title: 'Multidisciplinary Collaboration',
      desc: 'Bringing together academics, researchers, industry practitioners, and local communities across disciplines.',
      icon: 'users',
    },
    {
      title: 'Sustainable Impact',
      desc: 'Focusing on long-term solutions that uplift communities while preserving Bali’s nature and cultural heritage.',
      icon: 'leaf',
    },
  ],
  visionMission: {
    vision:
      'To become Indonesia’s leading enterprise delivering sustainable innovative solutions for a better life.',
    missions: [
      'Develop innovative products and applied technologies that create tangible value for society and industry.',
      'Empower highly capable, adaptive, and globally competitive human talent.',
      'Foster cross-sector collaboration and strategic partnerships for shared growth.',
      'Preserve environmental sustainability and uphold Bali’s noble cultural values.',
    ],
    strategicGoal:
      'To grow as an adaptive, competitive, and sustainable enterprise at both national and global levels.',
    goals: [
      { title: 'Sustainable Innovation', desc: 'Applied research transformed into ready-to-use solutions.', icon: 'sparkles' },
      { title: 'Talent Development', desc: 'Elevating the capacity of educators, students, and professionals.', icon: 'users' },
      { title: 'Environmental Care', desc: 'Eco-conscious technology and responsible agricultural practices.', icon: 'leaf' },
      { title: 'Community Contribution', desc: 'Economic, educational, and social value for Bali & Indonesia.', icon: 'handshake' },
    ],
  },
  ecosystemCycle: [
    {
      step: '01',
      en: 'Knowledge',
      id: 'Research Foundation',
      unit: 'Research & Academia',
      title: 'Starting From Deep Knowledge & Inquiry',
      desc: 'Every B3P initiative begins with scientific study, field observation, and Balinese local wisdom to ensure solutions solve real needs.',
      icon: 'book',
    },
    {
      step: '02',
      en: 'Innovation',
      id: 'Applied R&D',
      unit: 'Bintang Bali Lab',
      title: 'Turning Ideas Into Practical Breakthroughs',
      desc: 'Knowledge is engineered into AI/IoT architectures, automation devices, and interactive learning frameworks through structured R&D.',
      icon: 'cpu',
    },
    {
      step: '03',
      en: 'Product',
      id: 'Ready Solutions',
      unit: 'Lab, Press & Agro',
      title: 'Delivering Real, Field-Tested Products',
      desc: 'Innovations are validated in the field and delivered as commercial solutions including TOYA, TOYA Nadi, VICTOR, TARA, AKSA, and fresh farm produce.',
      icon: 'layers',
    },
    {
      step: '04',
      en: 'Experience',
      id: 'Human Connection',
      unit: 'Living Collection & Agro',
      title: 'Crafting Meaningful Human Experiences',
      desc: 'Products and culture come alive through stays at Batan Pohgedang Villa, Bali cultural retreats, interactive simulations, and agrotourism.',
      icon: 'compass',
    },
    {
      step: '05',
      en: 'Impact',
      id: 'Lasting Good',
      unit: 'Entire B3P Ecosystem',
      title: 'Creating Measurable, Sustainable Impact',
      desc: 'Research never stops on paper—our full cycle reinforces education, local economies, and ecological stewardship across Bali.',
      icon: 'sprout',
    },
  ],
  units: [
    {
      ...window.B3P_DATA.units[0],
      sector: 'Research, Technology & Innovation',
      tagline: 'Transforming knowledge and ideas into practical, deployable technology solutions.',
      shortDesc:
        'B3P’s intellectual and technological engine developing AI, IoT, smart farming automation, and interactive learning simulation platforms.',
      fullDesc:
        'Bintang Bali Lab is PT Bintang Bali Bina Persada’s applied research and technology unit. We design practical technological solutions addressing real-world challenges in education, industry, agriculture, and modern communities.',
      roleInPhilosophy: 'Creates applied innovation and powers technology across the B3P ecosystem.',
      roleInManifesto: 'Serves as the intellectual and technological engine driving the entire innovation ecosystem.',
      contactValue: 'Bintang Bali Lab (Research & Tech)',
      services: [
        { title: 'Research & Development', desc: 'Applied research and technology engineering tailored to real industry and community needs.' },
        { title: 'Artificial Intelligence & IoT', desc: 'Smart systems, sensor networks, real-time analytics, and connected devices.' },
        { title: 'Technology & Automation', desc: 'Automated control systems that improve operational and cultivation efficiency.' },
        { title: 'Product & Prototype Development', desc: 'Turning research concepts into validated prototypes and production-ready tools.' },
      ],
      processTitle: 'Bintang Bali Lab Innovation Process',
      processSteps: [
        { title: 'Research', desc: 'Identifying field challenges, industry needs, and innovation opportunities.' },
        { title: 'Design', desc: 'Architecting robust systems and intuitive user experiences.' },
        { title: 'Prototype', desc: 'Building functional hardware and software initial models.' },
        { title: 'Testing', desc: 'Validating performance in the lab and directly on Bintang Bali Agro fields.' },
        { title: 'Product', desc: 'Delivering reliable technology ready for real-world deployment.' },
      ],
      ctaTitle: 'Looking to Collaborate on Research or Tech Development?',
      ctaDesc: 'Our Bintang Bali Lab team is ready to discuss IoT, automation, or learning simulation projects for your organization.',
    },
    {
      ...window.B3P_DATA.units[1],
      sector: 'Education, Publishing & Journals',
      tagline: 'Advancing and sharing knowledge through quality publishing and creative learning media.',
      shortDesc:
        'Academic publishing and educational media unit connecting researchers, educators, and learners through scholarly journals and multimedia content.',
      fullDesc:
        'Bintang Bali Press is B3P’s publishing and educational media unit focused on books, interactive learning materials, and scholarly journal management. We help transform research and ideas into accessible, high-quality works for educators, students, and global readers.',
      roleInPhilosophy: 'Disseminates verified knowledge and quality academic works.',
      roleInManifesto: 'Transforms knowledge and intellectual works into high-impact publications and learning media.',
      contactValue: 'Bintang Bali Press (Publishing & Education)',
      services: [
        { title: 'Educational Publishing', desc: 'Curated textbooks, learning modules, e-books, and educational references.' },
        { title: 'Scholarly Publishing', desc: 'Peer-reviewed multidisciplinary academic journals under the AKSA ecosystem.' },
        { title: 'Learning Media', desc: 'Text, visual infographics, educational videos, animation, and interactive digital tools.' },
        { title: 'Content Development', desc: 'Informative, creative educational storytelling aligned with modern learning needs.' },
      ],
      processTitle: 'Publishing & Media Development Workflow',
      processSteps: [
        { title: 'Discovery', desc: 'Mapping learner needs, curriculum goals, or scholarly research focus.' },
        { title: 'Curation', desc: 'Structuring manuscripts and selecting the most effective media format.' },
        { title: 'Review & Editing', desc: 'Rigorous substance review, editing, and academic quality assurance.' },
        { title: 'Production', desc: 'Print/digital layout, visual design, or multimedia audiovisual production.' },
        { title: 'Publication', desc: 'Official release and wide dissemination for academics and learners.' },
      ],
      ctaTitle: 'Ready to Publish Research or Build Creative Learning Media?',
      ctaDesc: 'Bintang Bali Press welcomes collaborations on book publishing, journal management, and educational media production.',
    },
    {
      ...window.B3P_DATA.units[2],
      sector: 'Hospitality & Authentic Bali Living',
      tagline: 'Curating warm Balinese hospitality, serene stays, and authentic island living experiences.',
      shortDesc:
        'Hospitality unit managing tropical villa accommodation, intimate retreat spaces, and curated Balinese cultural & wellness journeys.',
      fullDesc:
        'Bintang Bali Living Collection is PT Bintang Bali Bina Persada’s hospitality and lifestyle unit dedicated to tropical accommodation and authentic Balinese guest experiences. We create peaceful, character-rich spaces for international travelers, families, communities, and corporate or educational retreats.',
      roleInPhilosophy: 'Brings Balinese culture to life through memorable stays and hospitality.',
      roleInManifesto: 'Translates noble Balinese cultural values into warm, meaningful hospitality experiences.',
      contactValue: 'Bintang Bali Living Collection (Hospitality)',
      services: [
        { title: 'Accommodation & Hospitality', desc: 'Comfortable tropical villa stays delivered with personal, heartfelt Balinese service.' },
        { title: 'Retreat & Community Space', desc: 'Inspiring spaces for wellness retreats, workshops, executive offsites, and gatherings.' },
        { title: 'Bali Cultural Experience', desc: 'Curated journeys inspired by local traditions, nature, wellness, and island living.' },
        { title: 'Creative & Local Products', desc: 'Aesthetic local crafts and hospitality goods celebrating Balinese artistry.' },
      ],
      processTitle: 'Our Guest Experience Standards',
      processSteps: [
        { title: 'Curated Space', desc: 'Blending modern comfort with serene Balinese tropical architecture.' },
        { title: 'Warm Hospitality', desc: 'Genuine care rooted in Balinese cultural warmth and respect.' },
        { title: 'Meaningful Activities', desc: 'Connecting guests with local nature, culture, and restorative calm.' },
        { title: 'Attention to Detail', desc: 'Maintaining cleanliness, privacy, and thoughtful comfort in every corner.' },
        { title: 'Lasting Memories', desc: 'Ensuring every stay becomes a cherished story worth returning to.' },
      ],
      ctaTitle: 'Plan Your Tropical Stay or Retreat in Bali',
      ctaDesc: 'Reach out to Bintang Bali Living Collection for Batan Pohgedang Villa bookings or customized Bali Living Experience itineraries.',
    },
    {
      ...window.B3P_DATA.units[3],
      sector: 'Modern Farming & Sustainable Agriculture',
      tagline: 'Grow Naturally, Harvest Mindfully, Live Fully.',
      shortDesc:
        'Sustainable horticulture and hydroponics unit serving both fresh food production and a live field laboratory for smart farming technology.',
      fullDesc:
        'Bintang Bali Agro is PT Bintang Bali Bina Persada’s modern agriculture and agrotourism unit. Beyond growing fresh, healthy produce, Bintang Bali Agro bridges innovation and real farmland—acting as the live testing ground where TOYA and TOYA Nadi smart farming systems from Bintang Bali Lab are validated.',
      roleInPhilosophy: 'Cultivates productivity, food resilience, and ecological sustainability.',
      roleInManifesto: 'Connects technological innovation with agriculture, biodiversity, and sustainable productivity.',
      contactValue: 'Bintang Bali Agro (Agriculture & Agrotourism)',
      services: [
        { title: 'Horticulture & Fresh Produce', desc: 'Cultivation of fresh vegetables, local fruits, seedlings, and value-added farm products.' },
        { title: 'Hydroponics & Smart Farming', desc: 'Modern cultivation utilizing precision nutrient control and IoT environmental sensors.' },
        { title: 'Live Field Testing Lab', desc: 'Real-world validation ground for TOYA and TOYA Nadi technologies with Bintang Bali Lab.' },
        { title: 'Agrotourism & Education', desc: 'Hands-on research programs, student internships, modern farming workshops, and farm tours.' },
      ],
      processTitle: 'Integrating Agriculture & Technology',
      processSteps: [
        { title: 'Seed Selection', desc: 'Selecting resilient, high-yield horticultural varieties suited to Bali’s climate.' },
        { title: 'Measured Growing', desc: 'Hydroponic cultivation guided by real-time sensor and nutrient data.' },
        { title: 'Tech Validation', desc: 'Continuous field trials of TOYA & TOYA Nadi on active production beds.' },
        { title: 'Quality Harvest', desc: 'Delivering clean, fresh, nutritious vegetables, fruits, and processed goods.' },
        { title: 'Education & Supply', desc: 'Opening learning access for growers, students, and local hospitality partners.' },
      ],
      ctaTitle: 'Partner With Us for Sustainable Agriculture in Bali',
      ctaDesc: 'Open for fresh produce supply, smart-farming pilot collaborations, academic internships, and educational farm visits.',
    },
  ],
  products: [
    {
      ...window.B3P_DATA.products[0],
      category: 'Technology & IoT',
      shortDesc: 'Sensor- and IoT-powered smart farming solution to optimize crop efficiency, monitoring, and yield.',
      about:
        'TOYA is an integrated smart agriculture system developed by Bintang Bali Lab and field-tested at Bintang Bali Agro. It combines field sensors, IoT connectivity, and clear monitoring dashboards so growers can make timely, data-backed decisions.',
      features: [
        { title: 'Integrated Sensors & IoT', desc: 'Captures microclimate, moisture, and field condition data in real time.' },
        { title: 'Measurable Monitoring', desc: 'Tracks crop development consistently through an accessible interface.' },
        { title: 'Resource Efficiency', desc: 'Optimizes water, nutrients, and field management effort.' },
        { title: 'Data-Driven Decisions', desc: 'Equips farm managers with accurate insights for faster agronomic action.' },
      ],
      workflow: ['Field Assessment', 'Sensor Data Capture', 'Real-Time Monitoring', 'Condition Analysis', 'Smart Action'],
      audience: 'Modern farmers, agricultural estates, local agriculture agencies, and agronomy researchers.',
    },
    {
      ...window.B3P_DATA.products[1],
      subtitle: 'The Pulse of Your Hydroponics',
      category: 'Technology & IoT',
      shortDesc: 'Smart hydroponic monitoring and automation system controlling pH, EC/TDS, nutrients, and water temperature.',
      about:
        'TOYA Nadi is a digital hydroponic innovation co-developed by Bintang Bali Lab and Bintang Bali Agro. It continuously monitors critical water parameters and automates pumps and nutrient dosing via a digital dashboard for stable, effortless cultivation.',
      features: [
        { title: 'Water Quality Monitoring', desc: 'Automated tracking of pH, EC/TDS, and solution temperature.' },
        { title: 'Pump & Valve Automation', desc: 'Programmed water circulation and balanced nutrient delivery.' },
        { title: 'Digital Dashboard', desc: 'View live system health and historical logs from digital devices.' },
        { title: 'Renewable Energy Ready', desc: 'Engineered to integrate with alternative energy sources for green operations.' },
      ],
      workflow: ['Water & Nutrient Sensors', 'Smart Controller', 'Pump & Valve Control', 'Digital Dashboard', 'Effortless Management'],
      audience: 'Hydroponic growers, commercial greenhouses, agricultural universities, and urban farms.',
    },
    {
      ...window.B3P_DATA.products[2],
      category: 'Technology & IoT',
      shortDesc: 'Scenario-based corporate learning simulation training career readiness, teamwork, and strategic decision-making.',
      about:
        'VICTOR is an interactive corporate simulation / serious game developed by Bintang Bali Lab. Through experiential learning, university students and trainees navigate realistic workplace scenarios—practicing leadership, team collaboration, communication, and problem-solving.',
      features: [
        { title: 'Strategic Decision-Making', desc: 'Trains critical analysis and accountability for real business outcomes.' },
        { title: 'Cross-Functional Teamwork', desc: 'Simulates collaborative roles inside modern organizations.' },
        { title: 'Professional Communication', desc: 'Sharpens pitching, negotiation, and clear team coordination.' },
        { title: 'Bridging Theory & Practice', desc: 'Closes the gap between classroom concepts and workplace realities.' },
      ],
      workflow: ['Scenario Briefing', 'Team & Role Setup', 'Strategic Decisions', 'Live Simulation', 'Review & Reflection'],
      audience: 'Universities, business & vocational faculties, career centers, and corporate L&D teams.',
    },
    {
      ...window.B3P_DATA.products[3],
      subtitle: 'Creative & Interactive Learning Media Ecosystem',
      category: 'Education & Journals',
      shortDesc: 'Multimodal educational content—textbooks, infographics, animated videos, and interactive AR/VR learning.',
      about:
        'TARA is Bintang Bali Press’s learning media ecosystem designed to make education more engaging and effective across four specialized pillars: TARA LIT (text), TARA PIX (visuals), TARA MOV (video/animation), and TARA EXP (interactive digital & AR/VR).',
      features: [
        { title: 'TARA LIT (Books & Modules)', desc: 'Structured textbooks, modules, e-books, and guided reading materials.' },
        { title: 'TARA PIX (Visual Learning)', desc: 'Infographics, educational posters, and clear concept illustrations.' },
        { title: 'TARA MOV (Video & Motion)', desc: 'Instructional videos, motion graphics, and audiovisual storytelling.' },
        { title: 'TARA EXP (Interactive & AR/VR)', desc: 'Digital learning games and immersive AR/VR educational experiences.' },
      ],
      workflow: ['Needs Analysis', 'Content Structuring', 'Media Selection', 'Creative Production', 'Quality Review'],
      audience: 'Schools, universities, lecturers, teachers, and educational training institutions.',
    },
    {
      ...window.B3P_DATA.products[4],
      subtitle: 'Academic Publishing & Scholarly Journal Ecosystem',
      category: 'Education & Journals',
      shortDesc: 'Multidisciplinary scientific journal platform supporting research dissemination for lecturers, students, and scholars.',
      about:
        'AKSA is Bintang Bali Press’s scholarly publishing ecosystem hosting five academic journal domains—Language & Culture, Science & Innovation, Education, Business & Economics, and Social & Community Studies—to expand open knowledge and academic collaboration.',
      features: [
        { title: '5 Journal Disciplines', desc: 'Covers Language/Culture, Science/Tech, Education, Business/Economics, and Social Studies.' },
        { title: 'Academic Review Standards', desc: 'Structured manuscript review and editorial refinement following journal guidelines.' },
        { title: 'Broader Knowledge Access', desc: 'Makes verified scientific references accessible to readers and researchers.' },
        { title: 'Research Collaboration', desc: 'Connects lecturers, scholars, teachers, and institutions across Indonesia and beyond.' },
      ],
      workflow: ['Submission', 'Peer Review', 'Editorial Polish', 'Official Publication', 'Global Dissemination'],
      audience: 'Lecturers, researchers, undergraduate & postgraduate students, and academic institutions.',
    },
    {
      ...window.B3P_DATA.products[5],
      subtitle: 'Tropical Villa Stay with Authentic Balinese Warmth',
      category: 'Hospitality',
      shortDesc: 'Serene tropical villa offering private comfort, lush ambiance, and warm Balinese hospitality.',
      about:
        'Batan Pohgedang Villa is a signature property of Bintang Bali Living Collection offering a peaceful tropical retreat infused with authentic Balinese character. Designed for travelers seeking privacy, restful spaces, and heartfelt local service.',
      features: [
        { title: 'Comfortable Private Rooms', desc: 'Thoughtfully designed interiors crafted for deep rest and relaxation.' },
        { title: 'Lush Tropical Atmosphere', desc: 'Surrounded by greenery and a refreshing private pool setting.' },
        { title: 'Relaxing Lounge Areas', desc: 'Inviting spaces for families, friends, or quiet creative retreats.' },
        { title: 'Authentic Balinese Touch', desc: 'Warm local hospitality felt from arrival to departure.' },
      ],
      workflow: ['Date Inquiry', 'Room Selection', 'Personalized Requests', 'Warm Welcome', 'Memorable Stay'],
      audience: 'International & domestic travelers, couples, families, and intimate retreat guests.',
    },
    {
      ...window.B3P_DATA.products[6],
      subtitle: 'Experience the Real Bali',
      category: 'Hospitality',
      shortDesc: 'Curated Balinese lifestyle journeys blending local culture, nature exploration, and restorative wellness.',
      about:
        'More than just accommodation, Bali Living Experience invites guests to immerse themselves in the warmth of Balinese culture, natural landscapes, and mindful island living—tailored for solo travelers, small groups, and corporate retreats.',
      features: [
        { title: 'Local Cultural Immersion', desc: 'Hands-on activities celebrating Balinese traditions, arts, and daily wisdom.' },
        { title: 'Nature Exploration', desc: 'Guided journeys through Bali’s tranquil green highlands and natural beauty.' },
        { title: 'Relaxation & Wellness', desc: 'Restorative wellness sessions designed to renew body and mind.' },
        { title: 'Tailored Retreat Programs', desc: 'Customizable itineraries for creative communities, schools, or executive teams.' },
      ],
      workflow: ['Choose Experience Theme', 'Custom Itinerary', 'Stay & Hosting', 'Culture & Nature Immersion', 'Unforgettable Story'],
      audience: 'International travelers seeking authentic Bali, creative groups, and corporate retreats.',
    },
    {
      ...window.B3P_DATA.products[7],
      subtitle: 'Modern Farming, Hydroponics & Agrotourism',
      category: 'Agriculture',
      shortDesc: 'Modern horticulture and hydroponic farm delivering fresh produce and hands-on agricultural education.',
      about:
        'Dika Devi Farm is part of the Bintang Bali Agro ecosystem producing clean, fresh organic and hydroponic vegetables, local fruits, quality seedlings, processed farm goods, and educational agrotourism experiences in Bali.',
      features: [
        { title: 'Fresh Vegetables & Fruits', desc: 'Clean, healthy organic and hydroponic harvests grown with precision care.' },
        { title: 'Quality Seedlings', desc: 'Healthy horticultural seedlings supporting local growers and home gardeners.' },
        { title: 'Value-Added Farm Goods', desc: 'Curated processed agricultural products highlighting local harvests.' },
        { title: 'Agrotourism & Internships', desc: 'Educational farm tours, hydroponics workshops, and university field training.' },
      ],
      workflow: ['Modern Cultivation', 'Sensor & Nutrient Care', 'Controlled Harvest', 'Quality Sorting', 'Distribution & Tours'],
      audience: 'Households, Bali hotels & restaurants, schools, students, and local food partners.',
    },
  ],
};

// Pengelola bahasa aktif + jembatan Google Translate untuk 10 bahasa wisatawan asing
window.B3P_I18N = (function () {
  const STORAGE_KEY = 'b3p_lang';
  let currentLang = 'id';
  let gtLoaded = false;
  let gtLoading = false;
  let pendingGtLang = null;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && window.B3P_LANGS.some((l) => l.code === saved)) {
      currentLang = saved;
    }
  } catch (_) { }

  function getLangMeta(code) {
    return window.B3P_LANGS.find((l) => l.code === code) || window.B3P_LANGS[0];
  }

  function isNative(code) {
    return code === 'id' || code === 'en';
  }

  function getBaseLang() {
    return currentLang === 'id' ? 'id' : 'en';
  }

  function t(key) {
    const base = getBaseLang();
    return (window.B3P_UI[base] && window.B3P_UI[base][key]) || window.B3P_UI.id[key] || key;
  }

  function getData() {
    return getBaseLang() === 'id' ? window.B3P_DATA : window.B3P_DATA_EN;
  }

  function setGoogTransCookie(val) {
    const domain = window.location.hostname;
    if (!val) {
      document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      if (domain) {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${domain};`;
      }
    } else {
      document.cookie = `googtrans=${val}; path=/;`;
      if (domain && domain !== 'localhost') {
        document.cookie = `googtrans=${val}; path=/; domain=.${domain};`;
      }
    }
  }

  function showToast(msg) {
    let el = document.getElementById('b3pToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'b3pToast';
      el.className = 'lang-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 3800);
  }

  function triggerGoogleCombo(targetLang, retries = 18) {
    const combo = document.querySelector('.goog-te-combo');
    if (combo) {
      if (combo.value !== targetLang) {
        combo.value = targetLang;
        combo.dispatchEvent(new Event('change'));
      }
      return true;
    }
    if (retries > 0) {
      setTimeout(() => triggerGoogleCombo(targetLang, retries - 1), 250);
    }
    return false;
  }

  function ensureGoogleTranslate(targetLang) {
    if (!navigator.onLine) {
      showToast(window.B3P_UI.en.langOfflineToast);
      return;
    }
    pendingGtLang = targetLang;
    setGoogTransCookie(`/en/${targetLang}`);

    if (gtLoaded) {
      triggerGoogleCombo(targetLang);
      return;
    }

    if (gtLoading) return;
    gtLoading = true;

    window.googleTranslateElementInit = function () {
      if (!window.google || !window.google.translate) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'ja,zh-CN,ko,fr,de,es,ru,nl,it,ar',
          autoDisplay: false,
        },
        'google_translate_element'
      );
      gtLoaded = true;
      gtLoading = false;
      if (pendingGtLang) {
        setTimeout(() => triggerGoogleCombo(pendingGtLang), 350);
      }
    };

    const s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.async = true;
    s.onerror = function () {
      gtLoading = false;
      showToast(window.B3P_UI.en.langOfflineToast);
    };
    document.head.appendChild(s);
  }

  function resetGoogleTranslate() {
    pendingGtLang = null;
    setGoogTransCookie('');
    const combo = document.querySelector('.goog-te-combo');
    if (combo && combo.value) {
      combo.value = '';
      combo.dispatchEvent(new Event('change'));
    }
    document.documentElement.classList.remove('translated-ltr', 'translated-rtl');
  }

  function setLanguage(code, onAfterChange) {
    const meta = getLangMeta(code);
    const prevWasExternal = !isNative(currentLang);
    currentLang = meta.code;

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) { }

    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.code === 'ar' ? 'rtl' : 'ltr';

    if (isNative(currentLang)) {
      resetGoogleTranslate();
      if (onAfterChange) onAfterChange();
      // Jika sebelumnya memakai Google Translate, reload ringan membersihkan span terjemahan lama
      if (prevWasExternal && gtLoaded) {
        window.location.reload();
        return;
      }
    } else {
      if (onAfterChange) onAfterChange();
      ensureGoogleTranslate(currentLang);
    }
  }

  function reapplyIfExternal() {
    if (!isNative(currentLang)) {
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
      ensureGoogleTranslate(currentLang);
    }
  }

  return {
    getLang: () => currentLang,
    getMeta: () => getLangMeta(currentLang),
    getBaseLang,
    isNative: () => isNative(currentLang),
    t,
    getData,
    setLanguage,
    reapplyIfExternal,
  };
})();
