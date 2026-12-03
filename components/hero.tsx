import Reveal from "./reveal";

const placas = [
    { icon: "P", label: "PARE" },
    { icon: "P", label: "PROIBIDO" },
    { icon: "⚠", label: "ATENÇÃO" },
    { icon: "V", label: "VIA" },
    { icon: "E", label: "ESCOLA" },
    { icon: "C", label: "CURVA" },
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
                        <div className="bg-orange-400/30 w-full backdrop-blur-md rounded-3xl p-4 sm:p-6 pb-10 sm:pb-12 shadow-2xl border border-white/20">
                            {/* Header do card */}
                            <div className="bg-[#5B7FB8] rounded-2xl p-4 mb-4">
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
                                    <div key={item.label} className="bg-white rounded-xl p-2 sm:p-4 flex flex-col items-center justify-center gap-2 shadow-md transition duration-300 hover:scale-105 hover:-rotate-2 hover:shadow-lg">
                                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#FF8C42] rounded-lg flex items-center justify-center text-white font-bold text-lg sm:text-xl">
                                            {item.icon}
                                        </div>
                                        <span className="text-[10px] sm:text-xs font-semibold text-gray-700">{item.label}</span>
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
