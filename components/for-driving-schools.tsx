import type { CSSProperties } from "react";
import { Building2, CircleCheck, Users, TrendingUp, Star, Rocket, ArrowRight, LayoutDashboard } from "lucide-react";
import Reveal from "./reveal";

const stats = [
  { icon: Users, value: "150+", label: "Alunos ativos", tone: "bg-[#5B7FB8]/10 text-[#5B7FB8]" },
  { icon: TrendingUp, value: "95%", label: "Aprovação", tone: "bg-[#FF8C42]/10 text-[#FF8C42]" },
  { icon: Star, value: "4.9", label: "Avaliação", tone: "bg-[#FFB84D]/15 text-[#E9962B]" },
  { icon: Rocket, value: "+32%", label: "Crescimento", tone: "bg-[#22C55E]/10 text-[#16A34A]" },
];

const progress = [
  { label: "Regulamentação", value: 65 },
  { label: "Advertência", value: 92 },
  { label: "Indicação", value: 78 },
];

const checklist = [
  "Aumente a taxa de aprovação dos seus alunos",
  "Reduza o número de aulas extras necessárias",
  "Dashboard para acompanhar o progresso da turma",
  "Material complementar moderno e eficaz",
];

export default function ForDrivingSchools() {
  return (
    <div className="px-4 sm:px-6 py-16">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#3b5998] via-[#5B7FB8] to-[#7B9FD8] max-w-6xl mx-auto shadow-2xl shadow-[#3b5998]/30">
        {/* Luzes decorativas */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#FF8C42] blur-3xl opacity-40 animate-glow-pulse motion-reduce:animate-none" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-white blur-3xl opacity-10" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        <div className="relative grid lg:grid-cols-2 gap-12 lg:gap-16 items-center p-6 sm:p-10 lg:p-14">
          {/* Texto */}
          <Reveal direction="left">
            <div className="inline-flex items-center gap-2 bg-white/15 ring-1 ring-white/25 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white font-medium mb-6">
              <Building2 className="w-4 h-4" />
              <span>Para Autoescolas</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
              Diferencie sua autoescola com <span className="text-[#FFB84D]">tecnologia</span>
            </h2>

            <p className="text-white/85 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              Ofereça aos seus alunos uma ferramenta moderna que aumenta a taxa de aprovação e reduz o tempo de
              formação. Seja a autoescola do futuro.
            </p>

            <ul className="grid sm:grid-cols-2 gap-3 mb-10">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-white/10 ring-1 ring-white/15 p-3 text-sm text-white/95 transition duration-300 hover:bg-white/15 hover:-translate-y-0.5"
                >
                  <CircleCheck className="w-5 h-5 text-[#FFB84D] flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="group inline-flex items-center justify-center gap-2 bg-[#FF8C42] hover:bg-[#FF7A2E] text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-[#FF8C42]/30 transition duration-300 hover:-translate-y-0.5 active:translate-y-0">
                Solicitar Parceria
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center gap-2 text-white font-semibold px-7 py-3.5 rounded-xl ring-1 ring-white/40 hover:bg-white/10 transition duration-300"
              >
                Ver como funciona
              </a>
            </div>
          </Reveal>

          {/* Mock do painel */}
          <Reveal direction="right" delay={150} className="relative">
            <div className="absolute -top-5 -left-3 sm:-left-6 z-10 flex items-center gap-2 bg-white rounded-2xl shadow-xl px-4 py-3 animate-float motion-reduce:animate-none">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#22C55E]/15">
                <TrendingUp className="w-4 h-4 text-[#16A34A]" />
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold text-[#1e3a5f]">+12 aprovados</p>
                <p className="text-xs text-slate-500">este mês</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-5 sm:p-6 pt-10 sm:pt-10 transition duration-500 hover:-translate-y-1">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <LayoutDashboard className="w-5 h-5 text-[#5B7FB8]" />
                  <p className="font-bold text-[#1e3a5f]">Painel da Autoescola</p>
                </div>
                <span className="flex items-center gap-1.5 text-xs font-medium text-[#16A34A] bg-[#22C55E]/10 px-2.5 py-1 rounded-full">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75 animate-ping motion-reduce:animate-none" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
                  </span>
                  Ao vivo
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {stats.map(({ icon: Icon, value, label, tone }) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-slate-100 bg-slate-50 p-4 transition duration-300 hover:border-slate-200 hover:shadow-md"
                  >
                    <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl mb-3 ${tone}`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <p className="text-2xl font-extrabold text-[#1e3a5f] leading-none">{value}</p>
                    <p className="text-xs text-slate-500 mt-1">{label}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-100 p-4 sm:p-5">
                <p className="text-sm font-bold text-[#1e3a5f] mb-4">Progresso da Turma</p>
                <div className="flex flex-col gap-4">
                  {progress.map(({ label, value }, i) => (
                    <div key={label}>
                      <div className="flex justify-between text-xs text-slate-600 mb-1.5">
                        <span>{label}</span>
                        <span className="font-bold text-[#1e3a5f]">{value}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#FFB84D] to-[#FF8C42] w-0 transition-[width] duration-1000 ease-out group-data-[visible=true]/reveal:w-[var(--w)] motion-reduce:transition-none"
                          style={{ "--w": `${value}%`, transitionDelay: `${400 + i * 150}ms` } as CSSProperties}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
