import {Rocket, Zap, Trophy, Target, Brain, Clock} from 'lucide-react';
import InfoCardHorizontal from './info-card-horizontal';

export default function Benefits(){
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
        description: "Ganhe pontos, desbloqueie conquistas, suba de nível e compete com amigos.",
    },
    {
        icon: <Target />,
        iconBg: "bg-gradient-to-br from-[#86A3D8] to-[#5E7AC4]",
        title: "Situações Reais",
        description: "Pratique placas em contextos de trânsito real, preparando-se para a prova e a vida."
    },
    {
        icon: <Brain />,
        iconBg: "bg-gradient-to-br from-[#FF8C42] to-[#FFB36B]",
        title: "Memorização Científica",
        description: "Repetição espaçada e técnicas comprovadas para fixar o conhecimento."
    }
  ];

    return(
    <section className="bg-[#F1F5F9] w-full py-16 px-4">
        <div className="flex flex-col justify-center items-center gap-8">
            <div className="bg-[#ECFDF3] gap-2 px-4 py-2 rounded-full text-sm inline-flex items-center justify-center">
                <Rocket strokeWidth={2} color="#22C55E" />
                <label className="text-[#22C55E] font-semibold">
                    Solução Inteligente
                </label>
            </div>

            <div className="flex flex-col justify-center items-center space-y-6">
                <h2 className="text-[#0F172A] text-4xl lg:text-5xl font-bold leading-tight">
                    Aprenda <span className="text-[#5E7AC4]">jogando</span>. <span className="text-[#ff8c42]">Memorize praticando</span>.
                </h2>
                <p className="text-[#64748B] text-xl max-w-3xl text-center leading-relaxed">
                    Nosso app transforma o aprendizado de placas em uma experiência gamificada, interativa e eficaz.
                </p>
            </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 justify-center items-center mt-12">
            <div>
                {cardsBenefits.map((card, index) => (
                    <InfoCardHorizontal key={index} {...card} />
                ))}
            </div>

            <div className="lg:w-[520px]">
                <div className="relative h-full">
                    <div className="absolute -top-6 -right-6 bg-[#FF8C42] text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg z-20">
                        Acertou!
                    </div>
                    
                    <div className="bg-gradient-to-br from-[#5E7AC4] to-[#86A3D8] rounded-3xl p-6 shadow-2xl border flex flex-col justify-between">
                        <div className="bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-5 mb-4 flex-1">
                            <div className="flex items-center justify-between mb-3 p-2">
                                <span className="text-white font-semibold text-lg">Desafio Diário</span>
                                <span className="text-[#FFB84D]"><Zap size={24} /></span>
                            </div>
                            <div className="bg-white border border-slate-200 rounded-xl p-5 mb-4">
                                <p className="mb-4 text-gray-700 text-base">Qual placa indica "Proibido estacionar"?</p>
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    {[
                                        { label: 'A' },
                                        { label: 'B' },
                                        { label: 'C' },
                                        { label: 'D' },
                                    ].map((item, i) => (
                                        <div key={i} className="bg-slate-100 border border-slate-300 rounded-xl p-5 flex flex-col items-center justify-center gap-2 shadow-md hover:bg-slate-200">
                                            <span className="text-sm font-semibold text-gray-700">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center mb-2 gap-2">
                                <Clock strokeWidth={2} color="white" size={16} />
                                <p className="text-white/80 text-sm">00:45 restantes</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-1 flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-5">
                                <span className="text-[#FFB84D] font-bold text-lg">156</span>
                                <p className="text-white/80 text-sm">Placas dominadas</p>
                            </div>
                            <div className="flex-1 flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm shadow-md shadow-black/5 rounded-2xl p-5">
                                <span className="text-[#FFB84D] font-bold text-lg">92%</span>
                                <p className="text-white/80 text-sm">Precisão</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </section>
    )
}   