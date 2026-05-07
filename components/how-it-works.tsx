import { BookOpen } from 'lucide-react';

export default function HowItWorks() {
    const cards = [
        { card: 1, img: <BookOpen color="#ffffff" />, step: "Passo 1", title: "Escolha um módulo", text: "Comece com placas de regulamentação, advertência ou indicação."},
        { card: 2, img: <BookOpen />, step: "Passo 2", title: "Aprenda interativamente", text: "Desafios práticos e explicações contextualizadas para cada placa."},
        { card: 3, img: <BookOpen />, step: "Passo 3", title: "Teste seu conhecimento", text: "Quizzes adaptativos que focam nas suas dificuldades."},
        { card: 4, img: <BookOpen />, step: "Passo 4", title: "Evolua de nível", text: "Ganhe pontos, conquistas e desbloqueie novos desafios."}
    ];

    return(
        <section className="bg-white w-full min-h-screen flex items-center justify-center px-4 py-16">
            <div className="">
                <h1 className="">Como funciona em <span className="">4 passos simples</span></h1>
            </div>
            <div className="">
                <p className="">Do zero ao domínio completo das placas de trânsito</p>
            </div>
            <div className="bg-blue-100">
                {cards.map((cards) => (
                    <div key={cards.card} className="">
                        <div className="">{cards.img}</div>
                        <h3 key={cards.step} className="">{cards.step}</h3>
                        <h3 key={cards.title} className="">{cards.title}</h3>
                        <p key={cards.text} className="">{cards.text}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}