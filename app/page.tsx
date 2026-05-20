import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Ecosystem from "@/components/sections/Ecosystem";
import Stats from "@/components/sections/Stats";
import Technology from "@/components/sections/Technology";
import About from "@/components/sections/About";
import Roadmap from "@/components/sections/Roadmap";
import Footer from "@/components/sections/Footer";
export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#06070A] text-white">

      <Navbar />

      <Hero />

      <Stats />

      <Ecosystem />

      <Technology />

      <About />

      <Roadmap />

      <Footer />

    </main>
  );
}