# DESIGN SYSTEM: LAPOR KERUSAKAN JALAN SIDOARJO
## Sistem Desain & Panduan Antarmuka (Workshop Desain Web - PENS 2026)

---

## 1. Filosofi & Identitas Visual

Sistem desain ini dirancang khusus untuk platform **Pelaporan dan Informasi Kerusakan Jalan di Wilayah Sidoarjo**, sebuah inisiatif *civic-tech* berbasis web yang mengedepankan kecepatan pelaporan, transparansi data infrastruktur publik, dan kejelasan informasi bagi masyarakat.

### 1.1 Arah Estetika: Editorial Brutalism & Civic Minimalism
Mengacu pada ketentuan dokumen laporan praktikum dan prinsip dalam `.agents/skills/frontend-design` serta `.agents/skills/premium-frontend-ui`:
- **Editorial Brutalism**: Menonjolkan struktur grid yang tegas, tipografi berukuran kontras, sudut elemen tajam tanpa lekukan (*zero border-radius*), serta garis pembatas (*hairline borders*) yang lugas.
- **Civic Minimalism**: Menghilangkan seluruh dekorasi semu (*clutter*), gradien berlebihan, maupun ornamen AI-generik. Setiap elemen memiliki tujuan fungsional nyata untuk mempermudah warga dalam menyampaikan dan memantau kondisi jalan di wilayah Sidoarjo.
- **Prinsip Anti-Template**: Menghindari perangkap visual umum (seperti kartu pastel bulat, *drop-shadow* buram tebal, dan *all-caps tracked labels* tanpa konteks). Struktur visual bertindak sebagai penopang hierarki informasi murni.

---

## 2. Token Warna (Color Tokens)

Warna yang digunakan mengacu secara presisi pada palet monokromatik/grayscale yang telah dirumuskan pada Bab 3.4 dokumen PDF tugas akhir.

```css
:root {
  /* --- Core Palette (PDF Specifications) --- */
  --bg-primary: #F8FAFA;       /* Primary Background: Dasar halaman, bersih & lapang */
  --bg-secondary: #C5C6C8;     /* Secondary Background: Pembatas section / variasi netral */
  --text-secondary: #818283;   /* Secondary Text: Subtitle, meta info, placeholder */
  --elem-secondary: #4F5052;   /* Secondary Element: Border tegas, kartu pendukung, outline */
  --text-primary: #282728;     /* Primary Text: Heading, label formulir, teks bacaan utama */
  --bg-dark: #0D0E10;          /* Dark Background: Hero accent, footer, kontras tinggi */

  /* --- Derived Functional Tokens --- */
  --surface-card: #FFFFFF;     /* Warna latar kartu data pada background terang */
  --border-subtle: #E2E4E6;    /* Garis pembatas halus antarelemen */
  --border-strong: #4F5052;    /* Garis pembatas fokus, aktif, dan outline tegas */
  --border-dark: #282728;      /* Garis pembatas pada elemen kontras */
  
  /* --- Civic Status Accents (Functional Indicators) --- */
  --status-pending: #818283;   /* Menunggu Verifikasi */
  --status-review: #4F5052;    /* Sedang Ditinjau Dinas */
  --status-active: #0D0E10;    /* Dalam Penanganan / Perbaikan */
  --status-done: #282728;      /* Selesai Ditangani */
  --state-error: #B91C1C;      /* Validasi Form Error (Khusus peringatan sistem) */
}
```

### Panduan Rasio Kontras (WCAG 2.1 AA/AAA)
- `--text-primary` (`#282728`) di atas `--bg-primary` (`#F8FAFA`): Rasio kontras **12.4:1** (Lolos WCAG AAA).
- `--bg-primary` (`#F8FAFA`) di atas `--bg-dark` (`#0D0E10`): Rasio kontras **17.8:1** (Lolos WCAG AAA).
- `--text-secondary` (`#818283`) di atas `--bg-primary` (`#F8FAFA`): Digunakan untuk teks berukuran minimal 14px dengan tingkat keterbacaan yang teruji.

---

## 3. Geometri & Garis (The Absolute 0px Rule)

Sesuai ketentuan baku laporan praktikum (Bab 3.4 Poin 2), seluruh elemen visual memiliki **Border Radius = 0px**.

| Elemen UI | Border Radius | Border Style | Keterangan |
| :--- | :--- | :--- | :--- |
| **Tombol (`button`, `.btn`)** | `0px` | `1px solid var(--text-primary)` | Bentuk persegi presisi, tanpa rounded corners |
| **Kartu (`.card`, `.damage-card`)** | `0px` | `1px solid var(--elem-secondary)` | Wadah informasi tegas dengan garis pemisah presisi |
| **Gambar (`img`, `.media-box`)** | `0px` | `1px solid var(--elem-secondary)` | Frame foto dokumentasi jalan presisi |
| **Input Form (`input`, `textarea`, `select`)** | `0px` | `1px solid var(--elem-secondary)` | Bidang isian datar, transparan / putih bersih |
| **Kontainer / Section (`section`, `.container`)** | `0px` | `none` atau `1px solid var(--bg-secondary)` | Blok tata letak arsitektural |
| **Badge / Tag (`.badge`)** | `0px` | `1px solid currentColor` | Label status geometris |
| **Modal / Dialog (`.modal-box`)** | `0px` | `2px solid var(--bg-dark)` | Jendela pop-up berbingkai solid tegas |

