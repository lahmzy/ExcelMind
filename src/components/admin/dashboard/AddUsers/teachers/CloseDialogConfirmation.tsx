import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import React from "react";

interface Props {
  handleClose: VoidFunction;
  closeDialog: VoidFunction;
}
const CloseDialogConfirmation = () => {
  const { setShowConfirmStudentModal, setShowConfirmTeacherModal, clearAll, setShowTeacherModal, setShowStudentModal } =
    useAdminCreateUserStore();

  function handleClose() {
    clearAll();
    setShowConfirmStudentModal(false);
    setShowConfirmTeacherModal(false);
    setShowStudentModal(false);
    setShowTeacherModal(false);
  }
  return (
    <DialogContent className="p-8 sm:p-12 sm:w-full max-w-[577px] rounded-lg">
      <div className="mb-6">
        <p className="font-semibold text-lg text-black leading-[24.51px] mb-2">Are you sure you want to quit?</p>
        <p className="text-grey-500 text-base leading-[21.79px] ">Your progress won’t be saved</p>
      </div>
      <div className="flex justify-end gap-[10px]">
        <Button
          className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
          onClick={() => {
            setShowConfirmStudentModal(false);
            setShowConfirmTeacherModal(false);
          }}
        >
          No, wait
        </Button>
        <DialogClose
          onClick={handleClose}
          className="rounded-[5px] bg-white border border-grey-200 font-medium text-sm text-[#4A40BF] h-auto py-[15.5px] px-4"
        >
          Yes Cancel
        </DialogClose>
      </div>
    </DialogContent>
  );
};

export default CloseDialogConfirmation;
