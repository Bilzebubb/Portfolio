"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Check, Copy } from "lucide-react";

// Animasi transform otomatis diredam jika pengunjung memilih "kurangi gerakan".
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

// Tombol salin email; centang sebentar setelah berhasil, jatuh ke mailto jika clipboard ditolak.
export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className={className}
    >
      {done ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
      <span aria-live="polite">{done ? "Tersalin" : "Salin alamat email"}</span>
    </button>
  );
}