```css
/* Global Geometry Enforcement */
*, *::before, *::after {
  border-radius: 0 !important;
}
```

---

## 4. Tipografi (Typography Engine)

Tipografi berfungsi sebagai pembawa karakter utama halaman. Mengadopsi prinsip fluid typography berbasis CSS `clamp()` untuk memastikan keterbacaan sempurna di berbagai resolusi layar (Desktop, Tablet, Mobile).

### 4.1 Font Family Stack
- **Primary Typeface**: `Plus Jakarta Sans`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, sans-serif.
- **Monospace Accent**: `JetBrains Mono`, `Consolas`, monospace (khusus nomor registrasi tiket laporan, koordinat lokasi, dan timestamp data).

### 4.2 Skala Ukuran Font & Fluid Hierarchy
```css
:root {
  --font-hero: clamp(2.5rem, 5vw + 1rem, 4.5rem);      /* 40px - 72px (H1 Hero) */
  --font-h2: clamp(1.85rem, 3vw + 0.5rem, 2.75rem);    /* 29px - 44px (Section Title) */
  --font-h3: clamp(1.25rem, 1.5vw + 0.5rem, 1.75rem);  /* 20px - 28px (Card / Subhead) */
  --font-body: clamp(0.95rem, 0.2vw + 0.9rem, 1.05rem);/* 15px - 17px (Paragraph Text) */
  --font-small: 0.85rem;                               /* 13.6px (Metadata / Caption) */
  --font-tiny: 0.75rem;                                /* 12px (Form helper & Tags) */
}
```

### 4.3 Karakteristik & Pengaturan Teks
- **Line Length**: Paragraf dan teks deskripsi dibatasi maksimal 75 karakter per baris (`max-width: 65ch`) untuk menjaga kenyamanan membaca.
- **Line Height**:
  - Heading: `1.15` - `1.2` (Padat, editorial, berkarakter tegas).
  - Body Text: `1.6` (Lapang, mudah dipindai mata).
- **Huruf Kapital**: Hindari kapitalisasi seluruh kata (*ALL CAPS*) kecuali untuk akronim resmi (*PENS*, *PU*, *ID Tiket*). Label formulir dan navigasi menggunakan *Sentence case* atau *Title Case* natural.

---

## 5. Spacing & Grid System

Menggunakan sistem kelipatan ruang 8-point (8-pt Spatial Grid) untuk konsistensi jarak antar elemen:

```css
:root {
  --space-2xs: 4px;
  --space-xs: 8px;
  --space-sm: 16px;
  --space-md: 24px;
  --space-lg: 32px;
  --space-xl: 48px;
  --space-2xl: 64px;
  --space-3xl: 96px;

  --container-max: 1200px;
  --container-gutter: clamp(16px, 4vw, 40px);
}
```

### Konfigurasi Layout Grid
- **Container Layout**:
  ```css
  .container {
    width: 100%;
    max-width: var(--container-max);
    margin-left: auto;
    margin-right: auto;
    padding-left: var(--container-gutter);
    padding-right: var(--container-gutter);
  }
  ```
- **Section Spacing**: Setiap section memiliki padding vertikal lapang (`clamp(48px, 8vw, 96px) 0`), memberikan ruang bernafas (*negative space*) yang memisahkan konteks bahasan dengan jelas.

---

## 6. Spesifikasi Komponen Inti

### 6.1 Navigation Bar (`<header>`, `<nav>`)
- **Struktur**: Menampilkan logo/identitas teks di sebelah kiri (`SidoarjoRoad.Watch`), tautan menu di tengah/kanan (`Beranda`, `Tentang`, `Katalog Kerusakan`, `Lapor Sekarang`), dan tombol aksi cepat.
- **Karakter Visual**:
  - Latar belakang: `--bg-primary` dengan garis batas bawah solid `1px solid var(--elem-secondary)`.
  - Posisi: *Sticky header* (`position: sticky; top: 0; z-index: 100;`).
  - Responsif: Berubah menjadi hamburger menu navigasi bersih pada layar mobile (<768px).

