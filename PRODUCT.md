# SPESIFIKASI PRODUK: LAPOR KERUSAKAN JALAN SIDOARJO
## Product Requirements Document (PRD) & Visi Solusi (Workshop Desain Web - PENS 2026)

---

## 1. Visi & Tujuan Produk

### 1.1 Latar Belakang Masalah
Berdasarkan tinjauan Bab 1.1 pada berkas laporan tugas akhir:
> *"Jalan merupakan salah satu fasilitas umum yang memiliki peran penting dalam menunjang aktivitas masyarakat sehari-hari. Namun, kondisi jalan di lingkungan sekitar, khususnya di wilayah Sidoarjo, masih dapat ditemukan berbagai permasalahan seperti jalan berlubang, aspal retak, maupun kerusakan lainnya yang dapat mengganggu kenyamanan dan keselamatan pengguna jalan. Permasalahan tersebut mendorong perlunya suatu media informasi yang dapat membantu masyarakat dalam menyampaikan kondisi jalan yang mengalami kerusakan."*

### 1.2 Pernyataan Visi Produk
Menciptakan media web pelaporan infrastruktur publik yang **cepat, mudah digunakan di perangkat bergerak (*mobile-first*), transparan, dan berorientasi aksi**, memungkinkan warga Kabupaten Sidoarjo mendokumentasikan serta memantau kerusakan jalan di lingkungannya tanpa birokrasi berbelit.

### 1.3 Nilai Inti Produk (*Core Value Propositions*)
1. **Aksesibilitas Tanpa Hambatan**: Warga tidak diwajibkan mengunduh aplikasi native berukuran besar; cukup membuka tautan website melalui peramban ponsel pintar saat menemukan jalan rusak.
2. **Katalog Edukatif**: Membekali warga dengan pemahaman tentang jenis dan tingkat bahaya kerusakan jalan (lubang dalam, retak struktural, amblas).
3. **Konfirmasi Nyata & Real-Time**: Laporan yang dimasukkan langsung tercatat dan dapat dipantau statusnya pada daftar laporan publik secara instan.

---

## 2. Target Pengguna & Persona

### Persona 1: Penglaju Harian (Daily Commuter)
- **Nama**: Budi Santoso (32 tahun)
- **Pekerjaan**: Karyawan swasta yang berkendara sepeda motor dari Gedangan, Sidoarjo menuju Surabaya setiap hari kerja.
- **Tujuan**: Ingin melaporkan lubang jalan berbahaya di Jl. Raya Waru yang sering tertutup genangan air hujan agar segera ditandai dan diperbaiki.
- **Kebutuhan**: Formulir ringkas yang bisa diisi dalam waktu kurang dari 2 menit langsung dari ponsel, dengan fitur unggah foto dari kamera.

### Persona 2: Warga Pemerhati Lingkungan
- **Nama**: Ibu Siti Nurhaliza (45 tahun)
- **Pekerjaan**: Ibu rumah tangga dan pengurus lingkungan warga di Candi, Sidoarjo.
- **Tujuan**: Memantau apakah jalan lingkungan dan jalan penghubung desa yang amblas sudah masuk dalam antrean pelaporan.
- **Kebutuhan**: Daftar katalog laporan yang rapi, bisa difilter berdasarkan kecamatan dan status penanganan.

### Persona 3: Mahasiswa / Pengembang Proyek
- **Nama**: Muhammad Fadhil Maulana Safa (NRP: 3126500002)
- **Peran**: Mahasiswa D3 Teknik Informatika PENS yang mengembangkan sistem ini sebagai solusi nyata tugas akhir Workshop Desain Web.
- **Tujuan**: Menghadirkan antarmuka web berkualitas tinggi (*high-craftsmanship*) yang patuh pada standar teknis akademis dan ramah pengguna.

---

## 3. Cakupan Fitur & Prioritas (MoSCoW Matrix)

Mengacu pada prinsip `.agents/skills/ponytail` (mengutamakan fitur esensial tanpa kode berlebih) dan ketentuan section pada Bab 3.4 PDF:

