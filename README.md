# Portofolio Richard Johannes Pakpahan

Situs portofolio pribadi satu halaman dengan tema laut: makin di-scroll, halamannya
makin dalam — dari pantai terang di permukaan sampai dasar laut yang gelap.

Dibangun dengan **React 19 + Vite 7 + Tailwind CSS v4**. Ikon dari `lucide-react`
dan `react-icons`. Semua ilustrasi (matahari, ombak, penyu, pari, ubur-ubur,
anglerfish, paus) digambar sebagai SVG di dalam kode, tanpa gambar eksternal.

## Menjalankan

Butuh **Node.js 20.19+** (dites dengan Node 26).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil produksi di dist/
npm run preview  # cek hasil build secara lokal
```

## Mengubah isi situs

Semua teks, data proyek, dan kontak ada di **`src/content.js`**. Komponen tidak
menyimpan teks sendiri, jadi cukup edit satu file itu.

| Bagian | Isi |
| --- | --- |
| `profile` | Nama, peran, email, GitHub, LinkedIn, path CV |
| `ui.id` / `ui.en` | Semua label dan paragraf, per bahasa |
| `projects` | Daftar proyek: `slug`, `name`, `summary`, `role`, `status`, `repo`, `tech`, `detail` |
| `experience` | Pengalaman kerja/magang |
| `education` | Riwayat pendidikan |
| `skillGroups` | Kelompok keterampilan |
| `learningSkills` | Keterampilan yang sedang dipelajari (ditampilkan terpisah) |
| `shownProjectRepos` | Repo yang tidak diulang di Aktivitas GitHub |
| `githubRepos` | Opsional: daftar nama repo pilihan untuk Aktivitas GitHub |

Teks dua bahasa memakai bentuk `{ id: "…", en: "…" }`. Teks yang hanya satu versi
boleh ditulis sebagai string biasa.

### Menambah proyek

Tambahkan objek baru ke array `projects` di `src/content.js`:

```js
{
  slug: "nama-proyek",           // dipakai di URL: #/p/nama-proyek
  name: "Nama Proyek",
  featured: false,                // true = kartu besar di atas
  role: { id: "…", en: "…" },
  status: { id: "…", en: "…" },
  summary: { id: "…", en: "…" },
  repo: "https://github.com/…",
  tech: ["React", "Express"],
  detailPending: false,
  detail: {
    id: { overview: "…", features: ["…"], tech: [{ label: "Frontend", items: ["React"] }] },
    en: { overview: "…", features: ["…"], tech: [{ label: "Frontend", items: ["React"] }] },
  },
}
```

Halaman detail otomatis tersedia di `#/p/<slug>`. Kalau `detailPending: true`,
halaman detail hanya menampilkan ringkasan, status, tautan repo, dan pesan bahwa
detail teknis sedang diverifikasi (dipakai untuk Lunance).

### Memilih repo untuk Aktivitas GitHub

Secara bawaan situs mengambil repo terbaru dari
`api.github.com/users/Richard-ruin/repos`, membuang fork dan tiga proyek utama,
lalu menampilkan maksimal 6. Untuk memilih sendiri, isi `githubRepos`:

```js
export const githubRepos = ["ocrjasamarga", "georeport_excel_app"];
```

Urutan di array menentukan urutan tampil. Hasilnya disimpan di `sessionStorage`
(30 menit) supaya tidak memanggil API berulang kali.

## Menaruh CV

Letakkan file CV sebagai **`public/cv-richard.pdf`** — nama file harus sama karena
tombol "Unduh CV" mengarah ke `/cv-richard.pdf`. Saat ini file itu masih berupa
PDF penanda; timpa dengan CV asli.

## Deploy

Build menghasilkan folder statis `dist/`. Routing memakai hash (`#/p/<slug>`),
jadi tidak perlu aturan rewrite khusus.

**Vercel** — import repo, lalu:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

**Netlify** — New site from Git, lalu:

- Build command: `npm run build`
- Publish directory: `dist`

Bisa juga drag-and-drop folder `dist/` ke Netlify.

## Catatan teknis

- **Font** Bricolage Grotesque dan JetBrains Mono diambil dari Google Fonts lalu
  disimpan di `public/fonts/` (self-host) supaya situs tetap tampil benar saat
  demo tanpa internet.
- **Warna** didefinisikan di `@theme static` pada `src/index.css`. Kata kunci
  `static` wajib: warna juga dipakai lewat `var(--color-…)` di gradient, dan
  tanpa `static` variabelnya tidak ikut dihasilkan.
- **Dekorasi** ada di `src/scenes/`, satu file per zona, dipasang `absolute` di
  dalam section masing-masing (bukan layer fixed). Semua `aria-hidden` dan
  `pointer-events: none`.
- **Animasi** hanya memakai `transform` dan `opacity`. `prefers-reduced-motion`
  mematikan gerakan dan menyisakan tampilan statis yang tetap rapi. Di layar
  di bawah 640px sebagian dekorasi disembunyikan agar tetap ringan.
- **Kedalaman** dihitung dari progres scroll (0–1000 m) di
  `src/components/DepthMeter.jsx`. Di halaman detail proyek, meter mulai dari
  430 m karena halaman itu sudah berada di zona senja.
- **Aksesibilitas**: skip link, fokus keyboard terlihat, tombol bahasa memakai
  `aria-pressed`, gambar dekoratif `aria-hidden`, `html lang` ikut berubah.

## Struktur

```
public/           cv-richard.pdf, favicon.svg, fonts/
src/
  content.js      semua isi situs (dua bahasa)
  App.jsx         bahasa, hash route, susunan section
  index.css       token warna, tipografi, animasi, gaya dekorasi
  components/     Nav, Hero, About, Projects, Skills, GithubActivity,
                  Contact, DepthMeter, ProjectDetail, Reveal
  scenes/         Beach, Sunlight, Twilight, Midnight, Seafloor, DetailScene,
                  shapes.jsx (semua bentuk SVG)
  lib/text.js     helper memilih teks id/en
```
