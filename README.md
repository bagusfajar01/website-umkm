# Website Profil UMKM - Kopi Nusa

Website statis untuk memperkenalkan profil, katalog produk, galeri, dan informasi kontak UMKM Kopi Nusa (Pekalongan). Proyek ini dikembangkan sebagai proyek akhir mata kuliah Pemrograman Web 1 - A menggunakan HTML semantik, CSS responsif, Bootstrap 5, dan JavaScript.


## Fitur

- Lima halaman utama: Beranda (`index.html`), Tentang (`tentang.html`), Produk (`produk.html`), Galeri (`galeri.html`), dan Kontak (`kontak.html`).
- HTML semantik dan dukungan navigasi keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`).
- Tampilan responsif dengan CSS custom properties dan integrasi selektif Bootstrap 5 (grid, card, badge, dan FAQ accordion).
- Katalog produk dinamis menggunakan Fetch API dari `data/products.json` dengan status loading, success, empty, error, serta filter kategori (`Semua`, `Kopi`, `Bundling`, `Aksesori`).
- Validasi form kontak sisi frontend (simulasi preview, tidak mengirim data ke server) serta penyimpanan preferensi kontak dan newsletter menggunakan `localStorage`.


## Struktur Folder

- `index.html` — Halaman beranda
- `tentang.html` — Profil UMKM Kopi Nusa
- `produk.html` — Katalog produk, daftar harga, dan FAQ accordion
- `galeri.html` — Galeri foto produk dan proses seduh
- `kontak.html` — Form kontak, validasi, dan preferensi lokal
- `css/`
  - `style.css` — Stylesheet utama dan custom properties
- `js/`
  - `app.js` — Data dan fungsi dasar katalog produk
  - `catalog-api.js` — Fetch API, render kartu produk, produk unggulan, dan filter kategori
  - `form.js` — Validasi form kontak dan preferensi lokal
  - `newsletter.js` — Preferensi newsletter dengan `localStorage`
  - `script.js` — Interaksi navigasi/umum
- `data/`
  - `products.json` — Data katalog produk
- `assets/`
  - `images/` — Asset gambar produk dan galeri
  - `audio/` — Folder asset audio


## Cara Menjalankan

1. Buka folder proyek `website-umkm` di Visual Studio Code.
2. Jalankan menggunakan ekstensi **Live Server** (atau server statis lokal lainnya agar Fetch API dapat memuat `data/products.json`).
3. Buka `index.html` melalui browser.


## Live URL

https://bagusfajar01.github.io/website-umkm/


## Catatan Quality Assurance

- **Console:** Bersih, tidak ada error maupun warning dari kode proyek.
- **Network:** HTML, CSS, JavaScript, Bootstrap CDN, gambar, dan `data/products.json` termuat dengan status `200`.
- **Application (`localStorage`):** Menyimpan preferensi non-sensitif (`kopi-nusa-preferensi-kontak`) dan tombol hapus preferensi berfungsi.
- **HTML & CSS Validator:** 0 error pada kelima halaman HTML dan `css/style.css`.
- **Keyboard & Responsive:** Navigasi keyboard berfungsi dengan indikator fokus terlihat; tampilan responsif di mobile, tablet, dan desktop.
- **Lighthouse:** Performance 99, Accessibility 100, Best Practices 96, SEO 100 (naik dari 91 setelah menambahkan `<meta name="description">` pada lima halaman HTML). Isu yang belum diperbaiki: `favicon.ico` 404 pada Best Practices karena file ikon brand belum disiapkan dan tidak mengganggu fungsi utama website.