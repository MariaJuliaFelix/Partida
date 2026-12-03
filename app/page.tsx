import Header from "@/components/header";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import CardsSection, { Cards_Difference } from "@/components/card";
import Steps from "@/components/steps";
import Benefits from "@/components/benefits";
import ForDrivingSchools from "@/components/for-driving-schools";
import Testimonials from "@/components/testimonials";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-[76px] overflow-x-hidden">
        <Hero />
        <CardsSection />
        <section id="solucao">
          <Benefits />
        </section>
        <section id="como-funciona">
          <Steps />
        </section>
        <Cards_Difference />
        <section id="depoimentos">
          <Testimonials />
        </section>
        <section id="para-autoescolas">
          <ForDrivingSchools />
        </section>
      </main>
      <Footer />
    </>
  );
}
