import type { Metadata } from "next";
import { spaceGrotesk } from "@/lib/fonts";
import { portfolio } from "@/data/portfolio";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.seo.url),
  title: {
    default: portfolio.seo.title,
    template: `%s | ${portfolio.profile.name}`,
  },
  description: portfolio.seo.description,
  keywords: portfolio.seo.keywords,
  authors: [{ name: portfolio.profile.name, url: portfolio.seo.url }],
  creator: portfolio.profile.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/logo.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolio.seo.url,
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    siteName: portfolio.seo.title,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.seo.title,
    description: portfolio.seo.description,
    creator: "@aditia_prtm",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-[#09090b] text-[#ededed] font-sans overflow-x-clip selection:bg-white selection:text-black">
        <Preloader />
        <ScrollProgress />
        <NoiseOverlay />
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

