# ARSITEKTUR TEKNIS: LAPOR KERUSAKAN JALAN SIDOARJO
## Dokumentasi Arsitektur Sistem Web Statis (Workshop Desain Web - PENS 2026)

---

## 1. Ikhtisar Arsitektur (Architectural Overview)

Sistem ini dibangun mengusung arsitektur **Modern Vanilla Jamstack (Client-Side Static Web)**. Arsitektur ini dipilih secara sengaja untuk memenuhi kriteria ketat silabus mata kuliah *Workshop Desain Web* Politeknik Elektronika Negeri Surabaya (PENS) sekaligus mempraktikkan filosofi *The Smallest Complete Solution* (`.agents/skills/ponytail`) dan performa tinggi 60 FPS (`.agents/skills/premium-frontend-ui`).

### Karakteristik Utama Arsitektur:
- **Zero-Build Overhead**: Tidak memerlukan proses *bundling* kompleks (Webpack, Vite, atau Babel) sehingga kode dapat dijalankan langsung di browser mana pun dan di-*deploy* instan ke GitHub Pages.
- **Client-Side State Persistence**: Menggunakan perpaduan berkas JSON statis lokal dan Web Storage API (`localStorage`) untuk menyimpan dan menampilkan data laporan secara persisten di browser pengguna.
- **Progressive DOM Handling**: Memanfaatkan jQuery 3.7+ dengan pola *event delegation* (`$(document).on(...)`) untuk memastikan interaktivitas dinamis pada elemen yang dirender secara asinkron.
- **Strict Separation of Concerns**: Pemisahan tegas antara struktur semantik (`index.html`), aturan tampilan berorientasi token (`styles.css`), serta logika interaktif dan manipulasi data (`app.js`).

---

## 2. Struktur Direktori & Hierarki Berkas

Mengembangkan struktur berkas yang tercantum pada Bab 3.2 dokumen laporan praktikum menjadi tata letak produksi yang rapi dan terukur:

```
/home/nubi/tugas/tugas-web-akhir/
├── index.html                   # Dokumen utama berisi seluruh struktur semantik halaman
├── styles.css                   # Stylesheet modular (Token CSS, reset, layout, komponen, responsif)
├── app.js                       # Logika controller aplikasi, event listener, dan DOM manipulation
├── data/                        # Penyimpanan data awal berbasis JSON
│   ├── damage-types.json        # Katalog master jenis-jenis kerusakan jalan
│   ├── reports.json             # Data awal laporan kerusakan jalan di Sidoarjo
│   └── users.json               # Data mock pengguna/petugas (sesuai template laporan)
├── assets/                      # Aset multimedia teroptimasi
│   ├── images/                  # Foto dokumentasi kerusakan jalan (web-optimized)
│   │   ├── pothole.webp         # Contoh kerusakan: Jalan berlubang
│   │   ├── crack.webp           # Contoh kerusakan: Aspal retak buaya
│   │   └── subsidence.webp      # Contoh kerusakan: Jalan amblas / bergelombang
│   └── icons/                   # Ikon SVG inline monokromatis bergeometri tajam
├── .agents/                     # Konfigurasi skill kecerdasan buatan proyek
├── DESIGN_SYSTEM.md             # Panduan token warna, geometri 0px, dan tipografi
├── ARCHITECTURE.md              # Dokumen arsitektur teknis ini
├── PRODUCT.md                   # Dokumen spesifikasi kebutuhan produk & user journey
├── AGENTS.md                    # Pedoman kerja dan SOP agen AI dalam proyek ini
├── README.md                    # Dokumentasi utama proyek dan panduan deployment
└── skills-lock.json             # Manifest integrasi skills
```

---

## 3. Aliran Data & Manajemen Status (Data Flow & State)

```mermaid
flowchart TD
    A["Inisialisasi Halaman (DOM Ready)"] --> B["Muat data awal via Fetch / $.getJSON()"]
    B --> C["Cek status localStorage 'sidoarjo_road_reports'"]
    C -->|Kosong| D["Inisialisasi localStorage dari data/reports.json"]
    C -->|Ada Data| E["Gunakan data dari localStorage"]
    D --> F["Render Katalog Kerusakan & Riwayat Laporan"]
    E --> F
    
    G["Pengguna Mengisi Formulir #report-form"] --> H["Validasi Input & Foto (Client-Side)"]
    H -->|Valid| I["Generate ID Tiket Unik (SRW-XXXX) & Timestamp"]
    I --> J["Simpan Object Laporan Baru ke localStorage"]
    J --> K["Update Tampilan DOM secara Real-Time via jQuery"]
    K --> L["Tampilkan Toast/Modal Konfirmasi Keberhasilan"]
    H -->|Invalid| M["Tampilkan Indikator Galat Input yang Jelas"]
```

### 3.1 Skema Data (Data Schema)

#### A. Entitas Laporan Kerusakan Jalan (`Report`)
```json
{
  "id": "SRW-2026-001",
  "reporterName": "Fadhil Maulana",
  "contact": "081234567890",
  "location": {
    "street": "Jl. Raya Waru No. 45",
    "subdistrict": "Waru",
    "city": "Sidoarjo",
    "landmark": "Dekat Halte Bus Waru arah Surabaya"
  },
  "damageTypeId": "pothole",
  "damageSeverity": "Tinggi",
  "description": "Lubang berdiameter sekitar 50 cm dengan kedalaman 8 cm di lajur kiri, membahayakan pengendara roda dua terutama saat hujan.",
  "photoUrl": "assets/images/pothole.webp",
  "status": "Sedang Ditinjau",
  "createdAt": "2026-11-20T08:30:00Z",
  "updatedAt": "2026-11-20T10:15:00Z"
}
```

