import { DialogClose } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { X } from "lucide-react";
import React from "react";

const TeacherDialogCloseX = () => {
  const { setShowConfirmTeacherModal } = useAdminCreateUserStore();

  function handleClose() {
    setShowConfirmTeacherModal(true);
  }
  return (
    <DialogClose onClick={handleClose} className="bg-white rounded-full size-10 flex justify-center items-center">
      <X size={20} color="#506375" />
    </DialogClose>
  );
};

export default TeacherDialogCloseX;
