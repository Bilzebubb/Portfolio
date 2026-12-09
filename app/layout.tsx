import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import PlayerBar from "@/components/PlayerBar";

// Figtree: font terbuka yang paling dekat dengan huruf geometris khas Spotify.
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  title: "Febriel Mezia Dinaldi | Portfolio",
  description: "Portfolio Profesional",
};

// viewport-fit=cover agar navigasi bawah bisa memakai area aman (safe area) di iPhone.
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={figtree.variable}>
      <body
        className="font-sans bg-black text-gray-200 antialiased h-dvh flex flex-col overflow-hidden selection:bg-brand selection:text-black"
      >
        {/* Main Application Container */}
        <div className="flex flex-1 min-h-0">
          {/* Sidebar Kiri */}
          <Sidebar />

          {/* Konten Utama (Scrollable) */}
          <main
            id="scroller"
            className="flex-1 overflow-y-auto bg-[#121212] md:rounded-lg md:m-2 md:ml-0 relative"
          >
            {children}
          </main>
        </div>

        {/* Player Bar Bawah */}
        <PlayerBar />
      </body>
    </html>
  );
}
