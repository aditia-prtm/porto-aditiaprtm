import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/features/hero";
import { Work } from "@/features/work";
import { About } from "@/features/about";
import { Experience } from "@/features/experience";
import { Contact } from "@/features/contact";

export default function Home() {
  return (
    <>
      {/* Global Editorial Navbar */}
      <Navbar />

      <main className="relative min-h-screen bg-[#09090b]">
        {/* 00 / Hero Section with animated WebGL satin background */}
        <Hero />

        {/* 01-04 / 100% Solid Opaque Content Layer that scrolls over Hero */}
        <div className="relative z-10 w-full bg-[#09090b]">
          {/* 01 / Selected Work Section */}
          <Work />

          {/* 02 / About & Capabilities Section */}
          <About />

          {/* 03 / Experience & Journey Section */}
          <Experience />

          {/* 04 / Contact & Inquiry Section */}
          <Contact />
        </div>
      </main>

      {/* Global Editorial Footer */}
      <Footer />
    </>
  );
}
