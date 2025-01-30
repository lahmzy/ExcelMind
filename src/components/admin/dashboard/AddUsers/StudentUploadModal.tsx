"use client";

import { Dialog, DialogOverlay, DialogTrigger } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { PropsWithChildren } from "react";
import StepFour from "./StepFour";
import StepOne from "./StepOne";
import StepThree from "./StepThree";
import StepTwo from "./StepTwo";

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
  const { step } = useAdminCreateUserStore();

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogOverlay className="bg-[#000]/90">
        <>{step === 1 && <StepOne cards={cards} title="Add students" />}</>
        {step === 2 && <StepTwo />}
        {step === 3 && <StepThree />}
        {step === 4 && <StepFour />}
      </DialogOverlay>
    </Dialog>
  );
};

export default StudentUploadModal;
