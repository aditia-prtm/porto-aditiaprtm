import Hero from "@/components/Hero";
import Work from "@/components/Work";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-transparent">
      {/* Hero section with WebGL silky satin background */}
      <Hero />

      {/* Selected Work section */}
      <Work />
    </main>
  );
}
