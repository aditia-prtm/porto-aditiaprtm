import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditia Pratama — Creative Developer & UI Engineer",
  description:
    "Portfolio of Aditia Pratama, crafting high-performance digital products that feel effortless.",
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
      <body className="min-h-full bg-[#09090b] text-[#ededed] font-sans overflow-x-hidden selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
