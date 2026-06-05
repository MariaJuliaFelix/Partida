import Footer from "@/components/footer";
import Hero from "@/components/hero";
import CardsSection, { Cards_Difference } from "@/components/card";
import Steps from "@/components/steps";
import Benefits from "@/components/benefits";

export default function Home() {
  return (
    <main className="pt-20">
      <Header></Header>
      <Hero></Hero>
      <CardsSection></CardsSection>
      <Steps />
      <Cards_Difference></Cards_Difference>
      <Benefits />
      <Footer></Footer>
    </main>
  );
}
