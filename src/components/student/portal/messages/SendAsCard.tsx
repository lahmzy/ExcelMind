import { useMessageStore } from "@/store/message-store";
import { LucideIcon } from "lucide-react";
import { StaticImageData } from "next/image";
import React, { FC } from "react";

interface SendAsCardProps {
  value: string;
  label: string;
  icon: React.ReactNode;
}

const SendAsCard: FC<SendAsCardProps> = ({ value, label, icon }) => {
  const { selectedSaveAs, toggleSelectedSaveAs } = useMessageStore();

  const checked = selectedSaveAs.includes(value)
  return (
    <div className={`border ${checked ? "border-warning-yellow" : ""} border-grey-300 rounded-lg px-4 py-2 h-12 flex items-center gap-2 cursor-pointer`}>
      <div className="flex items-center gap-2">
        <span className={` ${checked ? "text-warning-yellow" : "text-primary-blue-200"} text-xs`}>{icon}</span>
        <label htmlFor={value} className={`text-xs font-semibold ${checked ? "text-warning-yellow" : "text-em-black"} cursor-pointer`}>
          {label}
        </label>
      </div>
      <input
        type="checkbox"
        id={value}
        checked={checked}
        onChange={() => toggleSelectedSaveAs(value)}
        className="w-3 h-3 appearance-none border rounded-full checked:bg-warning-yellow checked:border-transparent cursor-pointer transition-all"
      />
    </div>
  );
};

export default SendAsCard;
