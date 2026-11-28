# DESIGN SYSTEM: LAPOR KERUSAKAN JALAN SIDOARJO (REVISI v2)
## Sistem Desain & Panduan Antarmuka (Workshop Desain Web - PENS 2026)

---

## 1. Filosofi & Identitas Visual

Sistem desain ini dirancang khusus untuk platform **Pelaporan dan Informasi Kerusakan Jalan di Wilayah Sidoarjo**, sebuah inisiatif *civic-tech* berbasis web yang mengedepankan kecepatan pelaporan, transparansi data infrastruktur publik, dan kejelasan informasi visual bagi masyarakat.

### 1.1 Arah Estetika: Editorial Civic Brutalism & Full-Bleed Atmospherics
Mengacu pada ketentuan dokumen laporan praktikum, referensi desain *full-bleed hero & photo-dominant cards*, serta prinsip dalam `.agents/skills/frontend-design` dan `.agents/skills/premium-frontend-ui`:
- **Editorial Typography**: Menggunakan perpaduan ekspresif antara serif display klasik (*DM Serif Display*) pada headline utama dan sans-serif geometris (*Plus Jakarta Sans*) pada elemen antarmuka, menciptakan wibawa jurnalisme investigatif/civic.
- **Full-Bleed Visual Anchor**: Hero fold memanfaatkan citra kondisi lapangan berdimensi penuh dengan lapisan *deep navy gradient overlay* yang memusatkan fokus mata ke pesan aksi.
- **Photo-Dominant Grid**: Kartu informasi katalog dan laporan warga menonjolkan dokumentasi visual sebagai bukti fisik utama kerusakan jalan, dipadukan dengan label status geometris mengambang (*floating badges*).
- **Strict Zero Border-Radius**: Seluruh elemen antarmuka (tombol, kontainer, kartu, input, modal) memiliki sudut 90 derajat siku tanpa lengkungan sedikit pun.

---

## 2. Token Warna (Navy Monochromatic Palette)

Mengadaptasi palet monokromatik navy terintegrasi yang diekstrak langsung dari referensi visual swatch:

```css
:root {
  /* --- Core Palette (Navy Monochromatic System) --- */
  --bg-dark:        #06141B;   /* Deepest Navy: Header, footer, dark blocks, overlay base */
  --text-primary:   #11212D;   /* Dark Navy: Heading utama, teks bacaan, teks tombol kontras */
  --elem-secondary: #253745;   /* Dark Slate: Garis pembatas utama, aksen tombol, hover border */
  --text-secondary: #4A5C6A;   /* Medium Slate: Subjudul, metadata waktu, label sekunder */
  --bg-secondary:   #9BA8AB;   /* Light Slate: Garis pemisah halus, highlight teks hero, divider */
  --bg-primary:     #CCD0CF;   /* Lightest Slate: Dasar section terang, latar feed kartu */

  /* --- Surface & Functional Tokens --- */
  --surface-white:  #FFFFFF;             /* Kartu konten, kontainer formulir, modal box */
  --surface-hero:   rgba(6, 20, 27, 0.70); /* Lapisan peredam kontras foto hero */
  --border-line:    var(--elem-secondary);
  --border-subtle:  var(--bg-secondary);

  /* --- State Accents --- */
  --state-error:    #C0392B;   /* Peringatan validasi form (Accessible dark red) */
  --state-success:  #1A6B3C;   /* Status terverifikasi/tuntas */
}
```

### Rasio Kontras Aksesibilitas (WCAG 2.1 AA/AAA)
- `--surface-white` (`#FFFFFF`) di atas `--bg-dark` (`#06141B`): Rasio kontras **17.8:1** (Lolos WCAG AAA).
- `--text-primary` (`#11212D`) di atas `--bg-primary` (`#CCD0CF`): Rasio kontras **11.2:1** (Lolos WCAG AAA).
- `--bg-secondary` (`#9BA8AB`) di atas `--bg-dark` (`#06141B`): Rasio kontras **7.6:1** (Lolos WCAG AAA).

---

## 3. Geometri & Garis (The Absolute 0px Rule)

Seluruh elemen visual memiliki **Border Radius = 0px** tanpa pengecualian.

