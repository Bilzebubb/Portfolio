"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, BadgeCheck, Clock, Mail, MessageCircle } from "lucide-react";
import {
  profile,
  projects,
  experiences,
  skills,
  softSkills,
  certificates,
} from "@/lib/data";

// Warna diambil dari foto profil (jas biru dongker), seperti Spotify mewarnai halaman artis.
const HERO = "#3d5170";
const HERO_DARK = "#263449";

type Album = {
  title: string;
  subtitle: string;
  cover: string;
  color: string;
  icon: React.ComponentType<{ className?: string }>;
  link: string;
};

function AlbumCard({ title, subtitle, cover, color, icon: Icon, link }: Album) {
  const hasLink = link !== "#";
  const body = (
    <>
      <div
        className="relative aspect-square w-full rounded-md mb-3 p-4 flex flex-col justify-between shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        style={{ backgroundColor: color }}
      >
        <Icon className="w-8 h-8 text-white/90" />
        <span className="text-white text-lg font-black leading-tight line-clamp-3">
          {cover}
        </span>
        {hasLink && (
          <span className="absolute bottom-2 right-2 w-12 h-12 bg-brand rounded-full flex items-center justify-center shadow-[0_8px_8px_rgba(0,0,0,0.3)] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
            <Play className="w-5 h-5 text-black fill-black ml-0.5" />
          </span>
        )}
      </div>
      <h3 className="text-white font-medium truncate">{title}</h3>
      <p className="text-sm text-gray-400 line-clamp-2 mt-1">{subtitle}</p>
    </>
  );
  const cls =
    "group block shrink-0 w-[42vw] max-w-44 snap-start md:w-auto md:max-w-none rounded-md p-3 hover:bg-[#1f1f1f] transition-colors";
  return hasLink ? (
    <a href={link} target="_blank" rel="noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export default function Home() {
  // Header terisi warna setelah tombol play besar tergulir keluar layar, seperti di Spotify.
  const [stuck, setStuck] = useState(false);
  const playRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = playRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting),
      { rootMargin: "-64px 0px 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="pb-10">
      <header
        className="sticky top-0 z-40 h-16 flex items-center px-4 md:px-6 transition-colors duration-300"
        style={{ backgroundColor: stuck ? HERO_DARK : "transparent" }}
      >
        <div
          inert={!stuck}
          className={`flex items-center gap-3 min-w-0 transition-opacity duration-300 ${stuck ? "opacity-100" : "opacity-0"}`}
        >
          <a
            href="#about"
            aria-label="Mulai dari Tentang Saya"
            className="w-10 h-10 shrink-0 bg-brand rounded-full flex items-center justify-center hover:scale-105 transition-transform"
          >
            <Play className="w-5 h-5 text-black fill-black ml-0.5" />
          </a>
          <span className="text-white text-xl md:text-2xl font-bold tracking-tight truncate">
            {profile.name}
          </span>
        </div>
      </header>

      {/* HERO (gaya halaman profil) */}
      <section
        id="home"
        className="-mt-16 pt-20 md:pt-24 pb-6 px-4 md:px-8"
        style={{ background: `linear-gradient(${HERO}, ${HERO_DARK})` }}
      >
        <div className="flex flex-col md:flex-row items-center md:items-end gap-5 md:gap-6 text-center md:text-left">
          <div className="w-40 h-40 sm:w-48 sm:h-48 lg:w-58 lg:h-58 rounded-full shadow-[0_4px_60px_rgba(0,0,0,0.5)] overflow-hidden shrink-0">
            <Image
              src="/images/Febriel-Mezia-Dinaldi.jpg"
              alt={profile.name}
              width={232}
              height={232}
              loading="eager"
              className="w-full h-full object-cover object-[50%_30%]"
            />
          </div>
          <div className="min-w-0 pb-1">
            <h1 className="text-5xl sm:text-6xl xl:text-7xl 2xl:text-8xl font-black tracking-[-0.04em] leading-none text-white text-balance">
              {profile.name}
            </h1>
            <p className="mt-4 md:mt-5 flex flex-wrap items-center justify-center md:justify-start gap-x-1.5 gap-y-1 text-sm font-medium text-white">
              <BadgeCheck className="w-5 h-5 fill-[#4cb3ff] text-white" />
              <span>{profile.badge}</span>
              <span aria-hidden>•</span>
              <span className="text-white/80">{profile.location}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Sisa halaman: warna hero memudar ke gelap, khas Spotify */}
      <div
        style={{
          background: `linear-gradient(rgba(0,0,0,0.6), #121212 232px), ${HERO_DARK}`,
        }}
      >
        <section className="px-4 md:px-8 py-6 flex items-center gap-6">
          <a
            ref={playRef}
            href="#about"
            aria-label="Mulai dari Tentang Saya"
            className="w-14 h-14 bg-brand rounded-full flex items-center justify-center hover:scale-105 hover:bg-[#3be477] transition shadow-[0_8px_8px_rgba(0,0,0,0.3)]"
          >
            <Play className="w-6 h-6 text-black fill-black ml-0.5" />
          </a>
          <a
            href="#contact"
            className="px-4 py-1.5 border border-white/50 rounded-full text-white text-sm font-bold hover:border-white hover:scale-105 transition"
          >
            Hubungi saya
          </a>
        </section>

        {/* TENTANG SAYA (gaya kartu "About" artis) */}
        <section id="about" className="px-4 md:px-8 mt-6 scroll-mt-16">
          <h2 className="text-2xl font-bold text-white mb-4">Tentang Saya</h2>
          <div className="relative max-w-2xl aspect-4/5 sm:aspect-16/10 rounded-lg overflow-hidden">
            <Image
              src="/images/Febriel-culture.jpg"
              alt={`Foto ${profile.name}`}
              fill
              loading="eager"
              sizes="(min-width: 768px) 672px, 100vw"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 space-y-3">
              <p className="text-white text-xl md:text-2xl font-bold">
                {profile.status}
              </p>
              <p className="text-white/85 max-w-[60ch] leading-relaxed">
                Lulusan SMK yang terbiasa bekerja dengan komputer, teliti, dan
                senang mempelajari hal baru. Terbuka untuk berbagai bidang,
                siap belajar dari nol, bekerja dalam tim, dan bertanggung jawab
                atas tugas yang diberikan.
              </p>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-8 max-w-4xl">
            {[
              { label: "Keahlian", items: skills },
              { label: "Sikap Kerja", items: softSkills },
            ].map((group) => (
              <div key={group.label}>
                <h3 className="text-white font-bold mb-3">{group.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li
                      key={s}
                      className="px-3 py-1.5 bg-[#2a2a2a] text-white text-sm rounded-full"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* PENGALAMAN (gaya daftar lagu) */}
      <section id="experience" className="px-4 md:px-8 mt-12 max-w-5xl scroll-mt-16">
        <h2 className="text-2xl font-bold text-white mb-4">Pengalaman</h2>
        <div className="grid grid-cols-[16px_1fr] sm:grid-cols-[16px_1fr_auto] md:grid-cols-[16px_4fr_2fr_minmax(110px,1fr)] gap-x-4 px-2 sm:px-4 pb-2 mb-2 border-b border-white/10 text-sm text-gray-400">
          <div>#</div>
          <div>Judul</div>
          <div className="hidden md:block">Tempat</div>
          <div className="hidden sm:flex justify-end">
            <Clock className="w-4 h-4" aria-label="Waktu" />
          </div>
        </div>
        <ol>
          {experiences.map((exp, i) => (
            <li
              key={exp.title}
              className="grid grid-cols-[16px_1fr] sm:grid-cols-[16px_1fr_auto] md:grid-cols-[16px_4fr_2fr_minmax(110px,1fr)] gap-x-4 items-center px-2 sm:px-4 py-2 rounded-md hover:bg-white/10 transition-colors"
            >
              <span className="text-gray-400 tabular-nums">{i + 1}</span>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded bg-[#282828] flex items-center justify-center shrink-0">
                  <exp.icon className="w-5 h-5 text-gray-300" />
                </div>
                <div className="min-w-0">
                  <p className="text-white">{exp.title}</p>
                  <p className="text-sm text-gray-400">{exp.description}</p>
                  <p className="sm:hidden mt-1 text-xs text-gray-400">
                    {exp.date} • {exp.location}
                  </p>
                </div>
              </div>
              <span className="hidden md:block text-sm text-gray-400">
                {exp.location}
              </span>
              <span className="hidden sm:block text-sm text-gray-400 text-right tabular-nums whitespace-nowrap">
                {exp.date}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* KARYA (gaya diskografi) */}
      <section id="projects" className="px-1 md:px-5 mt-12 scroll-mt-16">
        <h2 className="text-2xl font-bold text-white mb-2 px-3">Karya</h2>
        <div className="shelf flex overflow-x-auto snap-x snap-mandatory scroll-px-3 md:grid md:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] md:overflow-visible">
          {projects.map((p) => (
            <AlbumCard
              key={p.title}
              title={p.title}
              subtitle={p.description}
              cover={p.title}
              color={p.color}
              icon={p.icon}
              link={p.link}
            />
          ))}
        </div>
      </section>

      {/* SERTIFIKAT */}
      <section id="certificates" className="px-1 md:px-5 mt-10 scroll-mt-16">
        <h2 className="text-2xl font-bold text-white mb-2 px-3">Sertifikat</h2>
        <div className="shelf flex overflow-x-auto snap-x snap-mandatory scroll-px-3 md:grid md:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] md:overflow-visible">
          {certificates.map((c) => (
            <AlbumCard
              key={c.title}
              title={c.title}
              subtitle={`${c.date} • ${c.issuer}`}
              cover={c.issuer}
              color={c.color}
              icon={c.icon}
              link={c.link}
            />
          ))}
        </div>
      </section>

      {/* KONTAK */}
      <footer id="contact" className="px-4 md:px-8 mt-20 scroll-mt-16">
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h2 className="text-white font-bold text-2xl mb-2">
              Punya lowongan yang cocok?
            </h2>
            <p className="text-gray-400">
              Saya siap untuk wawancara kapan saja. Silakan hubungi saya.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand text-black font-bold hover:scale-105 hover:bg-[#3be477] transition"
            >
              <Mail className="w-5 h-5" />
              Kirim email
            </a>
            {profile.whatsapp && (
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/50 text-white font-bold hover:border-white hover:scale-105 transition"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
