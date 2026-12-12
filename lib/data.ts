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
  badge: "Vocational High School Graduate · Ready to Work",
  status: "Looking for work",
  // Kalimat pembuka di hero.
  tagline:
    "I build apps and websites, from the first idea to something people actually use. Away from the screen, I draw in pencil.",
  // Bagian Tentang: kalimat besar, lalu paragraf.
  intro:
    "I'm Febriel, a Software Engineering graduate. I build apps people really use: an ad-free anime streaming app, a money tracker, even chess where every piece has a skill.",
  bio: [
    "I built those apps on my own, from interface design to release. I also helped a team build LoyalBlox, a Robux top-up website.",
    "During my internships I worked at two companies. On a documentation team, I produced 21 video lessons and covered official company events. In data verification, I processed over 300 records a day on target and kept them confidential.",
    "I'm looking for work and open to entry-level roles, in tech and beyond.",
  ],
  // Ringkasan di samping bagian Tentang.
  facts: [
    { label: "Education", value: "Software Engineering, 2023\u2060–\u20602026" },
    { label: "Builds", value: "Android, desktop, and web apps" },
    { label: "Also", value: "Documentary video, data processing, pencil drawing" },
    { label: "Status", value: "Looking for work" },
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
  { id: "about", title: "About", contact: "C1", cover: 0.35 },
  { id: "experience", title: "Experience", contact: "C2", cover: 0.7 },
  { id: "projects", title: "Projects", contact: "Totality", cover: 1 },
  { id: "drawings", title: "Gallery", contact: "C3", cover: 0.7 },
  { id: "certificates", title: "Certificates", contact: "C4", cover: 0.35 },
  { id: "contact", title: "Contact", contact: "Daylight", cover: 0 },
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
  { src: "/gambar/mata-pelat.jpg", title: "Eye", medium: "Pencil on paper", year: 2026, width: 1500, height: 1100 },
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
    title: "Internship · Documentation Team",
    icon: Briefcase,
    location: "PT ForIT Asta Solusindo",
    date: "Jul - Nov 2025",
    description:
      "Produced 21 video lessons for an HTML and CSS Basics course, documented 5 official company events in photo and video, and helped edit the company's media content. Final evaluation: Excellent.",
    link: { href: "https://www.youtube.com/playlist?list=PL8LO-nz3Aw12QwgvOBgA_jvGgvA8wnflH", label: "Watch the video lessons" },
  },
  {
    title: "Internship Training · Data Verification",
    icon: ClipboardCheck,
    location: "PT Daya Adicipta Motora",
    date: "Dec 2024",
    description:
      "Processed and sent 300+ records a day to service branches on daily target, checked vehicle frame numbers, and kept company data confidential.",
  },
  {
    title: "Education",
    icon: GraduationCap,
    location: "Software Engineering",
    date: "2023 - 2026",
    description: "Graduated from the Software Engineering program.",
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
      "An ad-free app for watching anime with Indonesian subtitles and reading manga, manhwa, and manhua. It has a release schedule, new-episode notifications, and resumes where you left off. No account needed; history and favorites stay on the device.",
    meta: "Solo project · Android, Windows, macOS, Linux · TypeScript, Rust (Tauri)",
    link: "https://wibawang.pages.dev",
    repo: "https://github.com/Bilzebubb/Wibawang",
    image: "/karya/wibawang.jpg",
  },
  {
    title: "Cicis",
    description:
      "A money tracker for income, expenses, and the balance of each wallet (cash, e-wallets, bank accounts). It has 50/30/20 budgeting, recurring transactions and installments, and a home-screen widget. Data stays on the phone; no account needed.",
    meta: "Solo project · Android · Kotlin",
    link: "https://cicis.pages.dev",
    repo: "https://github.com/Bilzebubb/cicis",
    image: "/karya/cicis.jpg",
  },
  {
    title: "Chess RPG",
    description:
      "Full chess plus one skill for every piece, with energy and cooldowns. Play two players on one device, against a bot, or online with a friend using a room code.",
    meta: "Solo project · Web · Next.js, TypeScript",
    link: "https://chess-rpg-five.vercel.app",
    repo: "https://github.com/Bilzebubb/chess-rpg",
    image: "/karya/chess-rpg.jpg",
  },
  {
    title: "LoyalBlox",
    description:
      "A Robux top-up website. Buyers pick a service, pay with QRIS, and track their order with a code. Admins choose the sellers, and the buyer's money is held until the Robux reach their account.",
    meta: "Team project · Web",
    link: "https://loyalblox.com",
    image: "/karya/loyalblox.jpg",
  },
  {
    title: "Parking App",
    description:
      "A parking management web app with three roles: admins manage areas, rates, users, and vehicle data; attendants log vehicles in and out and print receipts; owners view reports. Includes an activity log.",
    meta: "Solo project · Feb–Apr 2026 · Laravel",
    link: "#",
    repo: "https://github.com/Bilzebubb/aplikasi-parkir",
  },
  {
    title: "Cafein Holic",
    description:
      "An ordering site for a coffee shop: customers scan the QR code on their table, browse the menu, and order without logging in. Members earn points and promo codes. Staff manage the menu, orders, and promos, and print table QR codes from one panel.",
    meta: "Solo project · 2026 · Laravel, Bootstrap",
    link: "#",
    repo: "https://github.com/Bilzebubb/coffeeshop_app",
  },
];

export const certificates = [
  {
    title: "Internship Certificate (Excellent)",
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
