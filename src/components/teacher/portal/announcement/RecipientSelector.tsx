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
import Selections from "./Selections";

const RecipientSelector = () => {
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
        {/* <DropdownMenuItem className="py-3 px-4">Parents</DropdownMenuItem>
        <DropdownMenuItem className="py-3 px-4">All Staff</DropdownMenuItem>
        <DropdownMenuItem className="py-3 px-4">Custom</DropdownMenuItem> */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default RecipientSelector;
