import { Building2, CircleCheck, Rocket, Users, TrendingUp, Award } from 'lucide-react';

const stats = [
  { icon: <Users className="w-6 h-6 text-[#FFB84D]" />, label: '150+ Alunos' },
  { icon: <TrendingUp className="w-6 h-6 text-[#FFB84D]" />, label: '95% Aprovação' },
  { icon: <Award className="w-6 h-6 text-[#FFB84D]" />, label: 'Top Rated' },
  { icon: <Rocket className="w-6 h-6 text-[#FFB84D]" />, label: 'Crescimento' },
];

const progress = [
  { label: 'Regulamentação', value: 65 },
  { label: 'Advertência', value: 92 },
  { label: 'Indicação', value: 78 },
];

const checklist = [
  'Aumente a taxa de aprovação dos seus alunos',
  'Reduza o número de aulas extras necessárias',
  'Dashboard para acompanhar o progresso da turma',
  'Material complementar moderno e eficaz',
];

export default function ForDrivingSchools() {
  return (
    <div className="px-4 sm:px-6 py-12">
    <div className="bg-gradient-to-br from-[#5B7FB8] to-[#7B9FD8] rounded-3xl p-6 sm:p-10 lg:p-12 max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-white font-medium mb-6">
            <Building2 className="w-4 h-4" />
            <span>Para Autoescolas</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
            Diferencie sua<br />autoescola com<br />tecnologia
          </h2>

          <p className="text-white/85 text-sm leading-relaxed mb-6 max-w-sm">
            Ofereça aos seus alunos uma ferramenta moderna que aumenta a taxa de aprovação
            e reduz o tempo de formação. Seja a autoescola do futuro.
          </p>

          <ul className="flex flex-col gap-3 mb-8">
            {checklist.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                <CircleCheck className="w-5 h-5 text-[#FFB84D] flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <button className="w-full sm:w-auto justify-center inline-flex items-center gap-2 bg-[#ff8c42] hover:bg-[#FF7A2E] transition-colors text-white font-bold text-sm px-7 py-3.5 rounded-xl">
            Solicitar Parceria
            <span>›</span>
          </button>
        </div>
            
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-5 flex-shrink-0 w-full lg:w-[320px] flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-3">
                {stats.map(({ icon, label }) => (
                <div
                    key={label}
                    className="bg-[#5B7FB8]/5 backdrop-blur-sm rounded-2xl p-4 flex flex-col text-center items-center gap-2"
                >
                    {icon}
                    <span className="text-white text-sm font-semibold">{label}</span>
                </div>
                ))}
            </div>

            <div className="bg-[#5B7FB8]/5 backdrop-blur-sm rounded-2xl p-5">
                <p className="text-[#1e3a5f] text-sm font-bold mb-4">Progresso da Turma</p>
                <div className="flex flex-col gap-3">
                    {progress.map(({ label, value }) => (
                        <div key={label}>
                            <div className="flex justify-between text-xs text-[#1e3a5f] mb-1.5">
                                <span>{label}</span>
                                <span className="font-bold text-[#1e3a5f]">{value}%</span>
                            </div>
                            <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                <div
                                className="bg-gradient-to-r from-[#FFB84D] to-[#FF8C42] h-1.5 rounded-full"
                                style={{ width: `${value}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            </div>
        </div>
    </div>
    </div>
  );
}