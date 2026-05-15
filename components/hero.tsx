export default function Hero(){
    return(
        <section className="bg-gradient-to-b from-[#5B7FB8] to-[#7B9FD8] w-full min-h-screen flex items-center justify-center px-4 py-16 relative overflow-hidden">
            {/* Efeito de blur no fundo */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/30 to-transparent backdrop-blur-sm"></div>
            
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Lado esquerdo - Texto */}
                <div className="text-white space-y-6">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
                        <span className="text-xl">✓</span>
                        <span>Aprovação garantida</span>
                    </div>
                    
                    <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                        Aprenda placas de trânsito <span className="text-[#FFB84D]">sem decoreba</span>
                    </h1>
                    
                    <p className="text-lg text-white/90 leading-relaxed">
                        Transforme o estudo em diversão. Domine todas as placas com gamificação, pratique situações reais e passe na prova com confiança.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button className="bg-[#FF8C42] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#FF7A2E] transition-all shadow-lg flex items-center justify-center gap-2">
                            <span>↓</span>
                            Baixar App Grátis
                        </button>
                        <button className="bg-transparent border-2 border-white/50 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                            <span>▶</span>
                            Ver Como Funciona
                        </button>
                    </div>
                    
                    <div className="flex items-center gap-8 pt-8">
                        <div>
                            <div className="text-4xl font-bold text-[#FFB84D]">98%</div>
                            <div className="text-sm text-white/70">Taxa de aprovação</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-[#FFB84D]">50mil+</div>
                            <div className="text-sm text-white/70">Alunos aprovados</div>
                        </div>
                        <div className="flex gap-1">
                            <div className="w-10 h-10 rounded-full bg-[#FF8C42] border-2 border-white"></div>
                            <div className="w-10 h-10 rounded-full bg-[#FF8C42] border-2 border-white -ml-3"></div>
                            <div className="w-10 h-10 rounded-full bg-[#FF8C42] border-2 border-white -ml-3"></div>
                            <div className="w-10 h-10 rounded-full bg-[#FF8C42] border-2 border-white -ml-3"></div>
                            <div className="w-10 h-10 rounded-full bg-white/30 border-2 border-white -ml-3 flex items-center justify-center text-xs">+5</div>
                        </div>
                    </div>
                </div>
                
                <div className="flex items-center justify-center">
                    <div className="relative">
                        {/* Badge "Sequência 7 dias" */}
                        <div className="absolute -top-4 right-8 bg-[#FF8C42] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg z-20">
                            Sequência 7 dias
                        </div>
                        
                        {/* Card principal */}
                        <div className="bg-[orange]/30 w-[600px] backdrop-blur-md rounded-3xl p-6 shadow-10xl-[white] border border-white/20">
                            {/* Header do card */}
                            <div className="bg-[#5B7FB8] rounded-2xl p-4 mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-white font-semibold">Nível 12</span>
                                    <span className="text-[#FFB84D]">🏆</span>
                                </div>
                                <div className="w-full bg-white/30 rounded-full h-3 mb-2">
                                    <div className="bg-gradient-to-r from-[#FFB84D] to-[#FF8C42] h-3 rounded-full" style={{width: '75%'}}></div>
                                </div>
                                <p className="text-white/80 text-xs">750/1000 XP para próximo nível</p>
                            </div>
                            
                            {/* Grid de placas */}
                            <div className="grid grid-cols-3 gap-5 mb-4">
                                {[
                                    { icon: 'P', label: 'PARE' },
                                    { icon: 'P', label: 'PROIBIDO' },
                                    { icon: '⚠', label: 'ATENÇÃO' },
                                    { icon: 'V', label: 'VIA' },
                                    { icon: 'E', label: 'ESCOLA' },
                                    { icon: 'C', label: 'CURVA' }
                                ].map((item, i) => (
                                    <div key={i} className="bg-white rounded-xl p-4 flex flex-col items-center justify-center gap-2 shadow-md">
                                        <div className="w-12 h-12 bg-[#FF8C42] rounded-lg flex items-center justify-center text-white font-bold text-xl">
                                            {item.icon}
                                        </div>
                                        <span className="text-xs font-semibold text-gray-700">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                            
                            {/* Badge pontos */}
                            <div className="absolute bg-[#FF8C42] w-[180px] text-white px-4 py-2 rounded-full text-sm font-semibold text-center">
                                +250 pontos hoje!
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
