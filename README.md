# JELAJAHNUSA Frontend

Antarmuka web interaktif untuk **JELAJAHNUSA** — media pembelajaran IPAS (Ilmu Pengetahuan Alam dan Sosial) bagi siswa SD kelas 1–4. Aplikasi ini terhubung langsung ke REST API backend **JELAJAHNUSA** dan menampilkan media gambar dari **Supabase Storage**.

## Fitur Utama

- **Beranda & Maskot Pando:** pengenalan aplikasi, profil maskot Pando, serta **Kuis Pando** interaktif.
- **Jelajahi Nusantara:**
  - Peta Indonesia interaktif berisi **7 kawasan** (total **38 provinsi**) dengan kontrol zoom.
  - **6 kartu Kategori Eksplorasi:** *Budaya*, *Kuliner*, *Alam*, *Kehidupan Masyarakat*, *Pulau dan Daerah*, dan *Keunikan Nusantara*.
  - Detail kawasan lengkap dengan tab materi dan foto asli dari Supabase Storage.
  - **Tantangan Mini** per kawasan — ikon centang pada peta/tombol wilayah serta progres *"dari 7 Wilayah Selesai"* hanya bertambah setelah tantangan mini kawasan tersebut diselesaikan.
- **Ruang Belajar:** mengenal simbol peta, kompas **8 arah mata angin** interaktif, keberagaman daerah, dan latihan pemahaman yang diverifikasi server.
- **Arena Permainan:** 4 mode permainan utama — **Pos Rumah Adat**, **Kedai Kuliner**, **Menara Peta**, dan **Panggung Kuis** (seluruh soal wajib dijawab sebelum kuis/tantangan dapat diselesaikan).
- **Autentikasi & Dasbor:** login berbasis cookie `httpOnly` untuk **Siswa** (kode kelas, nama panggilan, PIN 6 digit) serta **Guru / Admin** (username & kata sandi), lengkap dengan **Dasbor Siswa** (poin, lencana, kawasan dikunjungi, materi dibaca) dan **Dasbor Guru**.
- **Musik Latar Global:** pemutar YouTube IFrame API persisten lintas halaman dengan tombol kontrol mengambang di pojok kanan bawah (`Musik` / `Putar Musik` / `Musik Mati`). Karena kebijakan autoplay browser modern, audio langsung mencoba diputar saat web dibuka dan otomatis aktif pada interaksi pertama jika diblokir browser.

## Teknologi

- **React 19** + **TypeScript**
- **Vite 8** (dengan dev proxy `/api` → `http://localhost:3000`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** (`motion/react`) untuk animasi interaktif
- **Lucide React** untuk ikon UI
- **Three.js** untuk elemen visual 3D

## Prasyarat

- **Node.js** >= 20
- **npm** >= 10
- Server backend **[be-JELAJAHNUSA](https://github.com/lanjib13/be-JELAJAHNUSA.git)** sudah berjalan di `http://localhost:3000` (beserta database & Supabase Storage yang sudah di-migrate dan di-seed).

## Setup Lokal

1. Clone repositori dan masuk ke direktori proyek:
   ```bash
   git clone https://github.com/zizahawaw/JelajahNusa.git
   cd JelajahNusa
   ```
2. Install dependency:
   ```bash
   npm install
   ```
3. *(Opsional)* Salin file environment jika ingin mengatur base URL API secara manual:
   ```bash
   cp .env.example .env
   ```
4. Pastikan backend `be-JELAJAHNUSA` berjalan di `http://localhost:3000`, lalu jalankan server development frontend:
   ```bash
   npm run dev
   ```
   Aplikasi berjalan di `http://localhost:5173` (request `/api/*` otomatis diteruskan ke `http://localhost:3000` oleh proxy di `vite.config.ts`).

## Perintah Penting

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server development Vite (`http://localhost:5173`) |
| `npm run build` | Pemeriksaan TypeScript (`tsc -b`) dan build produksi ke `dist/` |
| `npm run preview` | Menjalankan preview hasil build produksi |
| `npm run lint` | Menjalankan pemeriksaan ESLint |

## Konfigurasi Environment

Lihat contoh variabel pada [.env.example](.env.example):

| Variabel | Default | Keterangan |
| --- | --- | --- |
| `VITE_API_BASE_URL` | `/api` | Base URL REST API backend. Saat development, `/api` di-proxy ke `http://localhost:3000`. Untuk produksi beda domain, isi dengan URL backend penuh (mis. `https://api.domainkamu.com/api`). |

> **Penting:** Jangan pernah menaruh kunci rahasia backend (seperti `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`, atau `JWT_SECRET`) di variabel `VITE_*` maupun di kode frontend.

## Struktur Proyek

```text
src/
├── assets/          # Aset statis lokal (maskot Pando & peta dasar)
├── components/
│   ├── auth/        # Modal login Siswa / Guru / Admin
│   ├── belajar/     # Halaman Ruang Belajar & intro
│   ├── explore/     # Peta interaktif, 6 kategori, detail kawasan, tantangan mini & progres
│   ├── guru/        # Dasbor Guru
│   ├── landing/     # Hero, kartu fitur, petualangan & modal Pando
│   ├── layout/      # Navbar, Footer & BackgroundMusic (YouTube global)
│   ├── permainan/   # Arena Permainan (4 mode) & intro
│   ├── siswa/       # Dasbor Siswa
│   └── tentang/     # Halaman Tentang & intro
├── lib/
│   └── storage.ts   # Helper state progres mode tamu (localStorage) & tipe tab
├── services/
│   └── api.ts       # Client REST API (fetch + credentials cookie httpOnly)
├── App.tsx          # Root aplikasi & navigasi antar halaman
├── index.css        # Konfigurasi Tailwind & style global
└── main.tsx         # Entry point React
```
