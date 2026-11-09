import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/features/hero";
import { Work } from "@/features/work";
import { About } from "@/features/about";
import { Services } from "@/features/services";
import { Contact } from "@/features/contact";

export default function Home() {
  return (
    <>
      {/* Global Editorial Navbar */}
      <Navbar />

      <main className="relative min-h-screen bg-transparent">
        {/* 00 / Hero Section with animated WebGL satin background */}
        <Hero />

        {/* 01 / Selected Work Section */}
        <Work />

        {/* 02 / About & Experience Section */}
        <About />

        {/* 03 / Services & Capabilities Section */}
        <Services />

        {/* 04 / Contact & Inquiry Section */}
        <Contact />
      </main>

      {/* Global Editorial Footer */}
      <Footer />
    </>
  );
}

