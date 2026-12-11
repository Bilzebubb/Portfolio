"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { sections, profile } from "@/lib/data";
import PhaseGlyph from "@/components/PhaseGlyph";

// mix-blend-difference: teks terang di atas hitam, otomatis gelap di atas sisi terang.
export default function Nav() {
  const [active, setActive] = useState<string | null>(null);
  // Posisi tiap bagian pada jalur (0..1 dari panjang gulir), dihitung dari tata letak sebenarnya.
  const [stops, setStops] = useState<number[]>([]);
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 220, damping: 32 });
  const top = useTransform(smooth, (v) => `${v * 100}%`);
  // Label digantung di atas penanda; dijepit agar tidak keluar dari ujung atas rel.
  const labelTop = useTransform(smooth, (v) => `max(${v * 100}%, 10rem)`);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const els = sections.map((s) => document.getElementById(s.id));
    els.forEach((el) => el && io.observe(el));
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setStops(els.map((el) => (el && max > 0 ? Math.min(1, el.offsetTop / max) : 0)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const current = sections.find((s) => s.id === active);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-light mix-blend-difference">
        <div className="mx-auto flex h-16 max-w-360 items-center justify-between px-5 md:px-10 lg:px-16">
          <a href="#top" className="label pointer-events-auto whitespace-nowrap py-3">
            {profile.shortName}
          </a>
          <nav aria-label="Fase halaman" className="pointer-events-auto">
            <ul className="flex items-center gap-1 lg:gap-6">
              {sections.map((s) => {
                const on = active === s.id;
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={on ? "location" : undefined}
                      title={s.title}
                      className={`label flex h-11 min-w-9.5 items-center justify-center gap-2.5 transition-opacity duration-300 lg:min-w-0 ${
                        on ? "opacity-100" : "opacity-55 hover:opacity-100"
                      }`}
                    >
                      <PhaseGlyph cover={s.cover} id={`nav-${s.id}`} size={on ? 16 : 13} />
                      <span className="sr-only lg:not-sr-only">{s.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      {/* Rel kontak di tepi kanan (desktop), di luar area isi: penanda wajik mengikuti posisi gulir. */}
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-10 right-7 top-24 z-40 hidden w-px bg-light/45 text-light mix-blend-difference lg:block"
      >
        {sections.map((s, i) => (
          <span
            key={s.id}
            className="absolute -left-1 h-px w-2 bg-light"
            style={{ top: `${(stops[i] ?? i / (sections.length - 1)) * 100}%` }}
          />
        ))}
        {/* Hanya penanda yang berlabel: fase dan nama bagian yang sedang dibaca. */}
        <motion.span style={{ top }} className="absolute -left-1 -mt-1 h-2.25 w-2.25 rotate-45 bg-light" />
        <motion.span
          style={{ top: labelTop }}
          className="measure absolute right-3 -mt-3 -translate-y-full whitespace-nowrap text-[0.625rem] [writing-mode:vertical-rl]"
        >
          {current ? `${current.contact} · ${current.title}` : ""}
        </motion.span>
      </div>
    </>
  );
}
