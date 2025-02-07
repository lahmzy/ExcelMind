import FormButton from "@/components/form/FormButton";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { ChevronLeft, X } from "lucide-react";
import React from "react";
import DialogCloseButton from "../DialogCloseButton";
import StepControl from "../StepControl";
import DialogCloseX from "./TeacherDialogCloseX";
import TeachersTable from "./TeachersTable";
import TeacherDialogCloseX from "./TeacherDialogCloseX";
import TeacherDialogCloseButton from "./TeacherDialogCloseButton";

const TeachersPreview = ({}) => {
  const { setStep, teachers, clearTeachers, selector } = useAdminCreateUserStore();

  async function submit(e: React.MouseEvent) {
    e.preventDefault();
    try {
      // const result = await createTeacher({
      //   variables: {
      //     createTeachersInput: {
      //       teachers
      //     },
      //   },
      // });
      // if (result.data.createTeacher?.status === "error") {
      //   toast.error(result.data.createTeacher.message);
      // };
      // if (result.data?.createTeacher?.status === "success") {
      //   toast.success(result.data.createTeacher.message);
      //   setStep(4);
      // }
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <DialogContent
      showCloseButton={false}
      className={"bg-transparent gap-4 p-0 border-none shadow-none w-full max-w-[1200px] max-h-[95vh] overflow-y-auto"}
    >
      <div className="flex justify-end ">
        <TeacherDialogCloseX />
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <div className="flex gap-4">
            <StepControl />
            <div className="">
              <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">Preview Teachers Data</DialogTitle>
              <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">
                {selector === "manual" ? "Manual entry" : ".CSV/.XLS Upload"}
              </DialogDescription>
            </div>
          </div>
          <hr className="mt-4 mb-6" />
        </div>
        <div>
          <TeachersTable />
        </div>
        <div className="flex justify-end gap-[10px] mt-6">
          <TeacherDialogCloseButton />
          <div className="w-fit">
            <FormButton
              onClick={submit}
              className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
              // isLoading={loading}
            >
              Add teachers(s)
            </FormButton>
          </div>
        </div>
      </div>
    </DialogContent>
  );
};

export default TeachersPreview;
