import { Rocket, Zap, Trophy, Target, Brain } from "lucide-react";
import InfoCardHorizontal from "./info-card-horizontal";
import Reveal from "./reveal";
import SignQuiz from "./sign-quiz";

const cardsBenefits = [
  {
    icon: <Zap />,
    iconBg: "bg-gradient-to-br from-[#5E7AC4] to-[#86A3D8]",
    title: "Aprendizado Ativo",
    description: "Desafios interativos, quizzes e simulações que mantêm você engajado e focado.",
  },
  {
    icon: <Trophy />,
    iconBg: "bg-gradient-to-br from-[#FFB36B] to-[#FF8C42]",
    title: "Gamificação Total",
    description: "Ganhe pontos, desbloqueie conquistas, suba de nível e compita com amigos.",
  },
  {
    icon: <Target />,
    iconBg: "bg-gradient-to-br from-[#86A3D8] to-[#5E7AC4]",
    title: "Situações Reais",
    description: "Pratique placas em contextos de trânsito real, preparando-se para a prova e a vida.",
  },
  {
    icon: <Brain />,
    iconBg: "bg-gradient-to-br from-[#FF8C42] to-[#FFB36B]",
    title: "Memorização Científica",
    description: "Repetição espaçada e técnicas comprovadas para fixar o conhecimento.",
  },
];

export default function Benefits() {
  return (
    <section className="bg-[#F1F5F9] w-full py-16 px-4 sm:px-6 overflow-hidden">
      <Reveal className="flex flex-col justify-center items-center gap-8">
        <div className="bg-[#ECFDF3] gap-2 px-4 py-2 rounded-full text-sm inline-flex items-center justify-center">
          <Rocket strokeWidth={2} color="#22C55E" size={18} />
          <span className="text-[#22C55E] font-semibold">Solução Inteligente</span>
        </div>

        <div className="flex flex-col justify-center items-center space-y-6">
          <h2 className="text-[#0F172A] text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-center">
            Aprenda <span className="text-[#5E7AC4]">jogando</span>. <span className="text-[#ff8c42]">Memorize praticando</span>.
          </h2>
          <p className="text-[#64748B] text-lg md:text-xl max-w-3xl text-center leading-relaxed">
            Nosso app transforma o aprendizado de placas em uma experiência gamificada, interativa e eficaz.
          </p>
        </div>
      </Reveal>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-12 justify-center items-center mt-12">
        <div className="w-full max-w-xl flex flex-col gap-4">
          {cardsBenefits.map((card, i) => (
            <Reveal key={card.title} direction="left" delay={i * 100}>
              <InfoCardHorizontal {...card} />
            </Reveal>
          ))}
        </div>

        <Reveal direction="right" delay={150} className="w-full max-w-[520px]">
          <SignQuiz />
        </Reveal>
      </div>
    </section>
  );
}
