import { CategorySection } from "@/components/category-section";
import { GiftSection } from "@/components/gift-section";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <CategorySection />
        <GiftSection />
      </main>
    </>
  );
}
