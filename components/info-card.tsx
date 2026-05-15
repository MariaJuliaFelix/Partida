import { ReactNode } from "react";

interface InfoCardProps {
    icon: ReactNode;
    title: string;
    description: string;
}

export default function InfoCard({ icon, title, description }: InfoCardProps) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-7">
        <div className="mb-4">{icon}</div>
        <h3 className="font-semibold text-2xl">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    );
  }