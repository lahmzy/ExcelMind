import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useOrganizationSetup } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import { useTeachers } from "@/hooks/graphql/queries/admin/useTeachers";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import useSchoolSetupStore from "@/store/school-setup-store";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React from "react";
import DialogCloseX from "./TeacherDialogCloseX";

const TeacherStepFour = () => {
  const { setTeacherStep, teachers, clearTeachers } = useAdminCreateUserStore();
  const { setIsTeacherComplete } = useSchoolSetupStore();
  const { user } = useCurrentUser();
  const { refetch } = useOrganizationSetup();
  const { refetch: refetchTeacher } = useTeachers();
  const pathname = usePathname();

  const isDashboard = pathname === "/admin/dashboard";

  function handleNextStep(e: React.MouseEvent) {
    e.preventDefault();
    clearTeachers();
    refetch();
    refetchTeacher();
    setIsTeacherComplete(true);
    setTeacherStep(1);
  }
  return (
    <DialogContent showCloseButton={false} className={"bg-transparent gap-4 p-0 border-none shadow-none sm:w-full max-w-[700px]"}>
      <div className="flex justify-end ">
        <DialogCloseX />
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <DialogTitle className="font-bold text-xl text-black mb-2">Success!</DialogTitle>
          <DialogDescription className="font-normal text-grey-500 text-sm leading-[18.9px]">
            Teachers added successfully
          </DialogDescription>
        </div>
        <>
          <hr className="mt-4 mb-6" />
          <div className="mb-6">
            <div className="flex flex-col items-center justify-center">
              <Image src="/icons/checkmark.svg" alt="check" height={48} width={48} className="size-12 mb-3" />
              <h1 className="font-bold text-lg leading-[24.3px] text-center text-black mb-2">
                You added {teachers.length ?? 0} teachers to {user?.schoolName ?? ""}
              </h1>
              <p className="text-center text-base text-grey-500 leading-[21.6px] mb-8 max-w-[347px]">
                We sent emails to the teachers with registration steps to get started on the app.
              </p>
              <div className="flex justify-center">
                {isDashboard ? (
                  <DialogClose
                    onClick={handleNextStep}
                    className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
                  >
                    Save and Close
                  </DialogClose>
                ) : (
                  <DialogClose
                    onClick={handleNextStep}
                    className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
                  >
                    Save and go to next step
                  </DialogClose>
                )}
              </div>
            </div>
          </div>
        </>
      </div>
    </DialogContent>
  );
};

export default TeacherStepFour;
