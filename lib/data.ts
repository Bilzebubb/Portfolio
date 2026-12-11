// Semua isi portfolio ada di sini. Ubah file ini, bukan app/page.tsx.
import {
  Award,
  Briefcase,
  ClipboardCheck,
  GraduationCap,
} from "lucide-react";

export const profile = {
  name: "Febriel Mezia D",
  shortName: "Febriel M.D.",
  badge: "Fresh Graduate SMK · Siap Kerja",
  status: "Sedang mencari pekerjaan",
  // Kalimat pembuka di hero.
  tagline:
    "Saya membuat aplikasi dan website, dari ide sampai bisa dipakai orang. Di luar layar, saya menggambar dengan pensil.",
  // Bagian Tentang: kalimat besar, lalu paragraf.
  intro:
    "Saya Febriel, lulusan Rekayasa Perangkat Lunak. Saya membuat aplikasi yang benar-benar dipakai: tempat nonton anime tanpa iklan, pencatat keuangan, sampai catur dengan skill di tiap bidak.",
  bio: [
    "Aplikasi-aplikasi itu saya kerjakan sendiri, dari rancangan tampilan sampai bisa dipakai orang. Saya juga ikut membangun LoyalBlox, website top up Robux, bersama tim.",
    "Selama PKL saya bekerja di dua tempat. Di tim dokumentasi, saya memproduksi 21 video modul pembelajaran dan meliput kegiatan resmi perusahaan. Di bagian verifikasi data, saya memproses lebih dari 300 data per hari sesuai target dan menjaga kerahasiaannya.",
    "Saya sedang mencari pekerjaan dan terbuka untuk berbagai posisi tingkat awal, di bidang teknologi maupun di luar itu.",
  ],
  // Ringkasan di samping bagian Tentang.
  facts: [
    { label: "Pendidikan", value: "Rekayasa Perangkat Lunak, 2023\u2060–\u20602026" },
    { label: "Membuat", value: "Aplikasi Android, desktop, dan web" },
    { label: "Juga", value: "Video dokumentasi, pengolahan data, gambar pensil" },
    { label: "Status", value: "Sedang mencari pekerjaan" },
  ],
  email: "febrielmeziadinaldi@gmail.com",
  whatsapp: "", // TODO: isi nomor format 628xxxxxxxxxx agar tombol WhatsApp muncul
  github: "https://github.com/Bilzebubb",
  instagram: "https://www.instagram.com/febbbzzzzzzz/",
  youtube: "https://www.youtube.com/@Bilzebubb",
};

// Urutan bagian halaman sebagai fase gerhana.
// contact = label fase; cover = seberapa tertutup matahari (0 terang, 1 total); dipakai ikon fase di navigasi.
export const sections = [
  { id: "about", title: "Tentang", contact: "K1", cover: 0.35 },
  { id: "experience", title: "Pengalaman", contact: "K2", cover: 0.7 },
  { id: "projects", title: "Karya", contact: "Totalitas", cover: 1 },
  { id: "drawings", title: "Galeri", contact: "K3", cover: 0.7 },
  { id: "certificates", title: "Sertifikat", contact: "K4", cover: 0.35 },
  { id: "contact", title: "Kontak", contact: "Terang", cover: 0 },
];

// Galeri gambar. Taruh file di public/gambar/ lalu tambahkan di sini.
// width/height = ukuran asli file (agar proporsinya benar).
export const drawings: {
  src: string;
  title: string;
  medium: string;
  year: number;
  width: number;
  height: number;
}[] = [
  { src: "/gambar/mata-pelat.jpg", title: "Mata", medium: "Pensil di kertas", year: 2026, width: 1500, height: 1100 },
];

export const experiences: {
  title: string;
  icon: typeof Briefcase;
  location: string;
  date: string;
  description: string;
  link?: { href: string; label: string };
}[] = [
  {
    title: "PKL · Tim Dokumentasi",
    icon: Briefcase,
    location: "PT ForIT Asta Solusindo",
    date: "Jul - Nov 2025",
    description:
      "Memproduksi 21 video modul pembelajaran HTML dan CSS Dasar, mendokumentasikan 5 kegiatan resmi perusahaan lewat foto dan video, dan membantu editing konten media perusahaan. Hasil penilaian: Sangat Baik.",
    link: { href: "https://www.youtube.com/playlist?list=PL8LO-nz3Aw12QwgvOBgA_jvGgvA8wnflH", label: "Tonton video modul" },
  },
  {
    title: "Pelatihan PKL · Verifikasi Data",
    icon: ClipboardCheck,
    location: "PT Daya Adicipta Motora",
    date: "Des 2024",
    description:
      "Memproses dan mengirim 300+ data per hari ke cabang perbaikan sesuai target harian, mengecek nomor rangka kendaraan, dan menjaga kerahasiaan data perusahaan.",
  },
  {
    title: "Pendidikan",
    icon: GraduationCap,
    location: "Rekayasa Perangkat Lunak",
    date: "2023 - 2026",
    description: "Lulus sebagai fresh graduate jurusan Rekayasa Perangkat Lunak.",
  },
];