#### B. Entitas Jenis Kerusakan Jalan (`DamageType`)
```json
{
  "id": "pothole",
  "name": "Jalan Berlubang (Pothole)",
  "category": "Struktural",
  "riskLevel": "Sangat Berbahaya",
  "description": "Cekungan atau rongga pada lapisan permukaan aspal yang terbentuk akibat penetrasi air dan beban kendaraan berlebih.",
  "safetyWarning": "Pengendara motor diimbau mengurangi kecepatan dan menghindari genangan air yang menutupi lubang.",
  "thumbnail": "assets/images/pothole.webp"
}
```

---

## 4. Pola Implementasi JavaScript & jQuery

Sesuai arahan silabus Bab 2.4 dokumen PDF, manipulasi DOM menerapkan teknik *Event Delegation* dan penanganan asinkron yang bersih:

### 4.1 Event Delegation Pattern
Elemen laporan yang dimuat secara dinamis atau ditambahkan secara real-time didengarkan melalui induk kontainer untuk mencegah *memory leak* dan memastikan interaksi tetap aktif:

```javascript
// Contoh pola event delegation untuk filter kategori kerusakan
$(document).on('click', '.filter-btn', function(e) {
  e.preventDefault();
  const category = $(this).data('category');
  $('.filter-btn').removeClass('active');
  $(this).addClass('active');
  App.filterReports(category);
});

// Event delegation untuk membuka detail modal laporan
$(document).on('click', '.report-card', function(e) {
  const reportId = $(this).data('id');
  App.openReportDetail(reportId);
});
```

### 4.2 Modular Architecture (`app.js`)
Kode JavaScript diorganisasikan dalam modul tunggal terstruktur (Namespace Pattern) agar mudah dibaca dan diuji:
- `App.Config`: Konstanta penyimpanan, limit upload, dan endpoint file data.
- `App.State`: Status aktif (daftar laporan, filter yang dipilih, status form).
- `App.Data`: Modul pemuatan data (`fetchDamageTypes`, `loadReports`, `saveReport`).
- `App.UI`: Render fungsi DOM (`renderCatalog`, `renderReportsList`, `showNotification`, `toggleModal`).
- `App.Form`: Validasi masukan pengguna, pembacaan file foto via `FileReader` (Base64 data URL), dan reset formulir.

---

## 5. Strategi Responsivitas & Breakpoints

Website diwajibkan tampil optimal pada tiga form-factor utama sesuai kebutuhan Bab 3.4 dokumen tugas akhir:

```css
/* --- BREAKPOINT 1: Mobile (< 768px) --- */
/* Tampilan kolom tunggal, navigasi drawer/accordion, tombol sentuh minimal 44px */
@media (max-width: 767px) {
  .hero-grid { grid-template-columns: 1fr; }
  .catalog-grid { grid-template-columns: 1fr; }
  .navbar-links { display: none; } /* Dialihkan ke toggle menu */
}

/* --- BREAKPOINT 2: Tablet (768px - 1023px) --- */
/* Tata letak grid 2 kolom seimbang, padding kontainer proporsional */
@media (min-width: 768px) and (max-width: 1023px) {
  .hero-grid { grid-template-columns: 1fr 1fr; }
  .catalog-grid { grid-template-columns: repeat(2, 1fr); }
  .report-layout { grid-template-columns: 1fr; }
}

/* --- BREAKPOINT 3: Desktop (>= 1024px) --- */
/* Tampilan penuh editorial, multi-kolom asimetris, ruang baca lapang */
@media (min-width: 1024px) {
  .hero-grid { grid-template-columns: 1.2fr 0.8fr; }
  .catalog-grid { grid-template-columns: repeat(3, 1fr); }
  .report-layout { grid-template-columns: 1.1fr 0.9fr; }
}
```

---

## 6. Aksesibilitas, Keamanan & Kinerja

### 6.1 Aksesibilitas (a11y)
- Seluruh elemen interaktif (`<button>`, `<a>`, `<input>`) memiliki outline fokus yang kontras (`outline: 2px solid var(--border-dark)`) saat diakses menggunakan keyboard (`:focus-visible`).
- Elemen ikon dan gambar dilengkapi atribut `alt` deskriptif serta atribut `aria-label` yang relevan.
- Kontras warna teks memenuhi kriteria minimum WCAG 2.1 AA (rasio kontras > 4.5:1 untuk teks normal).

### 6.2 Keamanan Sisi Klien (Client-Side Sanitization)
- Mencegah serangan *Cross-Site Scripting (XSS)* saat merender data input pengguna dengan tidak menggunakan `.innerHTML` secara mentah. Teks pelapor dan deskripsi disanitasi atau diinjeksi via metode `.text()` dari jQuery.
- Validasi tipe file unggahan dibatasi secara ketat pada format gambar (`image/jpeg`, `image/png`, `image/webp`) dengan batas ukuran file maksimal 2 MB.

### 6.3 Metrik Performa (Lighthouse Target)
- **Performance**: 98 - 100 (Beban muat awal < 250 KB tanpa framework berat).
- **Accessibility**: 100.
- **Best Practices**: 100.
- **SEO**: 100.

---

## 7. Strategi Deployment (GitHub Pages)

Sistem dirancang siap *deploy* langsung ke GitHub Pages sesuai panduan Bab 3.5 dokumen praktikum:
1. Kode disimpan pada branch utama (`main`).
2. Konfigurasi publikasi GitHub:
   - Sumber: *Deploy from a branch*
   - Branch: `main`
   - Direktori: `/ (root)`
3. Path seluruh aset (`href` dan `src`) menggunakan jalur relatif (`./styles.css`, `./assets/...`) agar kompatibel dengan sub-path GitHub Pages (`https://<username>.github.io/<repo-name>/`).
