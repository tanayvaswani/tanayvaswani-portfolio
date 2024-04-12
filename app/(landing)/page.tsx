import HeroSection from "@/components/hero/hero-section";
import SkillsSection from "@/components/hero/skills-section";

export default function Home() {
  return (
    <main className="pt-16 flex flex-col items-center justify-center">
      <HeroSection />

      <SkillsSection />
    </main>
  );
}
