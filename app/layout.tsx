import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const title = "Partida | Aprenda placas de trânsito sem decoreba";
const description =
  "App gamificado para aprender placas de trânsito e passar na prova teórica do Detran com confiança.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "pt_BR",
    siteName: "Partida",
    images: [{ url: "/logo.png", width: 500, height: 500, alt: "Partida" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={geist.variable}>
      <body className={geist.className}>{children}</body>
    </html>
  );
}
