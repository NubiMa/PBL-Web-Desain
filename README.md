# Website Pelaporan dan Informasi Kerusakan Jalan di Wilayah Sidoarjo
> **Tugas Akhir Praktikum Workshop Desain Web**  
> **Politeknik Elektronika Negeri Surabaya (PENS) - 2026**

---

## Identitas Praktikum & Pengembang

| Data Mahasiswa | Keterangan |
| :--- | :--- |
| **Nama Lengkap** | Muhammad Fadhil Maulana Safa |
| **NRP** | 3126500002 |
| **Kelas** | 1 D3 IT A |
| **Program Studi** | D3 Teknik Informatika |
| **Institusi** | Politeknik Elektronika Negeri Surabaya (PENS) |
| **Mata Kuliah** | Workshop Desain Web |
| **Dosen Pengampu** | Wiratmoko Yuwono, ST.MT. |
| **Tanggal Praktikum** | 9 November 2026 |

---

## Deskripsi Proyek

Website ini merupakan platform informasi dan pelaporan kerusakan jalan berbasis web yang dirancang khusus untuk wilayah **Kabupaten Sidoarjo**. Platform ini hadir sebagai solusi partisipatif bagi masyarakat untuk melaporkan jalan berlubang, aspal retak, amblas, maupun kerusakan infrastruktur lainnya dengan cepat, transparan, dan mudah diakses dari perangkat apa pun.

Dibangun dengan pendekatan desain **Editorial Brutalism & Modern Civic Minimalism**, antarmuka website ini memprioritaskan keterbacaan data, kontras visual tajam, batas geometri tegas (*zero border-radius*), serta performa muat halaman secepat kilat tanpa dependensi *framework* yang berat.

---

## Fitur Utama Website

1. **Header & Contextual Navigation**: Navigasi responsif yang tetap mudah diakses saat menggulir halaman, dilengkapi *mobile drawer* untuk layar ponsel pintar.
2. **Hero Section Berdaya Pikat Tinggi**: Pengenalan urgensi penanganan jalan rusak di Sidoarjo beserta tombol aksi langsung (*Call-To-Action*) ke formulir pelaporan.
3. **Edukasi Katalog Kerusakan Jalan**: Menampilkan kartu informasi mengenai ragam jenis kerusakan (Jalan Berlubang, Aspal Retak, Jalan Amblas) lengkap dengan tingkat bahaya bagi pengendara.
4. **Formulir Pelaporan Interaktif**:
   - Input nama pelapor dan lokasi jalan (dilengkapi referensi kecamatan di Sidoarjo).
   - Dropdown klasifikasi jenis kerusakan jalan.
   - Textarea deskripsi keparahan dan kondisi lalu lintas.
   - Fitur unggah foto bukti dengan pratinjau (*image preview*) instan.
   - Validasi formulir sisi klien (*client-side validation*) yang informatif dan ramah pengguna.
5. **Feed Laporan Terkini & Filter Kategori**: Menampilkan data laporan warga secara real-time yang tersimpan persisten di peramban pengguna melalui `localStorage`.
6. **Pop-up Detail Laporan**: Modal dialog arsitektural untuk meninjau detail tiket laporan dan foto bukti berukuran penuh.
7. **Tampilan Sepenuhnya Responsif**: Telah dioptimalkan untuk 3 form-factor (Desktop ≥1024px, Tablet 768px-1023px, dan Mobile <768px) sesuai kebutuhan tangkapan layar laporan praktikum.

---

## Teknologi yang Digunakan

- **HTML5**: Struktur semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- **CSS3 Murni**: 
  - Tata letak modern berbasis **CSS Flexbox** dan **CSS Grid**.
  - Sistem variabel token warna resmi (*Custom Properties*).
  - Skala tipografi fluida menggunakan fungsi `clamp()`.
  - Penegakan geometri mutlak `border-radius: 0px` dan garis *hairline solid 1px*.
- **JavaScript & jQuery 3.7+**:
  - Manipulasi DOM dinamis.
  - Penanganan interaksi dengan teknik *Event Delegation* (`$(document).on(...)`).
  - Penyimpanan data klien via Web Storage API (`localStorage`).
  - Asynchronous mock data fetching via `$.getJSON` / `fetch`.
- **Version Control & Hosting**: Git, GitHub Repository, dan GitHub Pages.

---

## Struktur Direktori Proyek

