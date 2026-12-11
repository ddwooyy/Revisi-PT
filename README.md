# Website PT Bintang Bali Bina Persada (PT B3P)

Website profil perusahaan, unit usaha, katalog produk/solusi, multibahasa, dan formulir kontak terintegrasi WhatsApp untuk **PT Bintang Bali Bina Persada (B3P)**.

## Struktur Folder
- `index.html` — Kerangka utama (header, navigasi, modal pencarian, modal detail produk, footer)
- `css/styles.css` — Seluruh tampilan, palet warna korporat, dan layout responsif
- `js/data.js` — Pusat data konten perusahaan, 4 unit usaha, 8 produk, dan nomor WhatsApp tujuan
- `js/i18n.js` — Kamus multibahasa (ID, EN, dan 10 bahasa wisatawan internasional)
- `js/app.js` — Pengatur halaman (routing), filter katalog, pencarian cepat, dan pengalihan form ke WhatsApp
- `assets/` — Seluruh logo dan foto lokal yang sudah dioptimalkan

## Cara Membuka & Menjalankan di Visual Studio Code
1. Buka **Visual Studio Code**.
2. Pilih menu **File → Open Folder...** lalu pilih folder proyek `contoh revisi b3p`.
3. Pasang ekstensi **Live Server** (oleh *Ritwick Dey*) dari tab **Extensions** (`Cmd + Shift + X`), lalu klik tombol **Go Live** di pojok kanan bawah VS Code (atau klik kanan `index.html` → **Open with Live Server**).
4. Alternatif tanpa ekstensi: buka **Terminal** di VS Code (`Ctrl + \``), lalu jalankan:
   ```bash
   python3 -m http.server 5500
   ```
   kemudian buka `http://localhost:5500` di browser.

## Cara Edit Konten dengan Cepat
- Ubah teks profil, unit usaha, produk, email, atau nomor WhatsApp di `js/data.js`.
- Ubah warna, font, atau jarak tampilan di `css/styles.css`.
- Setelah selesai mengedit, Anda bisa langsung commit & push ke GitHub melalui tab **Source Control** (`Ctrl + Shift + G`) di VS Code.
