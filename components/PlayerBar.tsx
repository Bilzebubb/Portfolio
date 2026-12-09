"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Play,
  SkipBack,
  SkipForward,
  Mail,
  Home,
  User,
  Library,
} from "lucide-react";
import { profile, sections } from "@/lib/data";

// Tab navigasi bawah (HP). `ids` = bagian halaman yang membuat tab itu aktif.
const tabs = [
  { href: "#home", label: "Beranda", icon: Home, ids: ["home"] },
  { href: "#about", label: "Tentang", icon: User, ids: ["about", "experience"] },
  { href: "#projects", label: "Karya", icon: Library, ids: ["projects", "certificates"] },
  { href: "#contact", label: "Hubungi", icon: Mail, ids: ["contact"] },
];

// "Lagu yang sedang diputar" = bagian halaman yang sedang dibaca; progress = posisi gulir.
export default function PlayerBar() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const scroller = document.getElementById("scroller");
    if (!scroller) return;
    const update = () => {
      const max = scroller.scrollHeight - scroller.clientHeight;
      setProgress(max > 0 ? scroller.scrollTop / max : 0);
      const top = scroller.getBoundingClientRect().top + 120;
      let idx = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= top) idx = i;
      });
      // Di dasar halaman, bagian terakhir dianggap sedang diputar meski pendek.
      if (max > 0 && scroller.scrollTop >= max - 2) idx = sections.length - 1;
      setCurrent(idx);
    };
    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (i: number) =>
    document.getElementById(sections[i].id)?.scrollIntoView({ block: "start" });

  const isLast = current === sections.length - 1;
  const btn =
    "p-2 rounded-full text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:text-gray-400 transition-colors";

  const cover = (size: number) => (
    <Image
      src="/images/Febriel-SZA.jpg"
      alt=""
      width={size}
      height={size}
      className="w-full h-full object-cover bg-zinc-800"
    />
  );

  return (
    <>
      {/* HP: mini player + navigasi bawah, seperti aplikasi Spotify */}
      <div className="md:hidden bg-black pb-[env(safe-area-inset-bottom)]">
        <div className="mx-2 mt-1 rounded-md bg-[#1e3a52] overflow-hidden">
          <div className="flex items-center gap-3 p-2">
            <div className="w-10 h-10 rounded overflow-hidden shrink-0">
              {cover(40)}
            </div>
            <div className="min-w-0 flex-1" aria-live="polite">
              <p className="text-white text-sm font-medium truncate">
                {sections[current].title}
              </p>
              <p className="text-xs text-white/70 truncate">
                {profile.shortName}
              </p>
            </div>
            <button
              type="button"
              aria-label={isLast ? "Putar dari awal" : "Bagian berikutnya"}
              onClick={() => go(isLast ? 0 : current + 1)}
              className="w-11 h-11 flex items-center justify-center text-white"
            >
              {isLast ? (
                <Play className="w-6 h-6 fill-current" />
              ) : (
                <SkipForward className="w-6 h-6 fill-current" />
              )}
            </button>
          </div>
          <div className="h-0.5 bg-white/20" aria-hidden>
            <div
              className="h-full bg-white"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        </div>

        <nav aria-label="Navigasi utama" className="grid grid-cols-4 h-14">
          {tabs.map((t) => {
            const active = t.ids.includes(sections[current].id);
            return (
              <a
                key={t.href}
                href={t.href}
                aria-current={active ? "location" : undefined}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] transition-colors ${active ? "text-white" : "text-gray-400"}`}
              >
                <t.icon className="w-6 h-6" strokeWidth={active ? 2.5 : 2} />
                {t.label}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Tablet & desktop: player bar penuh */}
      <div className="hidden md:flex h-24 bg-black px-4 items-center justify-between gap-4">
        {/* Kiri: sedang diputar */}
        <div className="flex items-center gap-3 w-[30%] min-w-0">
          <div className="w-14 h-14 rounded overflow-hidden shrink-0">
            {cover(56)}
          </div>
          <div className="min-w-0" aria-live="polite">
            <p className="text-white text-sm font-medium truncate">
              {sections[current].title}
            </p>
            <p className="text-xs text-gray-400 truncate">{profile.shortName}</p>
          </div>
        </div>

        {/* Tengah: kontrol pindah bagian */}
        <div className="flex flex-col items-center gap-1 w-[40%] max-w-[45rem]">
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Bagian sebelumnya"
              onClick={() => go(current - 1)}
              disabled={current === 0}
              className={btn}
            >
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            <button
              type="button"
              aria-label="Putar dari awal"
              onClick={() => go(0)}
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform"
            >
              <Play className="w-4 h-4 text-black fill-black ml-0.5" />
            </button>
            <button
              type="button"
              aria-label="Bagian berikutnya"
              onClick={() => go(current + 1)}
              disabled={isLast}
              className={btn}
            >
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
          </div>
          <div className="flex items-center gap-2 w-full text-xs text-gray-400 tabular-nums">
            <span className="w-8 text-right">{current + 1}</span>
            <div
              role="progressbar"
              aria-label="Posisi baca halaman"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
              className="h-1 bg-[#4d4d4d] rounded-full w-full overflow-hidden"
            >
              <div
                className="h-full bg-white rounded-full"
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <span className="w-8">{sections.length}</span>
          </div>
        </div>

        {/* Kanan: kontak cepat */}
        <div className="flex items-center justify-end w-[30%]">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-2 p-2 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span className="hidden lg:inline">Hubungi saya</span>
            <span className="sr-only lg:hidden">Hubungi saya</span>
          </a>
        </div>
      </div>
    </>
  );
}
