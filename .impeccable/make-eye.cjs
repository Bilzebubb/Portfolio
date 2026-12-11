// Aset turunan dari foto gambar pensil pemilik (public/gambar/mata.jpg, foto asli kiriman pengguna).
const sharp = require("sharp");
const src = "public/gambar/mata.jpg";
(async () => {
  // Versi galeri: area kertas tanpa meja, pensil di atas kertas putih.
  await sharp(src).extract({ left: 1150, top: 330, width: 1500, height: 1100 })
    .grayscale().normalise({ lower: 2, upper: 60 }).linear(1.5, -60).resize(1500)
    .jpeg({ quality: 88 }).toFile("public/gambar/mata-pelat.jpg");
  console.log("ok");
})();
