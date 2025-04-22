"use client";

import { Dialog, DialogOverlay, DialogTrigger } from "@/components/ui/dialog";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { useSchoolClasses } from "@/store/class-arms-store";
import { PropsWithChildren, useEffect, useMemo } from "react";
import StepFour from "./StepFour";
import StepOne from "./StepOne";
import StepThree from "./StepThree";
import CloseDialogConfirmation from "./teachers/CloseDialogConfirmation";
import TeacherStepFour from "./teachers/TeacherStepFour";
import TeacherStepOne from "./teachers/TeacherStepOne";
import TeacherStepTwo from "./teachers/TeacherStepTwo";
import { CLASS_MATCH } from "@/lib/utils";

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
    buttonText: "Add teachers manually",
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
  const { teacherStep, showConfirmTeacherModal, showTeacherModal, setShowTeacherModal, setShowConfirmTeacherModal } =
    useAdminCreateUserStore();

  const { classLevels, isLoading } = useClassLevels();
  const { setData } = useSchoolClasses();

  const classWithArms = useMemo(() => {
    return (
      classLevels?.flatMap(
        (item) =>
          item.classArms?.map((arm) => ({
            formattedArmTitle: `${CLASS_MATCH[item.className] || item.className} - ${arm.classArmName ?? ""}`,
            armTitle: `${item.className ?? ""} - ${arm.classArmName ?? ""}`,
            armId: arm?.id ?? "",
            classId: item?.id ?? "",
            className: item?.className ?? "",
            formattedClassName: CLASS_MATCH[item?.className] || item?.className,
          })) || [],
      ) || []
    );
  }, [classLevels]);

  useEffect(() => {
    if (classWithArms && classWithArms.length > 0) {
      setData(classWithArms);
    }
  }, [classLevels]);

  useEffect(() => {
    return () => {
      setShowConfirmTeacherModal(false);
      setShowTeacherModal(false);
    };
  }, []);

  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen === false) return;
    setShowTeacherModal(newOpen);
  };

  return (
    <Dialog open={showTeacherModal} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogOverlay className="bg-[#000]/90">
        <>
          {teacherStep === 1 && <TeacherStepOne cards={cards} />}
          {teacherStep === 2 && <TeacherStepTwo />}
          {teacherStep === 3 && <StepThree isTeacher />}
          {teacherStep === 4 && <TeacherStepFour />}
          {showConfirmTeacherModal && <CloseDialogConfirmation />}
        </>
      </DialogOverlay>
    </Dialog>
  );
};

export default TeacherUploadModal;
