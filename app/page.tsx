import HeroSection from "@/components/sections/HeroSection";
import CharacterSection from "@/components/sections/CharacterSection";
import RecordSection from "@/components/sections/RecordSection";
import StatsSection from "@/components/sections/StatsSection";
import QuoteSection from "@/components/sections/QuoteSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import StorySection from "@/components/sections/StorySection";
import CTASection from "@/components/sections/CTASection";
import FooterSection from "@/components/sections/FooterSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <CharacterSection />
      <RecordSection />
      <StatsSection />
      <QuoteSection />
      <FeaturesSection />
      <StorySection />
      <CTASection />
      <FooterSection />
    </main>
  );
}