// Karya. image = screenshot di public/karya/ (1920x1200); yang punya image tampil besar di atas.
// link "#" = belum dipublikasikan.
export const projects: {
  title: string;
  description: string;
  meta: string;
  link: string;
  repo?: string;
  image?: string;
}[] = [
  {
    title: "Wibawang",
    description:
      "Aplikasi untuk nonton anime subtitle Indonesia dan baca manga, manhwa, serta manhua tanpa iklan. Ada jadwal rilis, notifikasi episode baru, dan lanjut dari posisi terakhir. Tanpa akun; riwayat dan favorit tersimpan di perangkat.",
    meta: "Dibuat sendiri · Android, Windows, macOS, Linux · TypeScript, Rust (Tauri)",
    link: "https://wibawang.pages.dev",
    repo: "https://github.com/Bilzebubb/Wibawang",
    image: "/karya/wibawang.jpg",
  },
  {
    title: "Cicis",
    description:
      "Aplikasi pencatat keuangan: pemasukan, pengeluaran, dan saldo tiap dompet (tunai, e-wallet, rekening bank). Ada anggaran 50/30/20, transaksi berulang dan cicilan, serta widget di layar utama. Data tersimpan di HP, tanpa akun.",
    meta: "Dibuat sendiri · Android · Kotlin",
    link: "https://cicis.pages.dev",
    repo: "https://github.com/Bilzebubb/cicis",
    image: "/karya/cicis.jpg",
  },
  {
    title: "Chess RPG",
    description:
      "Catur lengkap ditambah satu skill untuk tiap bidak, dengan energi dan jeda. Bisa main berdua di satu perangkat, lawan bot, atau online dengan teman lewat kode room.",
    meta: "Dibuat sendiri · Web · Next.js, TypeScript",
    link: "https://chess-rpg-five.vercel.app",
    repo: "https://github.com/Bilzebubb/chess-rpg",
    image: "/karya/chess-rpg.jpg",
  },
  {
    title: "LoyalBlox",
    description:
      "Website top up Robux. Pembeli memilih layanan, membayar lewat QRIS, dan bisa mengecek pesanan dengan kode. Seller dipilih admin, dan uang pembeli ditahan sampai Robux masuk ke akun.",
    meta: "Proyek bersama · Web",
    link: "https://loyalblox.com",
    image: "/karya/loyalblox.jpg",
  },
  {
    title: "Aplikasi Parkir",
    description:
      "Aplikasi web pengelolaan parkir dengan tiga peran: admin mengatur area, tarif, pengguna, dan data kendaraan; petugas mencatat kendaraan masuk dan keluar lalu mencetak struk; pemilik melihat laporan. Ada log aktivitas.",
    meta: "Dibuat sendiri · Feb–Apr 2026 · Laravel",
    link: "#",
    repo: "https://github.com/Bilzebubb/aplikasi-parkir",
  },
  {
    title: "Cafein Holic",
    description:
      "Web pemesanan untuk kedai kopi: pelanggan scan QR di meja, memilih menu, dan memesan tanpa login. Member mendapat poin dan kode promo. Staf mengelola menu, pesanan, promo, dan mencetak QR meja dari satu panel.",
    meta: "Dibuat sendiri · 2026 · Laravel, Bootstrap",
    link: "#",
    repo: "https://github.com/Bilzebubb/coffeeshop_app",
  },
];

export const certificates = [
  {
    title: "Sertifikat Praktik Kerja Lapangan (Sangat Baik)",
    issuer: "PT ForIT Asta Solusindo",
    date: "Nov 2025",
    color: "#8a6100",
    icon: Award,
    link: "#", // PDF asli memuat NISN, jadi sengaja tidak dipasang
  },
  {
    title: "Belajar JavaScript Dasar",
    issuer: "Academy Sekolahan (SID)",
    date: "Jul 2025",
    color: "#a56752",
    icon: Award,
    link: "/sertifikat/javascript-dasar.jpg",
  },
  {
    title: "Belajar HTML dan CSS Dasar",
    issuer: "Academy Sekolahan (SID)",
    date: "Jul 2025",
    color: "#006450",
    icon: Award,
    link: "/sertifikat/html-css-dasar.jpg",
  },
  {
    title: "Belajar Menggunakan Bootstrap Framework",
    issuer: "Academy Sekolahan (SID)",
    date: "Jul 2025",
    color: "#1e3264",
    icon: Award,
    link: "/sertifikat/bootstrap.jpg",
  },
];
