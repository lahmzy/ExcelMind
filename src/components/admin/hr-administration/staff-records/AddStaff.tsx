"use client";

import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { People } from "iconsax-react";
import Image from "next/image";
import { useEffect } from "react";

import CloseDialogConfirmation from "../../dashboard/AddUsers/teachers/CloseDialogConfirmation";
import StepFour from "./AddUsers/StepFour";
import StepOne from "./AddUsers/StepOne";
import StepThree from "./AddUsers/StepThree";
import StepTwo from "./AddUsers/StepTwo";

const cards = [
  {
    id: 1,
    title: "Manual entry",
    description:
      "Add the name and emails of the students, with their parent’s names and emails. Ensure you crosscheck for errors before adding them.",
    icon: "/icons/document.svg",
    buttonText: "Add details manually",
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

const AddStaff = () => {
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
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-custom-blue  shadow-sm  px-4 rounded-[5px] shadow-[#DBE5F0]">
          <People color="#FFF" size={20} />
          Add Staff
        </Button>
      </DialogTrigger>
      <DialogTitle className="sr-only"> Staff steps</DialogTitle>
      <>{studentStep === 1 && <StepOne cards={cards} title="Add details manually" />}</>
      {studentStep === 2 && <StepTwo />}
      {studentStep === 3 && <StepThree />}
      {studentStep === 4 && <StepFour />}
      {showConfirmStudentModal && <CloseDialogConfirmation />}
    </Dialog>
  );
};

export default AddStaff;
