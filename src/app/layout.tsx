import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "NightReel — AI Release Page & Promo Kit Studio",
  description:
    "Create minimalist, cinema-grade release pages, press bios, social campaigns, and 7-day launch checklists for independent musicians and filmmakers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="min-h-screen bg-black font-sans text-[#f5f5f7] antialiased selection:bg-white/20 selection:text-white">
        {children}
      </body>
    </html>
  );
}
