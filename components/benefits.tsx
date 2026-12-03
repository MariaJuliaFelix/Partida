import { Rocket, Zap, Trophy, Target, Brain, Clock } from "lucide-react";
import InfoCardHorizontal from "./info-card-horizontal";
import Reveal from "./reveal";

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

const opcoes = ["A", "B", "C", "D"];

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
          <div className="relative">
            <div className="absolute -top-4 right-4 sm:-top-6 sm:-right-6 animate-float motion-reduce:animate-none bg-[#FF8C42] text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg z-20">
              Acertou!
            </div>

            <div className="bg-gradient-to-br from-[#5E7AC4] to-[#86A3D8] rounded-3xl p-4 sm:p-6 shadow-2xl border flex flex-col justify-between">
              <div className="bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-3 sm:p-5 mb-4 flex-1">
                <div className="flex items-center justify-between mb-3 p-2">
                  <span className="text-white font-semibold text-lg">Desafio Diário</span>
                  <span className="text-[#FFB84D]">
                    <Zap size={24} />
                  </span>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 mb-4">
                  <p className="mb-4 text-gray-700 text-base">Qual placa indica &ldquo;Proibido estacionar&rdquo;?</p>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-2">
                    {opcoes.map((label) => (
                      <div
                        key={label}
                        className="bg-slate-100 border border-slate-300 rounded-xl p-4 sm:p-5 flex flex-col items-center justify-center gap-2 shadow-md transition duration-200 hover:bg-slate-200 hover:scale-[1.03] cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-gray-700">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center mb-2 gap-2">
                  <Clock strokeWidth={2} color="white" size={16} />
                  <p className="text-white/80 text-sm">00:45 restantes</p>
                </div>
              </div>
              <div className="flex gap-3 sm:gap-4">
                <div className="flex-1 flex flex-col items-center justify-center text-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-4 sm:p-5">
                  <span className="text-[#FFB84D] font-bold text-lg">156</span>
                  <p className="text-white/80 text-sm">Placas dominadas</p>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-4 sm:p-5">
                  <span className="text-[#FFB84D] font-bold text-lg">92%</span>
                  <p className="text-white/80 text-sm">Precisão</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
