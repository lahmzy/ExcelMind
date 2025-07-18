'use client'
import { X } from "lucide-react";
import React, { FC } from "react";

export interface ForwardToProps {
  id: string;
  label?: string;
  name?: string;
  handleRemove?: (id: string) => void;
  showRemove?: boolean;
  className?: string;
}

const ForwardToCard: FC<ForwardToProps> = ({ id, label, handleRemove, showRemove = "true", className }) => {
  return (
    <div className={`flex items-center gap-2 border border-[#F48C06] bg-[#F48C0633] px-2 py-1 rounded-full ${className || ''}`}>
      <p className="text-em-black font-medium text-[10px]">{label}</p>
      {showRemove && <X className="h-3 w-3 text-foreground font-medium" onClick={() => handleRemove?.(id)} />}
    </div>
  );
};

export default ForwardToCard;
