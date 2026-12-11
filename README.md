# Gerhana Total — Portfolio Febriel Mezia Dinaldi

Portfolio pribadi yang dibangun sebagai satu gerhana matahari total. Pengunjung masuk dalam gelap, mencapai totalitas di bagian Karya, lalu cahaya kembali dan sisa halaman menjadi terang.

## Asal tema

Temanya berasal dari karakter orisinal yang sudah lama saya bayangkan: **setengah iblis, setengah malaikat**, dengan kekuatan kegelapan dan cahaya. Gerhana total adalah satu-satunya saat gelap dan terang benar-benar bertemu di langit, jadi gerhana dipakai sebagai wujud karakter itu, bukan sebagai hiasan.

## Alur halaman

Setiap bagian adalah satu fase gerhana. Istilahnya diambil dari astronomi: K1–K4 adalah empat *kontak* dalam gerhana total.

| Bagian | Fase | Artinya |
|---|---|---|
| Pembuka | — | Bulan baru menutup sebagian matahari |
| Tentang | K1 | Kontak pertama: bulan menyentuh tepi matahari |
| Pengalaman | K2 | Kontak kedua: totalitas dimulai |
| Karya | Totalitas | Matahari tertutup penuh, hanya korona yang terlihat |
| Galeri | K3 | Kontak ketiga: cahaya muncul lagi |
| Sertifikat | K4 | Kontak keempat: bulan lepas dari matahari |
| Kontak | Terang | Siang kembali |

Ikon bulan kecil di menu atas dan garis di sisi kanan layar ikut berubah sesuai fase bagian yang sedang dibaca.

## Momen-momen utama

- **Gerhana di layar pertama.** Bulan mengikuti kursor, sehingga sabit matahari dan titik cahaya terang ("cincin berlian") berpindah ke sisi yang terbuka. Saat halaman digulir, bulan menutup matahari sepenuhnya.
- **Korona yang hidup.** Cahaya di sekeliling bulan digambar di canvas dari sekitar 900 helai cahaya. Dua lapis korona berputar pelan berlawanan arah, dan satu lapis terang-redup seperti bernapas.
- **Kontak ketiga.** Setelah Karya, titik cahaya menyala lalu lingkaran putih melebar sampai seluruh halaman berbalik menjadi terang: *"Lalu cahaya kembali."*
- **Galeri.** Gambar pensil dipajang sebagai *pelat* bernomor (Pelat I, II, …), seperti label karya di pameran.

## Bahasa visual

- **Dua warna saja:** hitam `#000000` dan putih hangat `#f6f3ec`. Tidak ada warna lain; kedalaman datang dari opasitas dan garis tipis.
- **Huruf:** Bodoni Moda, huruf Didone dengan goresan sangat tipis dan sangat tebal, terang dan gelap dalam satu huruf. JetBrains Mono hanya untuk ukuran dan tanggal, seperti catatan alat pengamatan.
- **Tanpa efek templat:** tidak ada warna neon, partikel, atau teks berjalan.
- **Gerak bisa dimatikan:** jika perangkat diatur untuk mengurangi animasi, semua gerakan berhenti dan perpindahan ke terang menjadi batas yang tegas.

Detail lengkap sistem desainnya ada di [`DESIGN.md`](DESIGN.md).

## Teknologi

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, dan Framer Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build produksi, sekaligus cek tipe
npm run lint
```

## Mengubah isi

Semua isi ada di [`lib/data.ts`](lib/data.ts): profil, pengalaman, karya, gambar, dan sertifikat.

- **Gambar baru:** taruh filenya di `public/gambar/`, lalu tambahkan `{ src, title, medium, year, width, height }` ke `drawings`. Nomor pelatnya terisi otomatis.
- **Karya:** karya yang punya `image` (screenshot 1920×1200 di `public/karya/`) tampil besar di atas; yang lain masuk "Karya lain".
