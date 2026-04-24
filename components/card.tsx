export default function CardsSection() {
  const cardsData = [
    {
      icon: "📕",
      title: "Ensino passivo e chato",
      description: "Sem prática, sem contexto, sem engajamento.",
    },
    {
      icon: "🧠",
      title: "Dificuldade de memorização",
      description: "Sem repetição espaçada, o cérebro não fixa.",
    },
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