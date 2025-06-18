import { DialogClose } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import React from "react";

const DialogCloseButton = ({ title }: { title?: string }) => {
  const { setShowConfirmStudentModal } = useAdminCreateUserStore();

  function handleClose() {
    setShowConfirmStudentModal(true);
  }
  return (
    <DialogClose
      onClick={handleClose}
      className="rounded-[5px] bg-white border border-grey-200 font-medium text-sm text-[#4A40BF] h-auto py-[15.5px] px-4"
    >
      {title ?? "Close"}
    </DialogClose>
  );
};

export default DialogCloseButton;
