import Reveal from "./reveal";
import TrafficSign, { type SignId } from "./traffic-signs";

const placas: { id: SignId; label: string; done: boolean }[] = [
    { id: "pare", label: "Pare", done: true },
    { id: "proibido-estacionar", label: "Proibido estacionar", done: true },
    { id: "velocidade-60", label: "Velocidade máx.", done: true },
    { id: "curva-direita", label: "Curva à direita", done: true },
    { id: "semaforo", label: "Semáforo", done: false },
    { id: "lombada", label: "Lombada", done: false },
];

export default function Hero() {
    return (
        <section className="bg-gradient-to-b from-[#5B7FB8] to-[#7B9FD8] w-full lg:min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 relative overflow-hidden">
            {/* Efeito de blur no fundo */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/30 to-transparent backdrop-blur-sm"></div>

            <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Lado esquerdo - Texto */}
                <Reveal direction="left" className="text-white space-y-6 text-center lg:text-left">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                        <span className="text-xl">✓</span>
                        <span>Aprovação garantida</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                        Aprenda placas de trânsito <span className="text-[#FFB84D]">sem decoreba</span>
                    </h1>

                    <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                        Transforme o estudo em diversão. Domine todas as placas com gamificação, pratique situações reais e passe na prova com confiança.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
                        <button className="bg-[#FF8C42] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#FF7A2E] transition-all duration-300 shadow-lg shadow-[#FF8C42]/30 hover:-translate-y-0.5 flex items-center justify-center gap-2">
                            <span>↓</span>
                            Baixar App Grátis
                        </button>
                        <a
                            href="#como-funciona"
                            className="bg-transparent border-2 border-white/50 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                        >
                            <span>▶</span>
                            Ver Como Funciona
                        </a>
                    </div>

                    <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-8">
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-[#FFB84D]">98%</div>
                            <div className="text-sm text-white/70">Taxa de aprovação</div>
                        </div>
                        <div>
                            <div className="text-3xl sm:text-4xl font-bold text-[#FFB84D]">50mil+</div>
                            <div className="text-sm text-white/70">Alunos aprovados</div>
                        </div>
                        <div className="flex">
                            <div className="w-10 h-10 rounded-full bg-[#FF8C42] border-2 border-white"></div>
                            <div className="w-10 h-10 rounded-full bg-[#FF8C42] border-2 border-white -ml-3"></div>
                            <div className="w-10 h-10 rounded-full bg-[#FF8C42] border-2 border-white -ml-3"></div>
                            <div className="w-10 h-10 rounded-full bg-[#FF8C42] border-2 border-white -ml-3"></div>
                            <div className="w-10 h-10 rounded-full bg-white/30 border-2 border-white -ml-3 flex items-center justify-center text-xs">+5</div>
                        </div>
                    </div>
                </Reveal>

                <Reveal direction="right" delay={200} className="flex items-center justify-center w-full">
                    <div className="relative w-full max-w-[600px] animate-float-slow motion-reduce:animate-none">
                        {/* Badge "Sequência 7 dias" */}
                        <div className="absolute -top-4 right-4 sm:right-8 bg-[#FF8C42] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg z-20">
                            Sequência 7 dias
                        </div>

                        {/* Card principal */}
                        <div className="bg-white/15 w-full backdrop-blur-md rounded-3xl p-4 sm:p-6 pb-10 sm:pb-12 shadow-2xl shadow-[#1e3a5f]/30 ring-1 ring-white/30">
                            {/* Header do card */}
                            <div className="bg-[#1e3a5f]/60 rounded-2xl p-4 mb-4 ring-1 ring-white/10">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-white font-semibold">Nível 12</span>
                                    <span className="text-[#FFB84D]">🏆</span>
                                </div>
                                <div className="w-full bg-white/30 rounded-full h-3 mb-2">
                                    <div className="bg-gradient-to-r from-[#FFB84D] to-[#FF8C42] h-3 rounded-full" style={{ width: "75%" }}></div>
                                </div>
                                <p className="text-white/80 text-xs">750/1000 XP para próximo nível</p>
                            </div>

                            {/* Grid de placas */}
                            <div className="grid grid-cols-3 gap-2 sm:gap-5">
                                {placas.map((item) => (
                                    <div
                                        key={item.id}
                                        className={`relative bg-white rounded-xl p-2 sm:p-4 flex flex-col items-center justify-center gap-2 shadow-md transition duration-300 hover:scale-105 hover:-rotate-2 hover:shadow-lg ${
                                            item.done ? "" : "opacity-70"
                                        }`}
                                    >
                                        {item.done && (
                                            <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#22C55E] text-[9px] font-bold text-white" aria-label="Dominada">
                                                ✓
                                            </span>
                                        )}
                                        <TrafficSign id={item.id} className="w-11 h-11 sm:w-14 sm:h-14" />
                                        <span className="text-[10px] sm:text-xs font-semibold text-gray-700 text-center leading-tight">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Badge pontos */}
                        <div className="absolute -bottom-4 left-4 sm:left-8 bg-[#FF8C42] text-white px-4 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                            +250 pontos hoje!
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
