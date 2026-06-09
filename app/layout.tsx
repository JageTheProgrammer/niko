import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Niko Heinonen | Video Production Portfolio",
    template: "%s | Niko Heinonen",
  },
  description:
    "Portfolio of Niko Heinonen — specializing in narrative filmmaking, interview production, and lifestyle storytelling. Explore videos, posts, and creative work.",
  keywords: [
    "Niko Heinonen",
    "video production",
    "filmmaker",
    "portfolio",
    "cinematography",
    "interview production",
    "lifestyle storytelling",
    "video editor",
    "narrative filmmaking",
  ],
  authors: [{ name: "Niko Heinonen" }],
  creator: "Niko Heinonen",
  publisher: "Niko Heinonen",

  metadataBase: new URL("https://your-domain.com"),

  openGraph: {
    title: "Niko Heinonen | Video Production Portfolio",
    description:
      "Explore narrative filmmaking, interviews, and lifestyle video production by Niko Heinonen.",
    url: "https://your-domain.com",
    siteName: "Niko Heinonen Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Niko Heinonen Portfolio Preview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Niko Heinonen | Video Production Portfolio",
    description:
      "Narrative filmmaking, interviews, and lifestyle storytelling portfolio.",
    images: ["/og-image.jpg"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
