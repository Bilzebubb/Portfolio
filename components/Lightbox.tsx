"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { drawings, certificates } from "@/lib/data";

type Item = { src: string; title: string; sub?: string };

function Lightbox({ items, index, onChange }: { items: Item[]; index: number | null; onChange: (i: number | null) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback(
    (d: number) => index !== null && onChange((index + d + items.length) % items.length),
    [index, items.length, onChange],
  );

  useEffect(() => {
    if (index === null) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      prev?.focus();
    };
    // Fokus dan kunci gulir hanya saat dibuka/ditutup, bukan setiap ganti gambar.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index === null]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go, onChange]);

  const item = index === null ? null : items[index];

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-90 flex flex-col bg-void/97 text-light"
          onClick={() => onChange(null)}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-10">
            <span className="measure text-light/65">
              {index! + 1} / {items.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => onChange(null)}
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-light/10"
            >
              <X className="h-5 w-5" aria-hidden />
              <span className="sr-only">Tutup</span>
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={item.src}
                className="absolute inset-4 md:inset-x-24"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                drag={items.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1);
                  else if (info.offset.x > 80) go(-1);
                }}
              >
                <Image src={item.src} alt={item.title} fill sizes="100vw" draggable={false} className="object-contain" />
              </motion.div>
            </AnimatePresence>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-light/30 hover:bg-light hover:text-void md:flex"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden />
                  <span className="sr-only">Sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-light/30 hover:bg-light hover:text-void md:flex"
                >
                  <ArrowRight className="h-5 w-5" aria-hidden />
                  <span className="sr-only">Berikutnya</span>
                </button>
              </>
            )}
          </div>

          <div className="px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-center md:px-10">
            <p className="text-2xl italic">{item.title}</p>
            {item.sub && <p className="measure mt-2 text-light/65">{item.sub}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Galeri: tiap gambar dipajang sebagai pelat bernomor dengan keterangan teknik dan tahun.
export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const items = drawings.map((d) => ({ src: d.src, title: d.title, sub: `${d.medium} · ${d.year}` }));
  const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const single = drawings.length === 1;

  return (
    <>
      <ul className={single ? "" : "gap-10 sm:columns-2 lg:columns-3"}>
        {drawings.map((d, i) => (
          <li key={d.src} className={single ? "" : "mb-12 break-inside-avoid"}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className={`group block w-full text-left ${single ? "grid gap-6 md:grid-cols-[minmax(0,auto)_minmax(0,1fr)] md:items-start md:gap-12" : ""}`}
            >
              <span className={`block overflow-hidden border border-void/15 ${single ? "md:h-[min(70vh,40rem)]" : ""}`}>
                <Image
                  src={d.src}
                  alt={`${d.title}, ${d.medium.toLowerCase()}`}
                  width={d.width}
                  height={d.height}
                  sizes={single ? "(min-width: 768px) 70vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  className={`grayscale transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] ${single ? "h-auto w-full md:h-full md:w-auto" : "h-auto w-full"}`}
                />
              </span>
              <span className="mt-4 block md:mt-0">
                <span className="block text-3xl italic underline-offset-4 group-hover:underline">{d.title}</span>
                <span className="measure mt-2 block opacity-70">
                  Pelat {roman[i] ?? i + 1} · {d.medium} · {d.year}
                </span>
                {single && (
                  <span className="mt-10 block max-w-[28ch] text-lg opacity-70">
                    Gambar-gambar lain sedang dikerjakan dan akan dipajang di sini satu per satu.
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
      {!single && (
        <p className="mt-14 max-w-[52ch] text-lg opacity-70">
          Gambar-gambar lain sedang dikerjakan dan akan dipajang di sini satu per satu.
        </p>
      )}
      <Lightbox items={items} index={index} onChange={setIndex} />
    </>
  );
}

const isImage = (link: string) => /\.(jpe?g|png|webp|gif)$/i.test(link);

// Sertifikat: yang berupa gambar dibuka di lightbox, tautan lain di tab baru, "#" = belum ada berkas.
export function Certificates() {
  const [index, setIndex] = useState<number | null>(null);
  const images = certificates
    .filter((c) => isImage(c.link))
    .map((c) => ({ src: c.link, title: c.title, sub: `${c.issuer} · ${c.date}` }));

  return (
    <>
      <ul className="border-t border-void/20">
        {certificates.map((c) => {
          const row = (
            <>
              <span className="measure opacity-60 md:w-28 md:shrink-0">{c.date}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-xl leading-snug md:text-2xl">{c.title}</span>
                <span className="mt-1 block opacity-65">{c.issuer}</span>
              </span>
              {c.link !== "#" ? (
                <span className="label flex items-center gap-1.5">
                  {isImage(c.link) ? "Lihat" : "Buka"}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
              ) : (
                <span className="label opacity-65">Berkas belum diunggah</span>
              )}
            </>
          );
          const cls = "group flex w-full flex-col gap-2 py-6 text-left md:flex-row md:items-baseline md:gap-10";
          return (
            <li key={c.title} className="border-b border-void/20">
              {isImage(c.link) ? (
                <button type="button" onClick={() => setIndex(images.findIndex((i) => i.src === c.link))} className={cls}>
                  {row}
                </button>
              ) : c.link !== "#" ? (
                <a href={c.link} target="_blank" rel="noreferrer" className={cls}>
                  {row}
                </a>
              ) : (
                <div className={cls}>{row}</div>
              )}
            </li>
          );
        })}
      </ul>
      <Lightbox items={images} index={index} onChange={setIndex} />
    </>
  );
}
