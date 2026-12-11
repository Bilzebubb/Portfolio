// Ikon fase gerhana: matahari (lingkaran) yang tertutup bulan sebanyak `cover` (0 = terang penuh, 1 = total).
// Memakai currentColor agar ikut terbalik di sisi terang.
export default function PhaseGlyph({ cover, size = 14, id }: { cover: number; size?: number; id: string }) {
  const r = 6;
  const dx = (1 - cover) * 2 * r + (cover < 1 ? 0.6 : 0);
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden className="shrink-0">
      <defs>
        <mask id={`m-${id}`}>
          <rect width="16" height="16" fill="white" />
          <circle cx={8 + dx} cy="8" r={r} fill="black" />
        </mask>
      </defs>
      <circle cx="8" cy="8" r={r + 1.2} fill="none" stroke="currentColor" strokeWidth="0.8" opacity={cover === 1 ? 1 : 0.5} />
      <circle cx="8" cy="8" r={r} fill="currentColor" mask={`url(#m-${id})`} />
    </svg>
  );
}
