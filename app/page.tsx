import Image from "next/image";
import { Header } from "@/components/ui/Header";
import { Hero } from "@/components/ui/Hero";
import { CategorySection } from "@/components/ui/CategorySection";
import { RecommendationSection } from "@/components/ui/RecommendationSection";
import { RecentViewSection } from "@/components/ui/RecentViewSection";
import { Cta } from "@/components/ui/Cta";
import { OfferSection } from "@/components/ui/OfferSection";

export default function Home() {
  return (
    <>

      <main className="pt-26 md:pt-[104px]">
        <Hero />
        <CategorySection />
        <RecommendationSection />
        <RecentViewSection />
        <OfferSection />
        <Cta />
      </main>
    </>
  );
}
