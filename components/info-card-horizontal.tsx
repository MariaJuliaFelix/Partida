import { ReactNode } from "react";

interface InfoCardProps {
    icon: ReactNode;
    iconBg: string;
    title: string;
    description: string;
}

export default function InfoCard({ icon, iconBg, title, description }: InfoCardProps) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-7 m-5">
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white ${iconBg}`}>{icon}</div>
          <div className="flex flex-col justify-center">
            <h3 className="font-semibold text-xl text-[#0F172A]">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
          </div>
        </div>
      </div>
    )
  }