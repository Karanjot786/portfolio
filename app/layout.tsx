import type { Metadata } from "next";
import { Syne, Space_Grotesk, JetBrains_Mono, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageTransition } from "@/components/layout/page-transition";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { GlobalEffects } from "@/components/providers/global-effects";
import { BackToTop } from "@/components/shared/back-to-top";
import { Analytics } from "@vercel/analytics/next";
// import { ConsentManager } from "@/components/consent-manager";
import { siteConfig } from "@/config/site.config";
import { seoConfig } from "@/config/seo.config";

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
    default: seoConfig.defaultTitle,
    template: seoConfig.titleTemplate,
  },
  description: seoConfig.defaultDescription,
  keywords: seoConfig.keywords,
  authors: [{ name: siteConfig.author.name }],
  creator: siteConfig.author.name,
  openGraph: {
    type: seoConfig.openGraph.type as "website",
    locale: seoConfig.openGraph.locale,
    url: siteConfig.url,
    siteName: seoConfig.openGraph.siteName,
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    images: seoConfig.openGraph.images,
  },
  twitter: {
    card: seoConfig.twitter.cardType as "summary_large_image",
    title: seoConfig.defaultTitle,
    description: seoConfig.defaultDescription,
    creator: seoConfig.twitter.handle,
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
    <html lang={seoConfig.language} className="dark relative">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased scrollbar-thin`}
      >
        <SmoothScrollProvider>
          <GlobalEffects />
          <BackToTop />
          <div className="relative min-h-screen flex flex-col">
            <Header />
            <main className="flex-1"><PageTransition>{children}</PageTransition></main>
            <Footer />
          </div>
          {/* <ConsentManager /> */}
          <Analytics />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
