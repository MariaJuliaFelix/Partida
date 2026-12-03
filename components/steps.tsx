import { BookOpen, Zap, Target, Trophy } from 'lucide-react';
import Reveal from "./reveal";

const stepsData = [
  {
    icon: <BookOpen />,
    color: "bg-[#3b5998]",
    step: "PASSO 01",
    title: "Escolha um módulo",
    description: "Comece com placas de regulamentação, advertência ou indicação.",
  },
  {
    icon: <Zap />,
    color: "bg-orange-400",
    step: "PASSO 02",
    title: "Aprenda interativamente",
    description: "Desafios práticos e explicações contextualizadas para cada placa.",
  },
  {
    icon: <Target />,
    color: "bg-orange-300",
    step: "PASSO 03",
    title: "Teste seu conhecimento",
    description: "Quizzes adaptativos que focam nas suas dificuldades.",
  },
  {
    icon: <Trophy />,
    color: "bg-orange-200",
    step: "PASSO 04",
    title: "Evolua de nível",
    description: "Ganhe pontos, conquistas e desbloqueie novos desafios.",
  },
];

export default function Steps() {
  return (
    <section className="py-16 md:py-20 px-6 flex flex-col items-center bg-[#f5f5f5]">
      <Reveal className="flex flex-col items-center">
      <h2 className="text-3xl md:text-5xl font-bold text-center text-[#1a2a44]">
        Como funciona em <span className="text-orange-400">4 passos simples</span>
      </h2>
      <p className="text-gray-500 text-lg mt-4 text-center">
        Do zero ao domínio completo das placas de trânsito
      </p>
      </Reveal>

      <div className="flex gap-4 mt-12 flex-wrap justify-center">
        {stepsData.map((item, index) => (
          <Reveal key={item.step} delay={index * 120} className="w-full max-w-xs sm:w-60">
          <div className="group/card relative bg-white rounded-2xl p-6 w-full h-full shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            {index < stepsData.length - 1 && (
              <span className="absolute top-1/2 -right-3 text-gray-300 text-xl hidden md:block">&rsaquo;</span>
            )}
            <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4 text-white shadow-md transition-transform duration-300 group-hover/card:scale-110 group-hover/card:-rotate-6`}>
              {item.icon}
            </div>
            <span className="text-xs font-semibold text-orange-400 uppercase tracking-wide">
              {item.step}
            </span>
            <h3 className="font-bold text-[#1a2a44] mt-1 mb-2">{item.title}</h3>
            <p className="text-sm text-gray-500">{item.description}</p>
          </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
