import { ReactNode } from "react";

interface InfoCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function InfoCard({ icon, title, description }: InfoCardProps) {
  return (
    <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-7 w-full max-w-xs sm:w-72 shadow-sm ring-1 ring-black/5">
      <div className="w-12 h-12 rounded-xl bg-orange-400 flex items-center justify-center mb-4 shadow-md text-white">
        {icon}
      </div>
      <h3 className="font-bold text-lg text-[#1a2a44] mb-2">{title}</h3>
      <p className="text-sm text-[#1a2a44]/70">{description}</p>
    </div>
  );
}
