import { Home, Library, Mail } from "lucide-react";

// Setiap "playlist" adalah tautan ke bagian halaman.
const playlists = [
  { href: "#about", title: "Tentang Saya", sub: "Profil", initials: "TS", color: "from-rose-500 to-red-800" },
  { href: "#experience", title: "Pengalaman", sub: "Riwayat", initials: "PG", color: "from-emerald-500 to-teal-700" },
  { href: "#projects", title: "Karya", sub: "Hasil kerja", initials: "KR", color: "from-orange-400 to-amber-700" },
  { href: "#certificates", title: "Sertifikat", sub: "Pencapaian", initials: "SR", color: "from-lime-600 to-green-900" },
];

// HP: disembunyikan (diganti navigasi bawah di PlayerBar). Tablet: ikon saja. Desktop: lengkap.
export default function Sidebar() {
  return (
    <aside className="w-[88px] lg:w-64 bg-black h-full hidden md:flex flex-col gap-2 p-2 shrink-0">
      <nav className="bg-[#121212] rounded-lg p-2 lg:p-3 flex flex-col gap-1">
        <a
          href="#home"
          title="Beranda"
          className="flex items-center justify-center lg:justify-start gap-4 p-2 rounded-md text-white font-bold"
        >
          <Home className="w-6 h-6" />
          <span className="hidden lg:inline">Beranda</span>
        </a>
        <a
          href="#contact"
          title="Hubungi Saya"
          className="flex items-center justify-center lg:justify-start gap-4 p-2 rounded-md text-gray-400 font-bold hover:text-white transition-colors"
        >
          <Mail className="w-6 h-6" />
          <span className="hidden lg:inline">Hubungi Saya</span>
        </a>
      </nav>

      <div className="bg-[#121212] rounded-lg p-2 flex-1 flex flex-col">
        <div
          title="Koleksi Saya"
          className="flex items-center justify-center lg:justify-start gap-2 p-2 text-gray-400 font-bold"
        >
          <Library className="w-6 h-6" />
          <span className="hidden lg:inline">Koleksi Saya</span>
        </div>

        <div className="mt-2 space-y-1 overflow-y-auto">
          {playlists.map((p) => (
            <a
              key={p.href}
              href={p.href}
              title={p.title}
              className="flex items-center justify-center lg:justify-start gap-3 p-2 rounded-md hover:bg-white/10 transition-colors group"
            >
              <div
                className={`w-12 h-12 shrink-0 rounded bg-linear-to-br ${p.color} flex items-center justify-center shadow-lg`}
              >
                <span className="text-white text-xs font-bold">{p.initials}</span>
              </div>
              <div className="hidden lg:block min-w-0">
                <p className="text-white font-medium group-hover:text-brand transition-colors">
                  {p.title}
                </p>
                <p className="text-gray-400 text-sm">Playlist · {p.sub}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
