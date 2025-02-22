import React from "react";

interface CheckboxCardProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (id: string) => void;
}

const CheckboxCard: React.FC<CheckboxCardProps> = ({ id, label, checked, onChange }) => {
  return (
    <div className="border border-gray-300 rounded-lg px-4 py-2 flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={() => onChange(id)}
        className="w-5 h-5 accent-blue-500 cursor-pointer"
      />
      <label htmlFor={id} className="text-gray-700 font-medium cursor-pointer">
        {label}
      </label>
    </div>
  );
};

export default CheckboxCard;
