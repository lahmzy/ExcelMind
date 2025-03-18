import { cn } from "@/lib/utils";
import { DialogContentProps } from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import React, { PropsWithChildren } from "react";
import { DialogClose, DialogContent, DialogOverlay } from "../ui/dialog";

interface Props extends PropsWithChildren {
  contentProps?: DialogContentProps;
  cardClassName?: string;
  dialogTrigger?: React.ReactNode;
}

function Modal({ contentProps, cardClassName, children }: Props) {
  const { className, ...rest } = contentProps || {};
  return (
    <DialogOverlay className="bg-[#000]/90">
      <DialogContent
        showCloseButton={false}
        className={cn("bg-transparent gap-4 p-0 border-none shadow-none min-w-[700px]", className)}
        aria-describedby="modal"
        {...rest}
        style={{
          zIndex: 2000,
        }}
      >
        <div className="flex justify-end ">
          <DialogClose className="bg-white rounded-full size-10 flex justify-center items-center">
            <X size={20} color="#506375" />
          </DialogClose>
        </div>
        <div className={cn("bg-white rounded-lg px-8 py-12 max-h-[90vh] overflow-y-auto", cardClassName)}>{children}</div>
      </DialogContent>
    </DialogOverlay>
  );
}

export default Modal;
