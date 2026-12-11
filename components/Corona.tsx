"use client";

import { useEffect, useRef } from "react";

// Korona gerhana digambar sekali di kanvas: ratusan helai cahaya dari tepi piringan, lebih panjang di dua sumbu
// seperti korona asli saat matahari tenang. Acak tapi tetap (seed), jadi bentuknya sama setiap kali dibuka.
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

export default function Corona({ className = "", seed = 7 }: { className?: string; seed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const size = canvas.clientWidth;
      if (!size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.height = Math.round(size * dpr);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      const c = size / 2;
      // Piringan menempati 5/9 lebar kanvas (kanvas 180% dari piringan).
      const R = size / 3.6;
      const rand = rng(seed);

      ctx.clearRect(0, 0, size, size);
      ctx.globalCompositeOperation = "lighter";

      // Cahaya dasar yang memudar dari tepi piringan.
      const glow = ctx.createRadialGradient(c, c, R * 0.98, c, c, R * 1.75);
      glow.addColorStop(0, "rgba(246,243,236,0.85)");
      glow.addColorStop(0.08, "rgba(246,243,236,0.38)");
      glow.addColorStop(0.35, "rgba(246,243,236,0.08)");
      glow.addColorStop(1, "rgba(246,243,236,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);

      // Helai-helai korona.
      const n = 900;
      for (let i = 0; i < n; i++) {
        const a = rand() * Math.PI * 2;
        // Lebih panjang di sumbu ~20° dan ~200° (streamer ekuator).
        const axis = Math.pow(Math.abs(Math.cos(a - 0.35)), 6);
        const len = R * (0.08 + Math.pow(rand(), 2.6) * 0.55 + axis * rand() * 0.7);
        const r0 = R * (0.985 + rand() * 0.02);
        const x0 = c + Math.cos(a) * r0;
        const y0 = c + Math.sin(a) * r0;
        const x1 = c + Math.cos(a + (rand() - 0.5) * 0.04) * (r0 + len);
        const y1 = c + Math.sin(a + (rand() - 0.5) * 0.04) * (r0 + len);
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        const alpha = 0.05 + rand() * 0.22;
        g.addColorStop(0, `rgba(246,243,236,${alpha})`);
        g.addColorStop(1, "rgba(246,243,236,0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 0.4 + rand() * 1.6;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [seed]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
