import { ReactNode } from "react";

interface InfoCardHorizontalProps {
  icon: ReactNode;
  iconBg: string;
  title: string;
  description: string;
}

export default function InfoCardHorizontal({ icon, iconBg, title, description }: InfoCardHorizontalProps) {
  return (
    <div className="group/card bg-white rounded-2xl shadow-md p-5 sm:p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-xl flex items-center justify-center text-white transition-transform duration-300 group-hover/card:scale-110 ${iconBg}`}>
          {icon}
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="font-semibold text-lg sm:text-xl text-[#0F172A]">{title}</h3>
          <p className="text-sm text-gray-600">{description}</p>
        </div>
      </div>
    </div>
  );
}
