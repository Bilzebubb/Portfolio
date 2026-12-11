"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Corona from "@/components/Corona";

// Kontak ketiga: totalitas berakhir. Cincin berlian menyala di tepi bulan, lalu cahaya meluas dari titik itu
// sampai seluruh layar terang. Bagian sesudahnya (sisi terang) menyambung tanpa jahitan.
export default function ThirdContact() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const bead = useTransform(p, [0.05, 0.3], [0, 1]);
  const beadScale = useTransform(p, [0.05, 0.3, 0.42], [0.2, 1, 1.6]);
  // Titik keluarnya cahaya: tepi kanan atas bulan (bulan bergerak ke kiri, matahari muncul di kanan).
  const radius = useTransform(p, [0.32, 0.92], [0, 150]);
  const clip = useTransform(radius, (r) => `circle(${r}vmax at calc(50% + min(15vw, 15vh) * 0.71) calc(50% - min(15vw, 15vh) * 0.71))`);
  const lineOut = useTransform(p, [0.2, 0.4], [1, 0]);
  const lineIn = useTransform(p, [0.6, 0.85], [0, 1]);

  return (
    <>
    {/* Versi tanpa gerak untuk pengguna yang memilih "kurangi gerakan". */}
    <div className="side-light hidden min-h-[60vh] items-center justify-center px-5 text-center motion-reduce:flex">
      <p className="max-w-[18ch] text-5xl leading-[1.05] md:text-7xl">
        Totalitas berakhir. <em>Cahaya kembali.</em>
      </p>
    </div>
    <div ref={ref} aria-hidden className="relative h-[260vh] motion-reduce:hidden">
      <div className="sticky top-0 h-dvh overflow-hidden">
        {/* Gelap: bulan menutup penuh, korona di sekelilingnya. */}
        <div className="absolute inset-0 flex items-center justify-center bg-void">
          <div className="relative size-[min(30vw,30vh)]">
            <div className="absolute -inset-[40%]">
              <Corona seed={19} className="absolute inset-0 h-full w-full animate-[corona-drift_240s_linear_infinite] motion-reduce:animate-none" />
              <Corona
                seed={31}
                className="absolute inset-0 h-full w-full animate-[corona-drift_300s_linear_infinite_reverse,corona-breathe_7s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
              />
            </div>
            <div className="absolute inset-0 rounded-full bg-void shadow-[0_0_0_1px_rgba(246,243,236,0.9)]" />
            <motion.span
              aria-hidden
              style={{ opacity: bead, scale: beadScale }}
              className="absolute right-[12.4%] top-[12.4%] h-[7%] w-[7%] rounded-full bg-light shadow-[0_0_30px_14px_rgba(246,243,236,0.95),0_0_120px_40px_rgba(246,243,236,0.5)]"
            />
          </div>
          <motion.p style={{ opacity: lineOut }} className="absolute inset-x-0 bottom-[12vh] text-center text-3xl italic md:text-4xl">
            Totalitas.
          </motion.p>
        </div>

        {/* Terang: lingkaran cahaya yang meluas dari cincin berlian. */}
        <motion.div style={{ clipPath: clip }} className="side-light absolute inset-0 flex items-center justify-center px-5">
          <motion.p style={{ opacity: lineIn }} className="max-w-[16ch] text-center text-5xl leading-[1.05] md:text-7xl">
            Lalu cahaya <em>kembali</em>.
          </motion.p>
        </motion.div>
      </div>
    </div>
    </>
  );
}
