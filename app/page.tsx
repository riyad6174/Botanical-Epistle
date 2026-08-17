import Hero from "./components/Hero";
import CategoryCards from "./components/CategoryCards";
import GiftCTA from "./components/GiftCTA";
import RareExoticCollections from "./components/RareExoticCollections";
import PlantGiftBox from "./components/PlantGiftBox";
import LettersFromNature from "./components/LettersFromNature";
import SeedToGrowCup from "./components/SeedToGrowCup";
import CTASection from "./components/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryCards />
      <GiftCTA />
      <RareExoticCollections />
      <PlantGiftBox />
      <LettersFromNature />
      <SeedToGrowCup />
      <CTASection />
    </>
  );
}
