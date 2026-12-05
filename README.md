# Website Pelaporan dan Informasi Kerusakan Jalan di Wilayah Sidoarjo
> **Tugas Akhir Praktikum Workshop Desain Web**  

---

## Deskripsi Proyek

Website ini merupakan platform informasi dan pelaporan kerusakan jalan berbasis web yang dirancang khusus untuk wilayah **Kabupaten Sidoarjo**. Platform ini hadir sebagai solusi partisipatif bagi masyarakat untuk melaporkan jalan berlubang, aspal retak, amblas, maupun kerusakan infrastruktur lainnya dengan cepat, transparan, dan mudah diakses dari perangkat apa pun.

Dibangun dengan pendekatan desain **Modern Minimalism**, antarmuka website ini memprioritaskan keterbacaan data, kontras visual tajam, serta performa muat halaman secepat kilat tanpa dependensi *framework* yang berat.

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
└── README.md                    # Dokumentasi utama proyek (Berkas ini)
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

*Hak Cipta © 2026 Muhammad Fadhil Maulana Safa — Workshop Desain Web PENS.*
