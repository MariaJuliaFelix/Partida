import Image from 'next/image';
import { Download, Play, CircleCheck } from 'lucide-react';
import Reveal from './reveal';

export default function Footer() {
  return (
    <footer>
      {/* CTA Section */}
      <div className="bg-gradient-to-b from-[#3b5998] to-[#1e3a5f] w-full py-20 px-6">
        <Reveal className="flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white max-w-xl">
          Comece agora e <span className="text-orange-400 italic">passe com confiança</span>
        </h2>
        <p className="text-white/80 text-lg mt-4 max-w-lg">
          Junte-se a mais de 50.000 alunos que já dominaram as placas de trânsito e passaram na prova de primeira.
        </p>

        <div className="flex gap-4 mt-8 flex-wrap justify-center">
          <button className="bg-orange-400 hover:bg-orange-500 text-white font-semibold px-8 py-3 rounded-full flex items-center gap-2 shadow-lg shadow-orange-400/30 transition duration-300 hover:-translate-y-0.5">
            <Download size={18} />
            Baixar App Grátis
            <span>&rsaquo;</span>
          </button>
          <a href="#como-funciona" className="border border-white/40 text-white font-semibold px-8 py-3 rounded-full flex items-center gap-2 hover:bg-white/10 transition">
            <Play size={18} />
            Ver Como Funciona
          </a>
        </div>

        <div className="flex gap-6 mt-6 text-white/70 text-sm flex-wrap justify-center">
          <span className="flex items-center gap-1"><CircleCheck size={14} /> Grátis para começar</span>
          <span className="flex items-center gap-1"><CircleCheck size={14} /> Sem cartão de crédito</span>
          <span className="flex items-center gap-1"><CircleCheck size={14} /> Cancele quando quiser</span>
        </div>
        </Reveal>
      </div>

      {/* Footer Links */}
      <div className="bg-[#1a1a2e] text-white py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
          {/* Logo + description */}
          <div className="max-w-xs">
            <Image src="/logo.png" alt="Partida" width={48} height={48} className="mb-3" />
            <p className="text-sm text-gray-400">O jeito mais inteligente de aprender placas de trânsito.</p>
          </div>

          {/* Links columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-16">
            <div>
              <h4 className="font-semibold mb-3">Produto</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#solucao" className="hover:text-white transition">Funcionalidades</a></li>
                <li><a href="#" className="hover:text-white transition">Preços</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Sobre nós</a></li>
                <li><a href="#para-autoescolas" className="hover:text-white transition">Parcerias</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Termos de uso</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-gray-700 text-center text-sm text-gray-500">
          © 2026 Partida. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
