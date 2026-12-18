import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import AppleSnakeSection from "@/components/sections/AppleSnakeSection";
import CertaintySection from "@/components/sections/CertaintySection";
import ContextCreator from "@/components/sections/ContextCreator";
import Hero from "@/components/sections/Hero";
import StoryRewriteSection from "@/components/sections/StoryRewriteSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Navbar />
      <Hero />
      <ContextCreator />
      <AppleSnakeSection />
      <CertaintySection />
      <StoryRewriteSection />
      <Footer />
    </main>
  );
}
