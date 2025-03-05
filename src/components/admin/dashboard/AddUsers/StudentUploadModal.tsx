"use client";

import { Dialog, DialogOverlay, DialogTrigger } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { PropsWithChildren, useEffect } from "react";
import StepFour from "./StepFour";
import StepOne from "./StepOne";
import StepThree from "./StepThree";
import StepTwo from "./StepTwo";
import CloseDialogConfirmation from "./teachers/CloseDialogConfirmation";
import TeacherStepFour from "./teachers/TeacherStepFour";

interface Props extends PropsWithChildren {
  contentClassName?: string;
}

const cards = [
  {
    id: 1,
    title: "Manual entry",
    description:
      "Add the name and emails of the students, with their parent’s names and emails. Ensure you crosscheck for errors before adding them.",
    icon: "/icons/document.svg",
    buttonText: "Add student manually",
  },
  {
    id: 2,
    title: "Upload CSV/XLS",
    description:
      "Upload a .CSV or .XLS file containing the students names, email addresses, class, parent’s name and parent’s email.",
    icon: "/icons/attachment.svg",
    buttonText: "Upload CSV file",
  },
];
const StudentUploadModal = ({ children }: Props) => {
  const { studentStep, showConfirmStudentModal, showStudentModal, setShowStudentModal, setShowConfirmStudentModal } =
    useAdminCreateUserStore();

  useEffect(() => {
    return () => {
      setShowConfirmStudentModal(false);
      setShowStudentModal(false);
    };
  }, []);

  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen === false) return;
    setShowStudentModal(newOpen);
  };

  return (
    <Dialog open={showStudentModal} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogOverlay className="bg-[#000]/90">
        <>{studentStep === 1 && <StepOne cards={cards} title="Add students" />}</>
        {studentStep === 2 && <StepTwo />}
        {studentStep === 3 && <StepThree />}
        {studentStep === 4 && <StepFour />}
        {showConfirmStudentModal && <CloseDialogConfirmation />}
      </DialogOverlay>
    </Dialog>
  );
};

export default StudentUploadModal;
