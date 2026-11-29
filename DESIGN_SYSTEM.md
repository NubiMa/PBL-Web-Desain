# DESIGN SYSTEM: LAPOR KERUSAKAN JALAN SIDOARJO (REVISI v3 - MINICOM MODERN MINIMALIST)
## Sistem Desain & Panduan Antarmuka (Workshop Desain Web - PENS 2026)

---

## 1. Filosofi & Identitas Visual

Sistem desain ini dirancang khusus untuk platform **Pelaporan dan Informasi Kerusakan Jalan di Wilayah Sidoarjo**, sebuah inisiatif *civic-tech* berbasis web yang mengedepankan kemudahan pelaporan, transparansi data infrastruktur publik, dan pengalaman visual yang elegan, ramah, serta tidak kaku (*Modern Minimalist & Soft UI Evolution*).

### 1.1 Arah Estetika: Scandinavian / Organic Modern Minimalism (Minicom Style)
Mengadopsi prinsip desain dari referensi *Minicom Store*, dipadukan dengan standar mutu dari 4 skill repositori (`frontend-design`, `premium-frontend-ui`, `ui-ux-pro-max`, `ponytail`):
- **Fluid Capsule Navigation**: Navbar berbentuk kapsul melayang (*floating pill*) dengan sentuhan *frosted glass* (`backdrop-filter: blur(16px)`), memberikan ruang bernapas yang lapang dan tidak memotong bagian atas layar secara kaku.
- **Soft Geometric Radius**: Menghilangkan kekakuan sudut 0px brutalist dengan menerapkan hierarki lengkungan terukur:
  - Tombol, badge, pill search, dan tag status: `border-radius: 9999px` (Full Pill).
  - Kartu katalog, kartu laporan, dan kontainer form: `border-radius: 16px - 20px` (Soft Curved Corners).
  - Bidang isian form (input, textarea, select): `border-radius: 10px`.
- **Clean Airy Canvas & Multi-Layer Depth**: Latar belakang bernuansa *off-white* bersih (`#F8F9FA` dan `#FFFFFF`), dipadukan dengan bayangan difusi lembut (*soft ambient shadows*) dan garis batas subtil (`1px solid #E2E8F0`), menjauhi bayangan tebal offset brutalist.
- **Editorial & Clean Typography**: Kolaborasi harmonis antara *DM Serif Display* (judul display aksen hero) dan *Plus Jakarta Sans* (antarmuka, teks isi, dan tombol aksi).

---

## 2. Token Warna (Modern Minimalist Palette)

Sistem warna memadukan kanvas bersih netral dengan tipografi Slate Navy yang tegas dan aksen fungsional terarah:

```css
:root {
  /* --- Canvas & Surfaces --- */
  --bg-canvas:      #F8F9FA;   /* Latar utama halaman: sejuk, lapang, bersih */
  --bg-surface:     #FFFFFF;   /* Latar kartu data, formulir, dan modal pop-up */
  --bg-muted:       #F1F5F9;   /* Latar sekunder: dropzone upload, info box, filter non-aktif */
  --bg-dark:        #0F172A;   /* Slate Navy Gelap: tombol utama, footer, teks kontras tinggi */
  
  /* --- Typography Colors --- */
  --text-main:      #0F172A;   /* Heading, label formulir, teks bacaan utama (WCAG AAA) */
  --text-muted:     #64748B;   /* Subjudul, meta info, teks panduan, label sekunder */
  --text-subtle:    #94A3B8;   /* Placeholder, garis halus dekoratif, caption kecil */
  --text-on-dark:   #FFFFFF;   /* Teks di atas latar gelap */

  /* --- Borders & Hairlines --- */
  --border-subtle:  #E2E8F0;   /* Garis batas kartu halus dan pemisah konten */
  --border-focus:   #0F172A;   /* Ring fokus keyboard dan input aktif */

  /* --- Functional & Status Accents --- */
  --accent-warm:    #F59E0B;   /* Amber warm: Aksen perhatian & badge urgensi sedang (Minicom style) */
  --state-error:    #DC2626;   /* Merah tegas: Peringatan form error dan bahaya tinggi */
  --state-success:  #16A34A;   /* Hijau: Penanganan selesai / tuntas */
  --state-review:   #0284C7;   /* Biru: Sedang ditinjau dinas terkait */

  /* --- Border Radius Scale --- */
  --radius-xs:      6px;
  --radius-sm:      10px;      /* Input fields, nested tags */
  --radius-md:      14px;      /* Feature cards, dropzone */
  --radius-lg:      18px;      /* Primary cards, form container, modal */
  --radius-full:    9999px;    /* Floating navbar, badges, buttons, search pill */

  /* --- Soft Multi-Layer Shadows --- */
  --shadow-sm:      0 2px 8px -1px rgba(15, 23, 42, 0.05), 0 1px 3px -1px rgba(15, 23, 42, 0.03);
  --shadow-md:      0 10px 25px -4px rgba(15, 23, 42, 0.06), 0 4px 10px -3px rgba(15, 23, 42, 0.03);
  --shadow-lg:      0 20px 35px -8px rgba(15, 23, 42, 0.08), 0 8px 16px -4px rgba(15, 23, 42, 0.04);
  --shadow-float:   0 12px 32px 0 rgba(15, 23, 42, 0.08);
}
```

