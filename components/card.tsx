import { Brain, BookOpen, DollarSign, Smartphone, Road } from 'lucide-react';
import InfoCard from './info-card'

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
      description: "Placas parecidas se confundem. Sem repetição espacada e prática ativa, o cérebro não fixa.",
    },
    {
      icon: <DollarSign />,
      title: "Reprovações custam caro",
      description: "Cada reprovação significa mais aulas, mais taxas, mais tempo perdido. E mais frustração."
    }
  ];



  return (
    <div className="h-[500px] p-11 flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-center mt-8">
        Reprovar custa caro. <span className="text-[orange]">E é frustrante.</span>
      </h1>
      <p className="text-lg text-center p-6 text-[22px] text-gray-600 w-[45%]">
        Você estuda horas com apostilas chatas, tenta decorar placas sem contexto, e na hora da prova... <span className="font-bold">branco total.</span>
      </p>
      <div className="flex gap-8 w-[60%] h-auto  justify-center">
        {cardsData.map((card, index) => (
          <InfoCard key={index} {...card} />
        ))}
      </div>
    </div>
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
      icon: <Road />,
      title: "Preparação Real",
      description: "Não apenas para passar na prova, mas para dirigir com segurança pelo resto da vida."
    }
  ];



  return (
    <div className="w-auto bg-cyan-600 h-[500px] p-11 flex flex-col items-center justify-center">
      <h1 className='text-5xl font-bold text-center mt-8 pt-20 text-white'>Por que somos <span className='text-orange-500'>diferentes</span></h1>
      <p className="text-white text-lg text-center p-6 text-[22px] w-[45%]">Não somos apenas mais um app de estudos. Somos uma revolução no aprendizado.</p>
      <div className="flex gap-8 w-[60%] h-auto  justify-center text-white pb-20">
        {cardsData_Difference.map((card, index) => (
          <InfoCard key={index} {...card} />
        ))}
      </div>
    </div>
  );
}

