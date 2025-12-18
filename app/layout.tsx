import type { Metadata } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Karanjot | Full Stack Developer & Open-Source Contributor",
    template: "%s | Karanjot",
  },
  description:
    "Full Stack Developer and Open-Source Contributor. Building beautiful, accessible, and performant web experiences with React, Next.js, and TypeScript.",
  keywords: [
    "Full Stack Developer",
    "Open Source",
    "React",
    "Next.js",
    "TypeScript",
    "Web Developer",
    "UI Components",
  ],
  authors: [{ name: "Karanjot" }],
  creator: "Karanjot",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://karanjot.dev",
    siteName: "Karanjot",
    title: "Karanjot | Full Stack Developer & Open-Source Contributor",
    description:
      "Full Stack Developer and Open-Source Contributor. Building beautiful, accessible, and performant web experiences.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karanjot | Full Stack Developer",
    description:
      "Full Stack Developer and Open-Source Contributor. Building beautiful, accessible, and performant web experiences.",
    creator: "@karanjot",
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
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased scrollbar-thin`}
      >
        <SmoothScrollProvider>
          <div className="relative min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