---

## 3. Tipografi & Skala Ukuran (Fluid Scale)

- **Display Serif**: `DM Serif Display` — aksen kata kunci hero dan identitas brand.
- **Primary Sans**: `Plus Jakarta Sans` — seluruh elemen UI, navigasi, form, dan kartu informasi.

```css
:root {
  --fs-hero:  clamp(2.75rem, 5.5vw + 0.5rem, 5.25rem);
  --fs-h2:    clamp(1.75rem, 2.5vw + 0.4rem, 2.5rem);
  --fs-h3:    clamp(1.1rem, 1.2vw + 0.2rem, 1.35rem);
  --fs-body:  clamp(0.95rem, 0.2vw + 0.9rem, 1.05rem);
  --fs-sm:    0.875rem;
  --fs-xs:    0.75rem;
}
```

---

## 4. Spesifikasi Komponen Inti (Minicom Style)

### 4.1 Floating Capsule Navbar (`.site-header`)
- **Penempatan**: Melayang dengan jarak `16px` dari tepi atas viewport, lebar maksimal `1160px`, margin horizontal otomatis.
- **Visual**: Kapsul melengkung penuh (`border-radius: 9999px`), latar putih semi-transparan (`background: rgba(255, 255, 255, 0.92)`), `backdrop-filter: blur(16px)`, border `1px solid rgba(226, 232, 240, 0.8)`, dan bayangan lembut `--shadow-float`.
- **Elemen Internal**:
  - Logo civic brand di sisi kiri.
  - Quick Search pill di bagian tengah (`border-radius: 9999px`, latar `#F1F5F9`).
  - Menu navigasi links berbobot 600.
  - Tombol CTA pill "Lapor Sekarang" berlatar gelap solid dengan transisi hover halus.

### 4.2 Hero Section
- Format full-bleed dengan foto kondisi jalan berkualitas tinggi bergradien navy-slate lembut di atasnya.
- Penanda civic pill: `Wilayah Tanggap Sidoarjo` dengan titik hijau aktif.
- Tombol aksi utama pill berlatar putih solid dan tombol sekunder pill berbingkai tipis semi-transparan.
- Ticker bar metrik berbentuk kartu kaca melayang dengan metrik informatif (18 Kecamatan, Laporan Tercatat, Akses Terbuka, Layanan Gratis).

### 4.3 Feature Strip (Bagaimana Ini Bekerja)
- Disusun dalam 4 kartu modular putih melayang dengan `border-radius: 16px`, bayangan halus `--shadow-sm`, ikon berlatar lingkaran lembut, dan judul informatif.

### 4.4 Kartu Katalog Kerusakan & Laporan Warga
- **Foto Dominan**: Rasio 4:3 dengan sudut melengkung `14px` di dalam frame kartu `18px`.
- **Floating Badge**: Status bahaya/proses berbentuk pill `9999px` di sudut kanan atas foto.
- **Bilah Info Ringkas**: Panel putih bersih yang memuat nama jalan, kecamatan, tanggal, nama pelapor, dan tombol aksi "Lihat Detail" pill.

### 4.5 Formulir Pelaporan Modern
- Wadah formulir berbentuk kartu putih lapang (`border-radius: 20px`, `--shadow-md`).
- Input teks, select, dan textarea memiliki `border-radius: 10px`, latar `#FFFFFF`, dan transisi fokus ring yang nyaman.
- Area unggah foto (*dropzone*) menggunakan garis putus-putus halus dengan `border-radius: 14px`.

### 4.6 Modal Detail Pop-up
- Kotak dialog dengan `border-radius: 20px`, header bersih, pratinjau foto melengkung `12px`, dan tombol dismiss pill.

---

## 5. Aksesibilitas & Performa Motion

- **Transisi 60fps**: Hanya memodifikasi `transform` dan `opacity` untuk menghindari layout reflow.
- **Accessible Hover**: Efek hover dibungkus dalam `@media (hover: hover) and (pointer: fine)`.
- **Reduced Motion**: Otomatis menonaktifkan seluruh animasi dan transisi ketika pengguna menyetel preferensi `prefers-reduced-motion: reduce`.
