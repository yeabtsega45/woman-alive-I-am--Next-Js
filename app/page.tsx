import Navbar from "@/components/layout/Navbar";
import ContextCreator from "@/components/sections/ContextCreator";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <Navbar />
      <Hero />
      <ContextCreator />
    </main>
  );
}
