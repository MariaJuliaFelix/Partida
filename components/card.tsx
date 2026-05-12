export default function CardsSection() {
  const cardsData = [
    {
      icon: "📕",
      title: "Ensino passivo e chato",
      description: "Apostilas com dezenas de placas para decorar. Sem prática, sem contexto, sem engajamento.",
    },
    {
      icon: "🧠",
      title: "Dificuldade de memorização",
      description: "Placas parecidas se confundem. Sem repetição espacada e prática ativa, o cérebro não fixa.",
    },
    {
      icon: ,
      title: "Reprovações custam caro"
    }
  ];

  function InfoCard({ icon, title, description }) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="mb-4">{icon}</div>
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    );
  }

  return (
    <div className="flex gap-4">
      {cardsData.map((card, index) => (
        <InfoCard key={index} {...card} />
      ))}
    </div>
  );
}