"use client";

import { Dialog, DialogOverlay, DialogTrigger } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import React, { PropsWithChildren } from "react";
import StepFour from "./StepFour";
import StepOne from "./StepOne";
import StepThree from "./StepThree";
import TeacherStepTwo from "./teachers/TeacherStepTwo";

interface Props extends PropsWithChildren {
  contentClassName?: string;
}

const cards = [
  {
    id: 1,
    title: "Manual entry",
    description:
      "Add teachers names, emails and subjects. You also set the permissions allowed by teachers. Crosscheck for errors before adding them.",
    icon: "/icons/document.svg",
    buttonText: "Add student manually",
  },
  {
    id: 2,
    title: "Upload CSV/XLS",
    description: "Upload a .CSV or .XLS file containing the names of your teachers, email addresses and taught subjects. ",
    description2: "Use commas to separate the subjects if multiple.",
    icon: "/icons/attachment.svg",
    buttonText: "Upload CSV file",
  },
];

const TeacherUploadModal = ({ children }: Props) => {
  const { step } = useAdminCreateUserStore();

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogOverlay className="bg-[#000]/90">
        <>
          {step === 1 && <StepOne cards={cards} title="Add teachers" />}
          {step === 2 && <TeacherStepTwo />}
          {step === 3 && <StepThree isTeacher />}
          {step === 4 && <StepFour />}
        </>
      </DialogOverlay>
    </Dialog>
  );
};

export default TeacherUploadModal;
