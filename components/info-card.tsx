import { ReactNode } from "react";

interface InfoCardProps {
    icon: ReactNode;
    title: string;
    description: string;
}

export default function InfoCard({ icon, title, description }: InfoCardProps) {
    return (
      <div className="bg-[#FFF5] rounded-2xl shadow-lg p-7 mt-2">
        <div className="w-12 h-12 rounded-[10px] bg-[#FFA500] justify-center flex items-center mb-4 shadow-md">
          <div>{icon}</div>
        </div>
        <h3 className="font-semibold text-2xl mb-2">{title}</h3>
        <p className="text-lg">{description}</p>
      </div>
    );
  }