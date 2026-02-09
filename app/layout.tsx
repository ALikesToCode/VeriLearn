import type { Metadata } from "next";
import { IBM_Plex_Mono, Oxanium } from "next/font/google";
import "./globals.css";

const sans = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"]
});

const serif = Oxanium({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "VeriLearn Exam Pack",
  description: "Evidence-backed exam prep from lecture playlists.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
