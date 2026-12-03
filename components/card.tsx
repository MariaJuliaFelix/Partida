import { Brain, BookOpen, DollarSign, Smartphone, Route } from "lucide-react";
import InfoCard from "./info-card";
import Reveal from "./reveal";

export default function CardsSection() {
  const cardsData = [
    {
      icon: <BookOpen />,
      title: "Ensino passivo e chato",
      description: "Apostilas com dezenas de placas para decorar. Sem prática, sem contexto, sem engajamento.",
    },
    {
      icon: <Brain />,
      title: "Dificuldade de memorização",
      description: "Placas parecidas se confundem. Sem repetição espaçada e prática ativa, o cérebro não fixa.",
    },
    {
      icon: <DollarSign />,
      title: "Reprovações custam caro",
      description: "Cada reprovação significa mais aulas, mais taxas, mais tempo perdido. E mais frustração.",
    },
  ];

  return (
    <section className="py-16 md:py-20 px-6 flex flex-col items-center">
      <Reveal className="flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold text-center text-[#0F172A] max-w-3xl leading-tight">
        Reprovar custa caro. <span className="text-orange-400">E é frustrante.</span>
      </h2>
      <p className="text-lg md:text-xl text-center text-gray-600 max-w-2xl mt-6">
        Você estuda horas com apostilas chatas, tenta decorar placas sem contexto, e na hora da prova...{" "}
        <span className="font-bold">branco total.</span>
      </p>
      </Reveal>
      <div className="flex flex-wrap gap-6 mt-10 justify-center w-full">
        {cardsData.map((card, i) => (
          <Reveal key={card.title} delay={i * 120} className="w-full max-w-xs sm:w-72">
            <InfoCard {...card} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Cards_Difference() {
  const cardsData_Difference = [
    {
      icon: <Smartphone />,
      title: "Gamificação Estilo Jogo",
      description: "Experiência visual e interativa que lembra os melhores jogos mobile. Viciante, mas educativo.",
    },
    {
      icon: <Brain />,
      title: "Aprendizado Contextual",
      description: "Cada placa é apresentada em situações reais de trânsito. Você aprende o significado, não decora.",
    },
    {
      icon: <Route />,
      title: "Preparação Real",
      description: "Não apenas para passar na prova, mas para dirigir com segurança pelo resto da vida.",
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-[#7BA4D4] to-[#5B8BC4] py-16 md:py-20 px-6 flex flex-col items-center">
      <Reveal className="flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold text-center text-white">
        Por que somos <span className="text-orange-400">diferentes</span>
      </h2>
      <p className="text-white/85 text-lg text-center mt-4 max-w-lg">
        Não somos apenas mais um app de estudos. Somos uma revolução no aprendizado.
      </p>
      </Reveal>
      <div className="flex gap-6 mt-10 justify-center flex-wrap w-full">
        {cardsData_Difference.map((card, i) => (
          <Reveal key={card.title} delay={i * 120} className="w-full max-w-xs sm:w-72">
            <InfoCard {...card} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
