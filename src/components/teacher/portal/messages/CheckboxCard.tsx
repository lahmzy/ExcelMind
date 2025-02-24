import React from "react";

interface CheckboxCardProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (id: string) => void;
}

const CheckboxCard: React.FC<CheckboxCardProps> = ({ id, label, checked, onChange }) => {
  return (
    <div className={`border ${checked ? "border-primary-blue-300" : "border-grey-300"} rounded-[8px] h-[48px] min-w-[103px] px-4 py-2 flex items-center gap-2 cursor-pointer`}>
      <label htmlFor={id} className={` ${checked ? "text-primary-blue-300" : "text-gray-500"} text-xs font-medium cursor-pointer`}>
        {label}
      </label>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={() => onChange(id)}
        className="w-3 h-3 appearance-none border rounded-full checked:bg-primary-blue-300 checked:border-transparent cursor-pointer transition-all"
      />
    </div>
  );
};

export default CheckboxCard;
