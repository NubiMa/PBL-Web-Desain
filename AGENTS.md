# PEDOMAN OPERASIONAL AGEN AI: LAPOR KERUSAKAN JALAN SIDOARJO
## Agent Guidelines, Guardrails & Skill Synergy Matrix (.agents/)

---

## 1. Peran & Mandat Agen AI

Dokumen ini mendefinisikan aturan operasional, batas kewenangan (*guardrails*), dan panduan kerja bagi setiap AI Coding Assistant (seperti Antigravity, GitHub Copilot, Claude Code, Cursor) yang berinteraksi, memodifikasi, atau memperluas kode dalam repositori ini.

Repositori ini merupakan implementasi tugas akhir mata kuliah **Workshop Desain Web** di Politeknik Elektronika Negeri Surabaya (PENS) oleh mahasiswa **Muhammad Fadhil Maulana Safa (NRP: 3126500002)**. Agen AI wajib menghormati batasan silabus akademis, spesifikasi berkas PDF laporan, serta panduan dari tiga *skills* terpasang pada direktori `.agents/skills`.

---

## 2. Matriks Integrasi Ketiga Skills

Tiga skill utama terpasang di `.agents/skills/` dan harus diorkestrasi secara harmonis:

```
                  ┌──────────────────────────────────────────────┐
                  │                 AGENTS.MD                    │
                  │   Orkestrasi Agen Cerdas Repositori Web      │
                  └──────────────────────┬───────────────────────┘
                                         │
         ┌───────────────────────────────┼───────────────────────────────┐
         ▼                               ▼                               ▼
┌──────────────────┐           ┌──────────────────┐           ┌──────────────────┐
│ frontend-design  │           │premium-frontend- │           │     ponytail     │
│ (Anthropics)     │           │ ui (Copilot)     │           │ (Senior Dev/YAGNI│
├──────────────────┤           ├──────────────────┤           ├──────────────────┤
│• Taat brief & PDF│           │• Editorial       │           │• Solusi teringkas│
│• Cegah klise AI  │           │  Brutalism       │           │  lengkap         │
│• Tolak rounded   │           │• Fluid type clamp│           │• Tolak dependensi│
│  pastel cards    │           │• GPU 60fps motion│           │  berlebih (YAGNI)│
│• Copywriting     │           │• Aksesibilitas   │           │• Pure HTML5, CSS,│
│  lugas aktif     │           │  prefers-reduced │           │  jQuery 3.7+     │
└──────────────────┘           └──────────────────┘           └──────────────────┘
```

### 2.1 Penerapan `frontend-design`
- **Brief's Words Always Win**: Dokumen PDF laporan menetapkan konsep *Modern Minimalist Design* dengan palet monokromatik dan *border radius 0px*. Agen DILARANG mengganti konsep ini dengan tren desain umum lain.
- **Eliminasi Klise Desain AI**:
  - Dilarang membuat kartu-kartu bulat lembut dengan bayangan pastel abu-abu tipis (*SaaS rounded-card template*).
  - Dilarang menggunakan kombinasi warna generik AI (seperti krem hangat `#F4F1EA` dengan aksen terracotta `#D97757`, atau latar hitam dengan aksen hijau neon/asam).
  - Dilarang membubuhkan ornamen nomor berurutan semu (`01 / 02 / 03`) jika konten bukan urutan linier/sekuensial nyata.
- **Copywriting Khas Sidoarjo**: Gunakan entitas geografis lokal Sidoarjo (contoh: Kec. Waru, Gedangan, Candi, Porong, Krian, Tanggulangin, Buduran, Sukodono) dalam contoh data dan panduan antarmuka.

### 2.2 Penerapan `premium-frontend-ui`
- **Arketipe Visual**: Bangun atmosfer *Editorial Brutalism* dengan tata letak grid arsitektural yang berwibawa, garis batas solid kontras (`1px solid`), dan tipografi bertingkat kontras tajam.
- **Fluid Scale Engine**: Heading utama wajib memanfaatkan fungsi `clamp()` sehingga tetap proporsional dan tidak mengalami pemenggalan kata ganjil (*awkward line wraps*) di layar sempit.
- **Motion Guardrails**:
  - Hanya animasikan properti yang tidak memicu *layout reflow/recalculation* (`transform` dan `opacity`).
  - Bungkus efek hover kompleks dalam kueri `@media (hover: hover) and (pointer: fine)` agar tidak terjadi *stuck state* pada perangkat layar sentuh.
  - Wajib menyertakan aturan `@media (prefers-reduced-motion: reduce)` yang mematikan transisi berlebih demi aksesibilitas.

