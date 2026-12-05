# Redesign Website SMA Negeri 2 Payakumbuh

Tugas Perancangan Interaksi: redesign halaman **Beranda** dan **Profil Sekolah** dari website asli https://sma2payakumbuh.sch.id/.

- **Konsep:** Modern Institusional dengan sentuhan Minangkabau (motif garis atap gonjong Rumah Gadang)
- **Teknologi:** HTML5, CSS3 (custom properties, Flexbox, Grid), dan JavaScript murni, tanpa framework dan tanpa build step

## Struktur folder

```
index.html        → Beranda (Homepage)
profil.html       → Halaman pendukung: Profil Sekolah
ui-guide.html     → UI Guide / Design System (warna, tipografi, tombol, input, komponen)
css/style.css     → Semua style + design token di :root
js/main.js        → Semua interaksi
assets/img/       → galeri-*.jpg, berita-*.jpg, poster-*.jpg, logo-sman2.png, favicon.png, seragam-<hari>.jpg, panduan-rambut.jpg, berita-seragam.jpg, poster.jpg
```

## Fitur interaktif

- Navbar sticky dengan dropdown **Profil** (mouse dan keyboard)
- Hamburger drawer di mobile: submenu accordion, tutup dengan Esc atau klik overlay
- Pencarian cepat di navbar (ikon kaca pembesar)
- Tab **Aturan Berpakaian** (Senin & Selasa, Rabu, Kamis, Jumat, Olahraga) dengan navigasi panah keyboard
- Berita & Prestasi terbaru dengan modal detail
- Galeri kegiatan dengan lightbox (panah, Esc, swipe di HP)
- Modal poster aturan seragam
- **Form Pertanyaan** dengan validasi (wajib isi, format email, persetujuan) dan pesan sukses
- Tautan `?kategori=SPMB` atau `?kategori=PPID` otomatis mengisi kategori form
- Tombol kembali ke atas dan animasi muncul saat scroll (otomatis nonaktif jika *reduce motion*)
- Responsif dengan breakpoint 640, 768, 1024, 1100, dan 1280px

## Foto seragam dari Instagram

Foto seragam asli ditampilkan lewat **embed resmi Instagram** dari akun @cafladoepa, jadi tidak memakai screenshot.
Link postingan diatur di **satu tempat**, yaitu atribut `data-ig-post` pada tag `<body>` di `index.html`:

```html
<body data-ig-post="https://www.instagram.com/p/KODE_POSTINGAN/">
```

- Tombol **"Lihat foto seragam asli (Instagram)"** membuka modal berisi postingan Instagram (slide bisa digeser).
- Link **"Foto asli di Instagram"** di setiap tab hari ikut memakai link yang sama.
- Jika Instagram gagal dimuat, website otomatis menampilkan poster versi lokal.

## Menjalankan di komputer

Buka `index.html` langsung di browser, atau jalankan server lokal:

```
python -m http.server 8000
```

Setelah itu buka http://localhost:8000.

## Deploy (Netlify)

1. Buka https://app.netlify.com/drop
2. Seret (drag & drop) **folder proyek ini** ke halaman tersebut
3. Salin URL yang diberikan, lalu (opsional) ganti nama situs di *Site configuration*

Alternatif: upload ke GitHub, lalu impor repo di Vercel atau Netlify. Tidak perlu build command; output directory adalah root folder.

## Sumber data

- Data identitas (NPSN 10303905, alamat, telepon, email, luas tanah 42.499 m²): Referensi Data Kemendikdasmen
- Status akreditasi A: direktori sekolah
- Nilai sekolah dan aturan seragam: poster resmi di website sekolah
- Berita prestasi, Hari Guru Nasional, dan foto galeri dari Instagram resmi sekolah @cafladoepa
- Logo resmi sekolah, serta foto seragam per hari dan panduan rambut dari Instagram resmi sekolah @cafladoepa (dipotong & dikompres agar ringan)

Link deploy: _(isi setelah deploy)_
Link Figma: _(isi setelah impor ke Figma)_
