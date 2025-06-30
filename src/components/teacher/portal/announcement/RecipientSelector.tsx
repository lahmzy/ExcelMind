"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ArrowRight2 } from "iconsax-react";
import React, { useState } from "react";
import ParentSelections from "./ParentSelector";
import Selections from "./Selections";
import TeacherSelector from "./TeacherSelector";

const RecipientSelector = ({ 
  disableParent, 
  isAdminContext = false 
}: { 
  disableParent?: boolean;
  isAdminContext?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button className="w-full flex bg-white text-black h-auto hover:bg-white items-center justify-between text-start p-2 lg:p-3 rounded border border-grey-200">
          {title || "Select Recipient"}
          <ArrowRight2 size={16} color="#302F37" className={cn(open && "rotate-90 transition-all duration-200")} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-[678px] space-y-4 relative overflow-y-auto max-h-[300px]"
        style={{
          overflowY: "auto",
          zIndex: 1500,
        }}
      >
        {/* <DropdownMenuItem className="py-3 px-4">Teachers</DropdownMenuItem> */}
        <Selections setTitle={setTitle} />

        {!disableParent && <ParentSelections setTitle={setTitle} isAdminContext={isAdminContext} />}
        {!disableParent && <TeacherSelector setTitle={setTitle} />}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default RecipientSelector;
