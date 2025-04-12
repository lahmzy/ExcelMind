"use client";

import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogTrigger,AlertDialogCancel,AlertDialogTitle,AlertDialogPortal} from "@/components/ui/alert-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRef } from "react";

interface ModalProps {
  content: React.ReactNode;
  open?: boolean;
  handleOpen?: (state: boolean) => void;
  className?: string;
  children?: React.ReactNode;
  hideCancel?:boolean
}

function ControlledModal({ content, open, handleOpen, className, children,hideCancel }: ModalProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    
      ref.current?.click();
  
  };

  return (
    <AlertDialog  open={open} onOpenChange={handleOpen}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogTitle></AlertDialogTitle>
      <AlertDialogDescription>description</AlertDialogDescription>
      <AlertDialogContent
        className={cn("p-0 rounded-lg max-w-[90vw] md:min-w-[700px] sm:max-w-lg", className)}
      >
        <X
          fontSize={28}
          width={28}
          height={28}
          onClick={handleClick}
          className={`absolute z-10 cursor-pointer ${hideCancel && "hidden"} bg-white text-black p-[3px]  ${
            className
              ? "w-6 right-2 top-2 rounded-full z-50 "
              : "right-0 -top-8 sm:-top-12 sm:-right-1 rounded-full sm:w-8 w-6 md:bottom-[260px] bottom-[200px]"
          }`}
        />
        {content}
        <AlertDialogCancel ref={ref} className="hidden"></AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default ControlledModal