| Prioritas | Fitur | Deskripsi Fungsional | Section Terkait |
| :--- | :--- | :--- | :--- |
| **Must-Have (M)** | **Navbar Responsif** | Menu navigasi (Beranda, Tentang, Katalog Kerusakan, Lapor) dengan toggle mobile | Header |
| **Must-Have (M)** | **Hero Section Informatif** | Headline lugas, ringkasan urgensi perbaikan jalan Sidoarjo, dan CTA *"Lapor Sekarang"* | Hero |
| **Must-Have (M)** | **Section Tentang Kami** | Penjelasan latar belakang inisiatif, wilayah fokus (Sidoarjo), dan peran partisipasi publik | About |
| **Must-Have (M)** | **Katalog Jenis Kerusakan** | Kartu informasi visual (Jalan Berlubang, Aspal Retak, Amblas) dengan indikator risiko bahaya | Road Damage Info |
| **Must-Have (M)** | **Formulir Pelaporan Lengkap** | Input nama, titik lokasi jalan di Sidoarjo, dropdown jenis kerusakan, deskripsi, dan upload foto | Report Form |
| **Must-Have (M)** | **Live Feed Laporan Publik** | Menampilkan daftar laporan terkini yang tersimpan, dilengkapi status dan preview foto | Recent Reports |
| **Must-Have (M)** | **Footer Informasi & Kontak** | Informasi instansi akademik (PENS 2026), kontak darurat instansi terkait, hak cipta | Footer |
| **Should-Have (S)** | **Filter Kategori Laporan** | Tombol filter untuk menyaring laporan berdasarkan jenis kerusakan jalan | Recent Reports |
| **Should-Have (S)** | **Validasi Form Interaktif** | Pesan instruktif langsung ketika field kosong atau format tidak sesuai | Report Form |
| **Should-Have (S)** | **Modal Detail Laporan** | Dialog pop-up arsitektural untuk meninjau foto dan data lengkap laporan | Modal UI |
| **Could-Have (C)** | **Simulasi Status Penanganan** | Kemampuan mengubah status tiket (*Menunggu*, *Ditinjau*, *Selesai*) untuk simulasi dinas | Admin/Demo Mode |
| **Won't-Have (W)** | **Autentikasi Multi-Role Kompleks** | Login akun pengguna menggunakan backend OAuth (Ditiadakan sesuai arsitektur statis) | Out of Scope |

---

## 4. Alur Perjalanan Pengguna (User Journey)

### Alur 1: Pelaporan Kerusakan Jalan oleh Warga
```
[Buka Website] 
      │
      ▼
[Membaca Hero / Mengklik Tombol "Lapor Sekarang"] 
      │
      ▼
[Halaman Scroll Halus ke Bagian #report-form]
      │
      ▼
[Mengisi Data: Nama, Lokasi di Sidoarjo, Jenis Kerusakan, Deskripsi]
      │
      ▼
[Memilih / Mengambil Foto Bukti Kerusakan Jalan (Preview Ditampilkan)]
      │
      ▼
[Mengklik Tombol "Kirim Laporan Kerusakan"]
      │
      ▼
[Validasi Berhasil: Tiket Dibuat (SRW-XXXX) & Disimpan ke LocalStorage]
      │
      ▼
[Muncul Notifikasi Keberhasilan & Laporan Otomatis Tampil di Feed Terkini]
```

### Alur 2: Eksplorasi Informasi Kerusakan Jalan
```
[Buka Website] 
      │
      ▼
[Mengunjungi Menu "Katalog Kerusakan"] 
      │
      ▼
[Mempelajari Ciri-Ciri & Tingkat Risiko Jalan Berlubang vs Retak]
      │
      ▼
[Meninjau Riwayat Laporan Warga Lain di Wilayah Sidoarjo]
      │
      ▼
[Memfilter Laporan Berdasarkan Kategori yang Relevan]
```

---

## 5. Kebutuhan Non-Fungsional (Non-Functional Requirements)

1. **Responsivitas Perangkat Mutlak**: Tampilan harus berfungsi mulus tanpa elemen terpotong atau *overflow horizontal* pada resolusi layar 360px (Ponsel Android murah), 768px (Tablet), hingga 1920px (Desktop Full HD).
2. **Kinerja Pemuatan Halaman**:
   - *First Contentful Paint (FCP)* < 1.0 detik.
   - Ukuran total aset awal < 500 KB.
   - Pemanfaatan format gambar modern (`.webp`) berbobot ringan.
3. **Kepatuhan Desain Sesuai Laporan PENS**:
   - Seluruh elemen harus mempertahankan `border-radius: 0px`.
   - Palet warna konsisten pada 6 warna dasar monokromatik (`#F8FAFA`, `#C5C6C8`, `#818283`, `#4F5052`, `#282728`, `#0D0E10`).
4. **Keberlanjutan Data Pengujian**: Data laporan yang dimasukkan oleh penguji atau dosen pengampu tetap tersimpan di peramban selama sesi pengujian berlangsung via `localStorage`.
