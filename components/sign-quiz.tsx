"use client";

import { useState } from "react";
import { Zap, Clock, RotateCcw } from "lucide-react";
import TrafficSign, { type SignId } from "./traffic-signs";

const pergunta = "Qual placa indica “Proibido estacionar”?";
const correta: SignId = "proibido-estacionar";

const opcoes: { letra: string; id: SignId }[] = [
  { letra: "A", id: "proibido-parar-estacionar" },
  { letra: "B", id: "proibido-estacionar" },
  { letra: "C", id: "velocidade-60" },
  { letra: "D", id: "pare" },
];

export default function SignQuiz() {
  const [escolha, setEscolha] = useState<SignId | null>(null);
  const acertou = escolha === correta;

  function estiloOpcao(id: SignId) {
    if (escolha === null) return "bg-slate-50 border-slate-200 hover:border-[#5E7AC4] hover:bg-white hover:-translate-y-0.5";
    if (id === correta && acertou) return "bg-[#22C55E]/10 border-[#22C55E] ring-2 ring-[#22C55E]/40";
    if (id === escolha) return "bg-red-50 border-red-400 animate-shake motion-reduce:animate-none";
    return "bg-slate-50 border-slate-200 opacity-60 hover:opacity-100";
  }

  return (
    <div className="relative">
      {escolha && (
        <div
          key={escolha}
          role="status"
          className={`absolute -top-4 right-4 sm:-top-6 sm:-right-6 z-20 px-4 py-2 rounded-xl text-sm font-semibold shadow-lg text-white animate-pop motion-reduce:animate-none ${
            acertou ? "bg-[#22C55E]" : "bg-[#FF8C42]"
          }`}
        >
          {acertou ? "Acertou! +10 XP" : "Quase! Tente de novo"}
        </div>
      )}

      <div className="bg-gradient-to-br from-[#5E7AC4] to-[#86A3D8] rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col justify-between">
        <div className="bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-3 sm:p-5 mb-4 flex-1">
          <div className="flex items-center justify-between mb-3 p-2">
            <span className="text-white font-semibold text-lg">Desafio Diário</span>
            <span className="text-[#FFB84D]">
              <Zap size={24} />
            </span>
          </div>

          <div className="bg-white rounded-xl p-4 sm:p-5 mb-4">
            <p className="mb-1 text-gray-800 text-base font-medium">{pergunta}</p>
            <p className="mb-4 text-xs text-slate-500">Toque em uma das placas para responder.</p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {opcoes.map(({ letra, id }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setEscolha(id)}
                  aria-pressed={escolha === id}
                  className={`relative border-2 rounded-xl p-3 sm:p-4 flex flex-col items-center justify-center gap-2 transition duration-200 ${estiloOpcao(id)}`}
                >
                  <span className="absolute top-2 left-2 text-xs font-bold text-slate-400">{letra}</span>
                  <TrafficSign id={id} className="w-14 h-14 sm:w-16 sm:h-16" />
                </button>
              ))}
            </div>

            {escolha && (
              <button
                type="button"
                onClick={() => setEscolha(null)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E7AC4] hover:text-[#3b5998] transition"
              >
                <RotateCcw size={14} />
                Responder de novo
              </button>
            )}
          </div>

          <div className="flex items-center mb-2 gap-2">
            <Clock strokeWidth={2} color="white" size={16} />
            <p className="text-white/80 text-sm">00:45 restantes</p>
          </div>
        </div>

        <div className="flex gap-3 sm:gap-4">
          <div className="flex-1 flex flex-col items-center justify-center text-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-4 sm:p-5">
            <span className="text-[#FFB84D] font-bold text-lg">{acertou ? 157 : 156}</span>
            <p className="text-white/80 text-sm">Placas dominadas</p>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-4 sm:p-5">
            <span className="text-[#FFB84D] font-bold text-lg">92%</span>
            <p className="text-white/80 text-sm">Precisão</p>
          </div>
        </div>
      </div>
    </div>
  );
}
