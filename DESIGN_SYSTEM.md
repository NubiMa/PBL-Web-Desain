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

### 4.1 Pinned Top Navbar (`.site-header`)
- **Penempatan**: Menempel penuh di tepi atas layar (`position: fixed; top: 0; width: 100%;`), selaras dengan lebar container (`--container-max: 1340px`, `--container-pad: clamp(16px, 2.5vw, 28px)`).
- **Transisi State**:
  - **Di dalam Hero Section**: Latar belakang transparan dengan bayangan kontras (`box-shadow: 0 4px 24px rgba(15, 23, 42, 0.5)`), tipografi putih, dan tombol CTA putih agar terbaca jelas di atas foto hero.
  - **Melewati Hero Section (`.scrolled`)**: Transisi halus ke latar putih (`--bg-surface: #FFFFFF`), border bawah `--border-subtle`, bayangan `--shadow-md`, dan tipografi gelap `--text-main`.
  - **Mobile Drawer (`.menu-open`)**: Ketika menu hamburger dibuka di viewport `< 992px`, panel menu menempel menyatu penuh selebar navbar (`border-radius: 0 0 18px 18px`) dan latar navbar ikut berubah putih solid, lalu kembali transparan saat ditutup apabila masih berada di area hero.
- **Elemen Internal**:
  - Logo civic brand di sisi kiri.
  - Menu navigasi links berbobot 600 dan tombol CTA pill "Lapor Sekarang" di sisi kanan (tanpa input pencarian navbar).

### 4.2 Hero Section
- Format full-bleed memenuhi seluruh tinggi viewport (`min-height: 100vh` / `100dvh`) dengan foto kondisi jalan berkualitas tinggi dan gradien navy-slate lembut di atasnya.
- Konten hero (`h1`, deskripsi lead, dan tombol CTA) terpusat di tengah layar pada sumbu X (`margin-inline: auto; text-align: center;`).
- Tombol aksi utama pill berlatar putih solid dan tombol sekunder pill berbingkai tipis semi-transparan.

### 4.3 Feature Strip (Bagaimana Ini Bekerja)
- Disusun dalam 4 kartu modular putih melayang dengan `border-radius: 16px`, bayangan halus `--shadow-sm`, ikon berlatar lingkaran lembut, dan judul informatif.

### 4.4 Ritme Section Selang-Seling & Kartu Katalog/Laporan
- **Alternating Section Background**: Latar section bergantian antara Putih bersih (`--bg-surface: #FFFFFF` pada `#tentang` dan `#formulir-lapor`) dan Slate Navy Gelap (`--bg-dark: #0F172A` pada `#katalog` dan `#laporan-warga`) dengan teks header section diinversi menjadi putih (`--text-on-dark`) dan slate terang (`--text-subtle`).
- **Kartu Independen**: Seluruh kartu (`.feature-card`, `.damage-card`, `.report-card`) tetap menggunakan latar terang (`#FFFFFF` / `#F8F9FA`) dan tidak terdampak inversi warna section.
- **Tag & Badge Minimalis**: Foto kartu dibiarkan bersih tanpa label menumpuk di atas gambar. Kategori dan status ditampilkan di dalam badan kartu menggunakan pill ringan ber-dot indikator `6px` (`.damage-severity`, `.badge`) dengan kontras teks tinggi.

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
