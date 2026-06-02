import { TrendingUp, DollarSign, Shield, ThumbsUp, Star } from 'lucide-react';

const benefitsData = [
  {
    icon: <TrendingUp />,
    color: "bg-green-500",
    title: "Reduz reprovações drasticamente",
    description: "98% de taxa de aprovação entre nossos usuários. Você vai passar na primeira tentativa.",
    highlight: "98%",
  },
  {
    icon: <DollarSign />,
    color: "bg-blue-500",
    title: "Economize dinheiro real",
    description: "Sem repetir provas, sem pagar taxas extras. Economize centenas de reais em retestes.",
    highlight: "R$ 500+",
  },
  {
    icon: <Shield />,
    color: "bg-orange-400",
    title: "Mais segurança ao dirigir",
    description: "Conhecimento real de placas significa decisões mais rápidas e seguras no trânsito.",
    highlight: "100%",
  },
  {
    icon: <ThumbsUp />,
    color: "bg-red-400",
    title: "Torna o estudo divertido",
    description: "Pare de sofrer com apostilas chatas. Transforme estudo em entretenimento produtivo.",
    highlight: "stars",
  },
];

export default function Benefits() {
  return (
    <section className="py-20 px-6 flex flex-col items-center">
      <h2 className="text-4xl md:text-5xl font-bold text-center text-[#1a2a44]">
        Os benefícios que <span className="text-green-500 italic">você vai sentir</span>
      </h2>
      <p className="text-gray-500 text-lg mt-4">
        Resultados reais que transformam sua experiência na autoescola
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-4xl w-full">
        {benefitsData.map((item, index) => (
          <div key={index} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex gap-4">
            <div className={`w-12 h-12 min-w-12 rounded-xl ${item.color} flex items-center justify-center text-white shadow-md`}>
              {item.icon}
            </div>
            <div>
              <h3 className="font-bold text-[#1a2a44] text-lg">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              {item.highlight === "stars" ? (
                <div className="flex gap-0.5 mt-3 text-orange-400">
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                  <Star size={20} fill="currentColor" />
                </div>
              ) : (
                <p className="text-2xl font-bold text-green-500 mt-3">{item.highlight}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