| Elemen UI | Border Radius | Border Style | Keterangan |
| :--- | :--- | :--- | :--- |
| **Tombol (`.btn`)** | `0px` | `1.5px solid var(--border-line)` | Persegi tegas dengan transisi inset shadow 4px |
| **Kartu (`.damage-card`, `.report-card`)** | `0px` | `1.5px solid var(--border-line)` | Frame foto dominan dengan panel teks presisi |
| **Hero Container** | `0px` | `none` | Full-bleed viewport edge-to-edge |
| **Input Form (`input`, `textarea`, `select`)** | `0px` | `1.5px solid var(--border-line)` | Bidang isian datar putih bersih |
| **Badge (`.badge`, `.damage-severity`)** | `0px` | `1.5px solid currentColor` | Label geometris mengambang di atas gambar |
| **Modal (`.modal-box`)** | `0px` | `2px solid var(--bg-dark)` | Jendela pop-up berbingkai solid dengan bayangan tegas |

```css
/* Global Geometry Enforcement */
*, *::before, *::after {
  border-radius: 0 !important;
}
```

---

## 4. Tipografi (Typography Engine)

Menggunakan pasangan dua font (*Font Pairing*) yang dipilih secara terukur:
1. **Display Font**: `DM Serif Display` — dialokasikan khusus untuk kata kunci dramatis pada Hero Headline, judul ticker numerik, dan identitas footer.
2. **Body & UI Font**: `Plus Jakarta Sans` — digunakan untuk navigasi, paragraf bacaan, label formulir, dan metadata laporan.

### Skala Ukuran Font Fluid
```css
:root {
  --fs-hero:  clamp(3rem, 6.5vw + 0.5rem, 6rem);     /* 48px - 96px */
  --fs-h2:    clamp(1.85rem, 3vw + 0.5rem, 2.75rem); /* 30px - 44px */
  --fs-h3:    clamp(1.1rem, 1.5vw + 0.2rem, 1.45rem);/* 18px - 23px */
  --fs-body:  clamp(0.95rem, 0.2vw + 0.9rem, 1.05rem);/* 15px - 17px */
  --fs-sm:    0.875rem;                              /* 14px */
  --fs-xs:    0.75rem;                               /* 12px */
}
```

---

## 5. Tata Letak & Struktur Section

### 5.1 Hero Full-Bleed
- **Tinggi**: Minimum `90vh` pada desktop, `65vh` pada perangkat mobile.
- **Lapisan Latar**: Citra fotografi jalan resolusi tinggi dengan filter kontras, dilapisi gradien `rgba(6,20,27,0.60)` hingga `rgba(6,20,27,0.92)`.
- **Ticker Bar**: Panel data transparan gelap menempel pada batas bawah hero yang memuat 4 indikator metrik: *18 Kecamatan*, *Jumlah Laporan*, *Publik*, dan *Gratis*.

### 5.2 Fitur 4-Kolom Horizontal (Bagaimana Ini Bekerja)
- Strip arsitektural 4 kolom sejajar dengan bingkai garis `1.5px solid var(--border-line)`.
- Tiap modul memuat ikon Lucide berbingkai gelap (`.feature-icon-wrap`) dan teks panduan ringkas.

### 5.3 Katalog Kerusakan Jalan (Photo-Dominant Grid)
- Format grid 2 kolom dengan jarak pemisah antarkartu `2px`.
- Setiap kartu memiliki rasio foto `4:3` dengan penanda keparahan mengambang (*floating severity badge*) di pojok kanan atas foto.

### 5.4 Formulir Pelaporan (Asymmetric Form Layout)
- Sisi kiri: Panduan pengisian dan penegasan tata cara dokumentasi.
- Sisi kanan: Formulir berstruktur rapi dengan dropzone unggah foto bergaris putus-putus (*dashed line*) dan pratinjau instan.

### 5.5 Feed Laporan Warga
- Grid 3 kolom (Desktop) atau 1 kolom (Mobile) yang menampilkan foto kerusakan faktual, status tindak lanjut, tanggal, dan nama pelapor.
- Disertai bilah filter interaktif berbasis kategori kerusakan.

---

## 6. Motion & Accessibility

- **GPU Composited Only**: Hanya properti `transform` dan `opacity` yang dianimasikan guna menjamin kestabilan 60fps tanpa reflow layout.
- **Smart Sticky Navigation**: Header otomatis bergeser menyembunyikan diri (`translateY(-100%)`) saat pengguna menggulir ke bawah, dan muncul kembali saat menggulir ke atas.
- **Reduced Motion**:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .site-header { transition: none !important; }
}
```
