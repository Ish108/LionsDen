import type { Metadata } from "next";
import { Anton, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lion's Den Fight Club — #1 Mixed Martial Arts School in India",
  description:
    "Train with active professional fighters across Delhi NCR & Bengaluru. MMA, Muay Thai, Wrestling, BJJ, Boxing, Kids Self-Defense & 12-Week Transformation. 4.8★ (234+ reviews). Book your free trial pass.",
  metadataBase: new URL("https://www.lionsdenfightclub.com"),
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Lion's Den Fight Club",
    "MMA classes in Delhi",
    "MMA academy Amar Colony Lajpat Nagar",
    "Muay Thai training Delhi NCR",
    "MMA gym Chhatarpur South Delhi",
    "MMA classes Ghaziabad Raj Nagar",
    "MMA training Faridabad Sector 42",
    "MMA gym Mayur Vihar",
    "MMA academy BTM Layout Bengaluru",
    "Boxing classes India",
    "Brazilian Jiu Jitsu India",
    "Kids martial arts self defense Delhi Bengaluru",
    "12 week body transformation combat fitness",
  ],
  authors: [{ name: "Vijay Saini — Lion's Den Fight Club" }],
  publisher: "Lion's Den Fight Club Pvt. Ltd.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Lion's Den Fight Club — Best MMA Training Classes & Academy in India",
    description:
      "Forged in Iron. Crowned in Gold. Train MMA, Muay Thai, Boxing, Wrestling & BJJ with active pro fighters across 6 Indian branches.",
    type: "website",
    locale: "en_IN",
    siteName: "Lion's Den Fight Club",
    images: [
      {
        url: "/images/og-lionsden.jpg",
        width: 1200,
        height: 630,
        alt: "Lion's Den Fight Club — Forged in Iron. Crowned in Gold.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lion's Den Fight Club — #1 MMA Academy in India",
    description:
      "All instruction comes from champions. Book your 1-day Free Trial Pass in Delhi NCR or Bengaluru.",
    images: ["/images/og-lionsden.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#08090A] text-[#F4F2EC] antialiased">{children}</body>
    </html>
  );
}