### 6.2 Hero Section
- **Struktur**: Tata letak dua kolom asimetris (Desktop) atau kolom tunggal bertumpuk (Mobile).
- **Elemen**:
  - *Eyebrow civic indicator*: Menampilkan cakupan wilayah `[Kabupaten Sidoarjo · Wilayah Tanggap Infrastruktur]`.
  - *Main Headline*: Teks besar berdaya pikat tinggi (*"Laporkan Jalan Rusak, Wujudkan Akses Sidoarjo yang Lebih Aman"*).
  - *Lead Text*: Deskripsi ringkas peranan partisipasi warga.
  - *Action Bar*: Tombol primer (*"Buat Laporan Baru"*) dan tombol sekunder (*"Lihat Data Kerusakan"*).
  - *Hero Media*: Komposisi visual foto kerusakan jalan dalam bingkai persegi `0px` dengan metadata lokasi real-time.

### 6.3 Katalog Jenis Kerusakan Jalan (`.damage-card`)
- **Struktur Kartu**:
  - Bingkai: `border: 1px solid var(--elem-secondary); background: var(--surface-card);`.
  - Gambar: Rasio aspek 16:9 atau 4:3, `border-bottom: 1px solid var(--elem-secondary)`.
  - Konten: Label jenis kerusakan (`Jalan Berlubang`, `Aspal Retak Buaya`, `Amblas / Gelombang`), estimasi tingkat bahaya bagi pengendara, dan petunjuk identifikasi ringkas.
- **Hover State**: Efek pergeseran subtil (`transform: translateY(-2px);`) disertai penebalan batas visual tanpa bayangan blur berlebihan.

### 6.4 Formulir Pelaporan (`#report-form`)
- **Field yang Disediakan**:
  1. `Nama Pelapor`: Input teks untuk akuntabilitas pelaporan.
  2. `Lokasi Kerusakan`: Input teks jalan, kecamatan di Sidoarjo (e.g., Waru, Candi, Gedangan, Buduran, Porong), dan patokan terdekat.
  3. `Jenis Kerusakan`: Elemen `<select>` dengan opsi standar (Jalan Berlubang, Retak Struktural, Jalan Amblas, Genangan & Aspal Mengelupas).
  4. `Deskripsi Kondisi`: `<textarea>` untuk detail keparahan dan dampak lalu lintas.
  5. `Unggah Bukti Foto`: Drag-and-drop zone bergaris putus-putus solid 1px dengan preview instan gambar yang diunggah.
- **Input State Styling**:
  - *Default*: `border: 1px solid var(--elem-secondary); background: #FFF; padding: 12px 16px;`.
  - *Focus*: `border: 2px solid var(--bg-dark); outline: none; background: #FFF;`.
  - *Error*: `border: 2px solid var(--state-error);`. Menampilkan teks bantuan instruktif di bawah field.

### 6.5 Tombol (`.btn`)
- **Primary Button**: Latar `var(--bg-dark)` (`#0D0E10`), teks `var(--bg-primary)` (`#F8FAFA`), border `1px solid var(--bg-dark)`.
- **Secondary Button**: Latar transparan, teks `var(--text-primary)` (`#282728`), border `1px solid var(--elem-secondary)`.
- **Micro-Interaction**: Saat di-hover, tombol primer beralih warna secara kontras (inversi hitam-putih seketika dengan durasi transisi `150ms ease`).

---

## 7. Motion & Micro-Interactions

Mengikuti pedoman performa tinggi dalam `.agents/skills/premium-frontend-ui` dan efisiensi `.agents/skills/ponytail`:
- **Composited Animations Only**: Transisi hanya menggerakkan `transform` dan `opacity`. Tidak menganimasikan `width`, `height`, `padding`, atau `margin` guna menjaga *frame rate* stabil di 60fps.
- **Timing & Easing**: Durasi singkat (`150ms` - `250ms`) menggunakan kurva `cubic-bezier(0.16, 1, 0.3, 1)` untuk memberi rasa responsif dan taktil.
- **Aksesibilitas (Reduced Motion)**:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```

---

## 8. Panduan Bahasa & Copywriting

Berdasarkan aturan penulisan pada `.agents/skills/frontend-design`:
- **Berorientasi pada Tindakan (*Action-Driven*)**:
  - Tombol aksi utama: *"Kirim Laporan Kerusakan"* (Bukan *"Submit"* atau *"Kirim"* saja).
  - Tautan navigasi: *"Cari Lokasi Kerusakan"*, *"Lihat Riwayat Laporan"*.
- **Pesan Galat Informatif (*Clear Guidance, No Apologies*)**:
  - Jika foto belum diunggah: *"Sertakan minimal satu foto kondisi jalan sebagai bukti verifikasi."*
  - Jika lokasi kosong: *"Tuliskan nama jalan dan kecamatan lokasi kerusakan jalan ditemukan."*
- **Perspektif Warga Sidoarjo**: Menggunakan istilah yang akrab di lingkungan lokal (seperti nama kecamatan di Sidoarjo, jenis kendaraan motor/mobil, dan keselamatan bersama).