### 2.3 Penerapan `ponytail` (Prinsip Senior Dev Anti-Bloat)
- **Zero Framework Inflation**: Jangan pernah menyarankan atau menginstal Tailwind CSS, Bootstrap, React, Vue, Vite, atau Node runtime jika tugas dapat diselesaikan sempurna dengan HTML5 semantik, CSS murni dengan variabel, dan jQuery 3.7+.
- **The Shortest Working Diff Wins**: Selesaikan kebutuhan tugas dengan perubahan terkecil yang tuntas. Tulis kode yang mudah dipahami dalam sekali baca oleh penguji atau dosen pengampu.
- **No Abstraction Nobody Asked For**: Hindari pembuatan wrapper fungsi berlapis, design pattern rumit yang tidak perlu, atau fitur spekulatif (*for later*).

---

## 3. Larangan Mutlak & Batas Kewenangan (Inviolable Guardrails)

Berikut adalah daftar aturan keras yang **TIDAK BOLEH DILANGGAR** oleh agen mana pun:

1. **Kepatuhan Hierarki Token Geometri & Radius**:
   - Seluruh elemen antarmuka wajib merujuk pada variabel token radius terpusat di `DESIGN_SYSTEM.md` (`--radius-xs`, `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-full`).
   - Dilarang membubuhkan angka `px` sembarangan di luar sistem token desain.
2. **Kepatuhan Palet Warna Desain**:
   - Seluruh warna CSS wajib merujuk pada token resmi yang telah ditentukan di `DESIGN_SYSTEM.md`:
     - `--bg-canvas`, `--bg-surface`, `--bg-muted`, `--bg-dark`
     - `--text-main`, `--text-muted`, `--text-subtle`, `--text-on-dark`
     - `--border-subtle`, `--border-focus`
     - `--accent-warm`, `--state-error`, `--state-success`, `--state-review`
3. **Kepatuhan Deployability (GitHub Pages)**:
   - Jalur impor aset harus selalu relatif (`./` atau `data/...`), tidak boleh absolut terhadap filesystem root (`/assets/...`) agar tidak merusak tautan saat di-host di subdomain GitHub Pages.
4. **Pencegahan Kerentanan XSS**:
   - Data laporan yang dimasukkan pengguna (nama, lokasi, deskripsi) tidak boleh dirender ke DOM menggunakan `.html(userData)`. Gunakan `.text()` atau buat elemen DOM secara aman.
5. **Zero Framework Inflation**:
   - Dilarang menginstal Tailwind, Bootstrap, React, Vue, Vite, atau Node runtime. Pertahankan arsitektur murni HTML5 semantik, CSS3 murni, dan jQuery 3.7+.

---

## 4. Format Laporan & Konvensi Respon Agen

Saat agen AI menyelesaikan tugas atau memberikan respon kepada pengguna, ikuti pedoman format berikut (sesuai skill `ponytail`):
1. **Lakukan aksi langsung**: Gunakan kode ringkas dan jelas tanpa pengantar bertele-tele.
2. **Tautan Berkas Eksplisit**: Tautkan berkas yang disentuh menggunakan format tautan berkas markdown `[nama-file.ext](file:///path/to/file)`.
3. **Catatan Penutup (*Closing Note*)**: Akhiri penjelasan dengan 1 atau 2 baris ringkas yang menyebutkan:
   - Apa yang sengaja dilewati / tidak dicek (agar tidak *over-engineered*).
   - Resiko atau batas implementasi yang perlu diketahui pengguna.

---

## 5. Checklist Verifikasi Mandiri Agen (Pre-Commit Checklist)

Sebelum menandai suatu tugas modifikasi selesai, agen wajib mengecek daftar periksa berikut:
- [ ] Apakah seluruh elemen menggunakan variabel token radius dan warna resmi dari `DESIGN_SYSTEM.md`?
- [ ] Apakah tampilan telah teruji rapi dan responsif pada mode Mobile (360px), Tablet (768px), dan Desktop (1200px)?
- [ ] Apakah fungsi jQuery menggunakan *event delegation* (`$(document).on(...)`) untuk elemen dinamis?
- [ ] Apakah data laporan tetap tersimpan di `localStorage` saat halaman di-*refresh*?
- [ ] Apakah pencegahan XSS (`.text()` & escaping) tetap ditegakkan secara utuh?
- [ ] Apakah tidak ada dependensi eksternal berat yang ditambahkan?
