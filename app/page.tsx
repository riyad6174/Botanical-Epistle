import Header from "./components/Header";
import Hero from "./components/Hero";
import CategoryCards from "./components/CategoryCards";
import GiftCTA from "./components/GiftCTA";
import RareExoticCollections from "./components/RareExoticCollections";
import PlantGiftBox from "./components/PlantGiftBox";
import LettersFromNature from "./components/LettersFromNature";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        <Hero />
        <CategoryCards />
        <GiftCTA />
        <RareExoticCollections />
        <PlantGiftBox />
        <LettersFromNature />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}