```
tugas-web-akhir/
├── index.html                   # Halaman utama aplikasi web
├── styles.css                   # Stylesheet modular (Token, layout, komponen, responsif)
├── app.js                       # Logika JavaScript/jQuery aplikasi
├── data/                        # Berkas data awal JSON
│   ├── damage-types.json        # Master data jenis kerusakan jalan
│   ├── reports.json             # Data awal laporan kerusakan Sidoarjo
│   └── users.json               # Data mock pengguna
├── assets/                      # Aset multimedia
│   ├── images/                  # Foto dokumentasi kerusakan jalan
│   └── icons/                   # Ikon SVG inline
├── .agents/                     # Konfigurasi skills kecerdasan buatan
├── DESIGN_SYSTEM.md             # Panduan lengkap token warna, tipografi, & komponen
├── ARCHITECTURE.md              # Dokumentasi arsitektur data, alur kerja, & responsivitas
├── PRODUCT.md                   # Spesifikasi kebutuhan produk, persona pengguna, & user story
├── AGENTS.md                    # SOP dan pedoman agen AI (Guardrails & Skill Matrix)
├── README.md                    # Dokumentasi utama proyek (Berkas ini)
└── skills-lock.json             # Manifest integrasi skills repositori
```

---

## Cara Menjalankan Proyek Secara Lokal

Tidak diperlukan instalasi runtime tambahan (seperti Node.js atau PHP). Anda dapat langsung menjalankan website ini menggunakan:

### Cara 1: Menggunakan Ekstensi VS Code Live Server
1. Buka folder proyek ini di **Visual Studio Code**.
2. Klik kanan pada berkas `index.html`.
3. Pilih opsi **"Open with Live Server"**.
4. Website akan terbuka otomatis di peramban Anda pada alamat `http://127.0.0.1:5500`.

### Cara 2: Menggunakan Python Server
Jalankan perintah berikut di terminal pada direktori proyek:
```bash
# Untuk Python 3
python3 -m http.server 8000
```
Buka peramban dan akses alamat `http://localhost:8000`.

---

## Panduan Publikasi ke GitHub Pages

Sesuai instruksi pada Bab 3.5 dokumen laporan praktikum, berikut langkah publikasi ke GitHub Pages:

1. **Inisialisasi & Unggah Kode ke GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: inisialisasi proyek web pelaporan jalan sidoarjo"
   git branch -M main
   git remote add origin https://github.com/<username-anda>/<nama-repo>.git
   git push -u origin main
   ```
2. **Konfigurasi GitHub Pages**:
   - Buka halaman repository di GitHub.
   - Masuk ke tab **Settings** → menu **Pages** (di bilah navigasi kiri).
   - Pada bagian **Build and deployment**:
     - *Source*: Pilih **Deploy from a branch**.
     - *Branch*: Pilih **main** dan folder **/(root)**.
     - Klik tombol **Save**.
3. **Pengujian Akses Publik**:
   - Tunggu proses GitHub Actions selesai (sekitar 1-2 menit).
   - Akses URL publik yang diterbitkan (format: `https://<username-anda>.github.io/<nama-repo>/`).
   - Lakukan pengujian di perangkat desktop, tablet, dan smartphone.

---

## Indeks Dokumentasi Teknis

Untuk mempelajari detail spesifikasi desain, sistem, dan arsitektur lebih mendalam, silakan merujuk pada dokumen berikut:
- [DESIGN_SYSTEM.md](file:///home/nubi/tugas/tugas-web-akhir/DESIGN_SYSTEM.md): Sistem token warna monokromatik, aturan geometri `0px`, tipografi fluida, dan komponen.
- [ARCHITECTURE.md](file:///home/nubi/tugas/tugas-web-akhir/ARCHITECTURE.md): Arsitektur Jamstack statis, aliran data `localStorage`, event delegation jQuery, dan strategi responsif.
- [PRODUCT.md](file:///home/nubi/tugas/tugas-web-akhir/PRODUCT.md): Visi inisiatif pelaporan jalan Sidoarjo, persona pengguna, dan prioritas fitur (MoSCoW).
- [AGENTS.md](file:///home/nubi/tugas/tugas-web-akhir/AGENTS.md): Pedoman operasional AI Assistant, *guardrails* anti-bloat, dan integrasi tiga skills.

---

*Hak Cipta © 2026 Muhammad Fadhil Maulana Safa — Workshop Desain Web PENS.*
