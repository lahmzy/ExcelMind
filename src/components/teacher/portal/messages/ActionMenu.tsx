import { Button } from "@/components/ui/button";
import { Archive, Ban, Check, ShieldAlert, Trash } from "lucide-react";
import React, { FC } from "react";

interface ActionMenuProps {
  selectedStudents: number;
}

const ActionMenu: FC<ActionMenuProps> = ({ selectedStudents }) => {
  return (
    <div className="flex items-center justify-between px-4 py-6 bg-primary-blue-300 rounded-sm">
      <h3 className="text-background text-sm font-normal">{selectedStudents} Selected </h3>
      <div className="flex items center gap-2">
        <span className="inline-block p-1">
          <Check size={16} className="rounded-[4px] h-5 w-5 text-white border-background border-[0.5px]" />
        </span>
        <span className="inline-block p-1">
          <Archive size={16} className="rounded-[4px] h-5 w-5 text-white border-background border-[0.5px]" />
        </span>
        <span className="inline-block p-1">
          <Ban size={16} className="rounded-[4px] h-5 w-5 text-white border-background border-[0.5px]" />
        </span>
        <span className="inline-block p-1">
          <ShieldAlert size={16} className="rounded-[4px] h-5 w-5 text-white border-background border-[0.5px]" />
        </span>
        <span className="inline-block p-1">
          <Trash size={16} className="rounded-[4px] h-5 w-5  text-white border-background border-[0.5px]" />
        </span>
      </div>
    </div>
  );
};

export default ActionMenu;
