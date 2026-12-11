"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Corona from "@/components/Corona";

// Geser awal bulan (persen dari diameter): sabit matahari terlihat di kiri atas sebelum totalitas.
const REST = { x: 2.8, y: 2.8 };
// Geser maksimum saat bulan mengikuti kursor.
const REACH = 5;

// Gerhana di layar pertama. Di perangkat bermouse bulan mengikuti kursor, jadi sabit dan cincin berlian
// berpindah ke sisi yang terbuka. Saat halaman digulir, bulan kembali menutup penuh: totalitas.
export default function Eclipse() {
  const ref = useRef<HTMLDivElement>(null);
  const px = useSpring(REST.x, { stiffness: 60, damping: 18 });
  const py = useSpring(REST.y, { stiffness: 60, damping: 18 });
  const { scrollY } = useScroll();
  // 1 di puncak halaman, 0 setelah 520px digulir.
  const open = useTransform(scrollY, [0, 520], [1, 0]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      const el = ref.current;
      if (!el || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const clamp = (v: number) => Math.max(-1, Math.min(1, v));
      px.set(clamp((e.clientX - (r.left + r.width / 2)) / (r.width * 1.2)) * REACH);
      py.set(clamp((e.clientY - (r.top + r.height / 2)) / (r.height * 1.2)) * REACH);
    };
    const leave = () => {
      px.set(REST.x);
      py.set(REST.y);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [px, py]);

  const moonX = useTransform([px, open], ([x, o]: number[]) => `${x * o}%`);
  const moonY = useTransform([py, open], ([y, o]: number[]) => `${y * o}%`);
  // Cincin berlian muncul di tepi matahari yang paling terbuka, di seberang arah geser bulan.
  const angle = useTransform([px, py], ([x, y]: number[]) => Math.atan2(-y, -x));
  const beadLeft = useTransform(angle, (a) => `${50 + 50 * Math.cos(a) - 2.25}%`);
  const beadTop = useTransform(angle, (a) => `${50 + 50 * Math.sin(a) - 2.25}%`);
  const beadOpacity = useTransform([px, py, open], ([x, y, o]: number[]) =>
    Math.min(1, (Math.hypot(x, y) * o) / 3),
  );
  const corona = useTransform(open, [1, 0], [0.6, 1]);

  return (
    <div ref={ref} className="relative aspect-square w-full">
      <motion.div style={{ opacity: corona }} className="absolute -inset-[40%] motion-reduce:opacity-100!">
        {/* Dua lapis korona berputar pelan berlawanan arah; lapis kedua bernapas. */}
        <Corona seed={7} className="absolute inset-0 h-full w-full animate-[corona-drift_240s_linear_infinite] motion-reduce:animate-none" />
        <Corona
          seed={23}
          className="absolute inset-0 h-full w-full animate-[corona-drift_300s_linear_infinite_reverse,corona-breathe_7s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
        />
      </motion.div>

      {/* Matahari di belakang: terlihat sebagai sabit sebelum totalitas. */}
      <div className="absolute inset-0 rounded-full bg-light" />

      <motion.div
        style={{ x: moonX, y: moonY }}
        className="absolute inset-0 rounded-full bg-void motion-reduce:transform-none!"
      />

      <motion.span
        aria-hidden
        style={{ left: beadLeft, top: beadTop, opacity: beadOpacity }}
        className="absolute h-[4.5%] w-[4.5%] rounded-full bg-light shadow-[0_0_24px_10px_rgba(246,243,236,0.9),0_0_80px_28px_rgba(246,243,236,0.45)] motion-reduce:hidden"
      />
    </div>
  );
}
