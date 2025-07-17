"use client";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useRef } from "react";

interface ModalProps {
  content: React.ReactNode;
  open?: boolean;
  handleOpen?: (state: boolean) => void;
  className?: string;
  children?: React.ReactNode;
  hideCancel?: boolean;
  showFooter?: boolean;
  showAction?: boolean;
  actionLabel?: string;
  onAction?: (payload?: any) => void;
  loading?: boolean;
}

function ControlledModal({
  content,
  open,
  handleOpen,
  className,
  children,
  hideCancel,
  showFooter,
  showAction,
  actionLabel,
  onAction,
  loading
}: ModalProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const handleClick = () => {
    ref.current?.click();
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpen}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogTitle></AlertDialogTitle>
      <AlertDialogDescription></AlertDialogDescription>
      <AlertDialogContent className={cn("p-0 rounded-lg max-w-[90vw] md:min-w-[700px] sm:max-w-lg", className)}>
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
        {showFooter && (
          <div className="flex justify-end gap-2 p-4 border-t border-gray-100 bg-white">
            {!hideCancel && (
              <AlertDialogCancel ref={ref} className="px-4 py-2 rounded bg-gray-100 text-gray-700 hover:bg-gray-200">
                Cancel
              </AlertDialogCancel>
            )}
            {showAction && (
              <button
                disabled={loading}
                type="button"
                className="px-4 py-2 rounded bg-primary-blue-300 text-white font-semibold hover:bg-primary-blue-400"
                onClick={onAction}
              >
                {actionLabel || "Proceed"}
              </button>
            )}
          </div>
        )}
        <AlertDialogCancel ref={ref} className="hidden"></AlertDialogCancel>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default ControlledModal;
