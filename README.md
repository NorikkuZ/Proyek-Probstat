# STATPEL — Media Pembelajaran Probabilitas & Statistika Interaktif

<p>
  <img src="./public/badges/nextjs.svg" alt="Next.js 16" />
  <img src="./public/badges/js.svg" alt="JavaScript" />
  <img src="./public/badges/chartjs.svg" alt="Chart.js" />
  <img src="./public/badges/katex.svg" alt="KaTeX" />
  <img src="./public/badges/vercel.svg" alt="Vercel" />
</p>

**STATPEL** adalah platform pembelajaran digital interaktif bergaya *Pastel Retro* yang dirancang untuk membantu peserta didik memahami konsep **Probabilitas dan Statistika** secara visual, menyenangkan, dan mudah dipahami. Digunakan sebagai media pendukung kegiatan pengajaran dan pembelajaran di **SMPN 3 Laguboti**.

Live Website: **https://proyek-probstat.vercel.app**

---

## Fitur Utama

- **23 Modul Materi Terstruktur (7 Kategori):** Mulai dari konsep dasar peluang, komplemen kejadian, frekuensi harapan, peluang majemuk, permutasi & kombinasi, hingga pengenalan distribusi diskrit dan kontinu lengkap dengan render rumus matematika menggunakan **KaTeX**.
- **Laboratorium Simulasi Interaktif:** Eksperimen peluang secara *real-time* dengan visualisasi grafik dinamis (**Chart.js**) untuk menguji perubahan parameter secara langsung.
- **45 Bank Latihan Soal & Timer:** Kuis mandiri interaktif per kategori lengkap dengan penghitung waktu, evaluasi skor langsung, dan pembahasan.
- **Antarmuka Ramah Siswa:** Desain visual *Pastel Retro* dengan aset *pixel-art* tajam (`crispEdges`), animasi pembuka interaktif, serta responsif di perangkat desktop maupun *smartphone*.

---

## Teknologi yang Digunakan

- **Framework:** Next.js 16 (App Router)
- **Styling & Tipografi:** Custom Retro CSS + Google Fonts (`Fredoka` & `Plus Jakarta Sans`)
- **Visualisasi Data:** Chart.js
- **Notasi Matematika:** KaTeX
- **Deployment:** Vercel

---

## Struktur Proyek

- `app/` — Konfigurasi halaman utama, layout, metadata, dan `globals.css`
- `components/` — Komponen interaktif (`IntroScreen`, `DesktopOS`, `SimulasiWindow`, `PixelAssets`)
- `data/` — Modul `materi.js` (23 materi) dan `soal.js` (45 soal evaluasi)
- `public/` — Aset statis dan ikon aplikasi

---

## Cara Menjalankan di Lokal

1. Clone repositori ini lalu masuk ke foldernya:
   `git clone https://github.com`
2. Instal semua paket:
   `npm install`
3. Jalankan server pengembangan:
   `npm run dev`
4. Buka `http://localhost:3000` di browser.

---

## Referensi & Pengembang

- **Referensi Materi:** OpenStax – Introductory Statistics 2e
- **Pengembang:** Mahasiswa Institut Teknologi Del — Bidang Pembelajaran Probabilitas dan Statistika.
