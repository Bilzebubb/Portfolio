import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Bodoni Moda: goresan tipis lawan tebal = terang lawan gelap. Sumbu opsz menjaga keterbacaan di ukuran teks.
const serif = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-bodoni" });
// JetBrains Mono hanya untuk ukuran: waktu, tanggal, fase.
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "Febriel Mezia Dinaldi | Portfolio",
  description: "Portfolio Febriel Mezia Dinaldi: fresh graduate Rekayasa Perangkat Lunak dan penggambar.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${serif.variable} ${mono.variable}`}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
