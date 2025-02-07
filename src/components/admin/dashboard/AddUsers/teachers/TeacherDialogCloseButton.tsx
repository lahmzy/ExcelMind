import { DialogClose } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import React from "react";

const TeacherDialogCloseButton = ({ title }: { title?: string }) => {
  const { setShowConfirmTeacherModal } = useAdminCreateUserStore();

  function handleClose() {
    setShowConfirmTeacherModal(true);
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

export default TeacherDialogCloseButton;
