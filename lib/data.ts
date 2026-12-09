// Semua isi portfolio ada di sini. Ubah file ini, bukan app/page.tsx.
import {
  Award,
  Crown,
  Tv,
  BookOpen,
  Briefcase,
  Headphones,
  HeartHandshake,
  NotebookPen,
  School,
  StickyNote,
  Users,
} from "lucide-react";

export const profile = {
  name: "Febriel Mezia D",
  shortName: "Febriel M.D.",
  badge: "Lulusan SMK · Siap Kerja",
  location: "Cimahi, Jawa Barat",
  status: "Sedang mencari pekerjaan",
  email: "febrielmeziadinaldi@gmail.com",
  whatsapp: "", // TODO: isi nomor format 628xxxxxxxxxx agar tombol WhatsApp muncul
  github: "https://github.com/Bilzebubb",
};

// Urutan bagian halaman; dipakai player bar untuk "lagu yang sedang diputar".
export const sections = [
  { id: "home", title: "Profil" },
  { id: "about", title: "Tentang Saya" },
  { id: "experience", title: "Pengalaman" },
  { id: "projects", title: "Karya" },
  { id: "certificates", title: "Sertifikat" },
  { id: "contact", title: "Hubungi Saya" },
];

export const skills = [
  "Mengoperasikan Komputer",
  "Desain Grafis (Figma)",
  "Pengelolaan Data",
  "Membuat Website",
  "Membuat Aplikasi HP",
  "Elektronika Dasar (Arduino)",
];

export const softSkills = [
  "Komunikasi",
  "Kerja Sama Tim",
  "Pemecahan Masalah",
  "Mudah Beradaptasi",
  "Manajemen Waktu",
  "Cepat Belajar",
];

export const experiences = [
  {
    title: "Praktik Kerja Lapangan (PKL)",
    icon: Briefcase,
    location: "PT ForIT Asta Solusindo, Cimahi",
    date: "Jul - Nov 2025",
    description:
      "5 bulan bekerja di perusahaan dengan hasil penilaian Sangat Baik: mengikuti jam kerja, menyelesaikan tugas dari atasan, dan berkoordinasi dengan rekan kerja.",
  },
  {
    title: "Proyek Akhir Sekolah",
    icon: Users,
    location: "SMK",
    date: "2024 - 2026",
    description:
      "Memimpin kelompok, membagi tugas, dan menyelesaikan proyek tepat waktu sampai tahap presentasi.",
  },
  {
    title: "Belajar Mandiri",
    icon: BookOpen,
    location: "Cimahi & Bandung",
    date: "2023 - Sekarang",
    description:
      "Rutin mempelajari hal baru secara mandiri lewat kursus online, mulai dari desain hingga teknologi.",
  },
];

// Ditampilkan sebagai "album" dengan sampul berwarna. link "#" = belum ada tautan.
export const projects = [
  {
    title: "Wibawang",
    description:
      "Aplikasi gratis untuk nonton anime dan baca komik di Android, Windows, macOS, dan Linux. Tanpa akun dan tanpa iklan.",
    color: "#e8115b",
    icon: Tv,
    link: "https://wibawang.pages.dev",
  },
  {
    title: "Chess RPG",
    description:
      "Permainan catur dengan kemampuan khusus untuk tiap bidak. Bisa main berdua, lawan komputer, atau online bersama teman.",
    color: "#0d73ec",
    icon: Crown,
    link: "https://chess-rpg-five.vercel.app",
  },
  {
    title: "Stella Journal",
    description:
      "Aplikasi pengatur waktu belajar dan pencatat kebiasaan harian agar lebih produktif.",
    color: "#e13300",
    icon: NotebookPen,
    link: "#", // repo private; isi link jika nanti dibuat publik
  },
  {
    title: "Aplikasi Catatan",
    description: "Aplikasi sederhana untuk mencatat hal penting sehari-hari.",
    color: "#27856a",
    icon: StickyNote,
    link: "#", // repo private; isi link jika nanti dibuat publik
  },
  {
    title: "Website Sekolah",
    description:
      "Halaman informasi sekolah berisi berita dan data akademik yang mudah dibuka di HP.",
    color: "#1e3264",
    icon: School,
    link: "#", // repo private; isi link jika nanti dibuat publik
  },
  {
    title: "Friendship Level",
    description: "Aplikasi kuis seru untuk mengukur kedekatan antar teman.",
    color: "#dc148c",
    icon: HeartHandshake,
    link: "#", // repo private; isi link jika nanti dibuat publik
  },
  {
    title: "Portfolio Ini",
    description: "Website pribadi bergaya aplikasi musik yang saya rancang sendiri.",
    color: "#ba5d07",
    icon: Headphones,
    link: "#", // repo private; isi link jika nanti dibuat publik
  },
];

export const certificates = [
  {
    title: "Sertifikat Kompetensi Keahlian (LSP-BNSP)",
    issuer: "Badan Nasional Sertifikasi Profesi",
    date: "Mei 2026",
    color: "#8c1932",
    icon: Award,
    link: "#", // Link ke PDF atau gambar sertifikatmu nanti
  },
  {
    title: "Belajar Membuat Aplikasi Flutter untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "Maret 2026",
    color: "#477d95",
    icon: Award,
    link: "#",
  },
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
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    date: "Jan 2025",
    color: "#503750",
    icon: Award,
    link: "#",
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "Agt 2024",
    color: "#148a08",
    icon: Award,
    link: "#",
  },
];
