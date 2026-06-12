import Header from "@/components/header";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import CardsSection, { Cards_Difference } from "@/components/card";
import Steps from "@/components/steps";
import Benefits from "@/components/benefits";
import DriveSchools from "@/components/drive-school";

export default function Home() {
  return (
    <main className="pt-20">
      <Header></Header>
      <Hero></Hero>
      <CardsSection></CardsSection>
      <Benefits />
      <Steps />
      <Cards_Difference></Cards_Difference>
      <DriveSchools></DriveSchools>
      <Footer></Footer>
    </main>
  );
}
