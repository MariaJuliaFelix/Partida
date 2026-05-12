import Hero from "../components/hero";
import Features from "@/components/features";
import CardsSection, { Cards_Difference } from "@/components/card";

export default function Home() {
  return (
    <main>
      <Hero></Hero>
      <CardsSection></CardsSection>
      <Cards_Difference></Cards_Difference>
      <Features></Features>
      
    </main>
  );
}
