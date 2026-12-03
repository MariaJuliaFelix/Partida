/**
 * Placas de trânsito brasileiras desenhadas em SVG (padrão do CTB / Contran).
 * Vetoriais: ficam nítidas em qualquer tamanho e não dependem de imagens externas.
 */

import type { ReactNode } from "react";

const RED = "#C8102E";
const YELLOW = "#FFCC00";
const BLACK = "#111111";

export type SignId =
  | "pare"
  | "proibido-estacionar"
  | "proibido-parar-estacionar"
  | "velocidade-60"
  | "curva-direita"
  | "semaforo"
  | "lombada";

interface SignProps {
  id: SignId;
  className?: string;
}

/** Moldura das placas de regulamentação: círculo branco com borda vermelha */
function Regulation({ children }: { children: ReactNode }) {
  return (
    <>
      <circle cx="50" cy="50" r="45" fill="white" stroke={RED} strokeWidth="9" />
      {children}
    </>
  );
}

/** Moldura das placas de advertência: losango amarelo com borda preta */
function Warning({ children }: { children: ReactNode }) {
  return (
    <>
      <rect x="17" y="17" width="66" height="66" rx="5" transform="rotate(45 50 50)" fill={YELLOW} stroke={BLACK} strokeWidth="4" />
      {children}
    </>
  );
}

const signs: Record<SignId, { title: string; content: ReactNode }> = {
  pare: {
    title: "R-1 Parada obrigatória",
    content: (
      <>
        <polygon points="29.3,2 70.7,2 98,29.3 98,70.7 70.7,98 29.3,98 2,70.7 2,29.3" fill={RED} />
        <polygon
          points="31,7 69,7 93,31 93,69 69,93 31,93 7,69 7,31"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <text
          x="50"
          y="59"
          textAnchor="middle"
          fill="white"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="25"
        >
          PARE
        </text>
      </>
    ),
  },
  "proibido-estacionar": {
    title: "R-6a Proibido estacionar",
    content: (
      <Regulation>
        <text x="50" y="68" textAnchor="middle" fill={BLACK} fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="50">
          E
        </text>
        <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="9" />
      </Regulation>
    ),
  },
  "proibido-parar-estacionar": {
    title: "R-6c Proibido parar e estacionar",
    content: (
      <Regulation>
        <text x="50" y="68" textAnchor="middle" fill={BLACK} fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="50">
          E
        </text>
        <line x1="22" y1="22" x2="78" y2="78" stroke={RED} strokeWidth="9" />
        <line x1="78" y1="22" x2="22" y2="78" stroke={RED} strokeWidth="9" />
      </Regulation>
    ),
  },
  "velocidade-60": {
    title: "R-19 Velocidade máxima permitida",
    content: (
      <Regulation>
        <text x="50" y="59" textAnchor="middle" fill={BLACK} fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="34">
          60
        </text>
        <text x="50" y="75" textAnchor="middle" fill={BLACK} fontFamily="Arial, Helvetica, sans-serif" fontWeight="600" fontSize="11">
          km/h
        </text>
      </Regulation>
    ),
  },
  "curva-direita": {
    title: "A-2b Curva à direita",
    content: (
      <Warning>
        <path d="M44 74 V54 Q44 40 57 40" fill="none" stroke={BLACK} strokeWidth="7" strokeLinecap="round" />
        <polygon points="55,29 69,40 55,51" fill={BLACK} />
      </Warning>
    ),
  },
  semaforo: {
    title: "A-14 Semáforo à frente",
    content: (
      <Warning>
        <rect x="40" y="25" width="20" height="50" rx="5" fill={BLACK} />
        <circle cx="50" cy="35" r="5.5" fill="#E10600" />
        <circle cx="50" cy="50" r="5.5" fill={YELLOW} />
        <circle cx="50" cy="65" r="5.5" fill="#16A34A" />
      </Warning>
    ),
  },
  lombada: {
    title: "A-18 Saliência ou lombada",
    content: (
      <Warning>
        <path d="M22 62 H37 Q50 36 63 62 H78" fill="none" stroke={BLACK} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
      </Warning>
    ),
  },
};

export default function TrafficSign({ id, className = "w-12 h-12" }: SignProps) {
  const sign = signs[id];
  return (
    <svg viewBox="0 0 100 100" className={`${className} drop-shadow-sm`} role="img" aria-label={sign.title}>
      <title>{sign.title}</title>
      {sign.content}
    </svg>
  );
}
