import { Star, Quote } from 'lucide-react';
import Reveal from './reveal';

const testimonials = [
  {
    initials: 'MS',
    name: 'Maria Silva',
    sub: 'Aprovada em 2026',
    text: 'Passei de primeira graças ao app! As placas que eu sempre confundia ficaram super claras com os desafios interativos. Recomendo demais!',
  },
  {
    initials: 'JS',
    name: 'João Santos',
    sub: 'Aprovado em 2026',
    text: 'Tentei estudar pelas apostilas e reprovei 2 vezes. Com o app, passei na terceira tentativa com 95% de acertos. Deveria ter usado antes!',
  },
  {
    initials: 'AC',
    name: 'Ana Costa',
    sub: 'Aprovada em 2026',
    text: 'O melhor é que não parece estudo, parece jogo! Estudava todo dia sem perceber. Quando vi, já dominava todas as placas. Sensacional!',
  },
];

const stats = [
  { value: '50.000+', label: 'Alunos aprovados' },
  { value: '98%', label: 'Taxa de aprovação' },
  { value: '4.9/5.0', label: 'Avaliação média' },
  { value: '15.000+', label: 'Avaliações 5 estrelas' },
];

export default function Testimonials() {
  return (
    <section className="bg-[#eef2f7] py-16 px-6">
      <div className="max-w-5xl mx-auto">

        <Reveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e3a5f]">
            O que nossos alunos{' '}
            <span className="text-[#5B7FB8]">estão dizendo</span>
          </h2>
          <p className="text-slate-500 mt-3 text-base">
            Milhares de aprovações e histórias de sucesso
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {testimonials.map(({ initials, name, sub, text }, i) => (
            <Reveal key={name} delay={i * 120}>
            <div className="bg-white rounded-2xl p-6 shadow-sm h-full transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-[#5B7FB8] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                  {initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1e3a5f]">{name}</p>
                  <p className="text-xs text-slate-400">{sub}</p>
                </div>
              </div>

              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <Quote className="w-6 h-6 text-[#d1ddf0] mb-2" />

              <p className="text-sm text-slate-500 leading-relaxed">&ldquo;{text}&rdquo;</p>
            </div>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ value, label }, i) => (
            <Reveal key={label} delay={i * 100}>
            <div className="bg-white rounded-2xl p-5 text-center shadow-sm h-full transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-2xl font-extrabold text-[#5B7FB8]">{value}</p>
              <p className="text-sm text-slate-500 mt-1">{label}</p>
            </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}