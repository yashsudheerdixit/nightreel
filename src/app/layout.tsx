import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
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
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#070708] font-sans text-[#f4f1ea] antialiased selection:bg-[#f4f1ea]/20 selection:text-[#f4f1ea]">
        {children}
      </body>
    </html>
  );
}
