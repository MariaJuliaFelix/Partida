import Footer from "@/components/footer";
import Hero from "@/components/hero";
import CardsSection, { Cards_Difference } from "@/components/card";

export default function Home() {
  return (
    <main>
      <Hero></Hero>
      <CardsSection></CardsSection>
      <Cards_Difference></Cards_Difference>
      <Footer></Footer>
    </main>
  );
}
