import { Button } from "@/components/ui/button";
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CREATE_STUDENTS } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { useMutation } from "@apollo/client";
import { X } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import StepControl from "./StepControl";
import StudentPreviewList from "./StudentPreviewList";

const StudentsPreview = ({}) => {
  const { setStep, students, selector } = useAdminCreateUserStore();
  const [createStudent, { loading, error, data }] = useMutation(CREATE_STUDENTS);

  console.log({ loading, error, data });

  async function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    try {
      const result = await createStudent({
        variables: {
          createStudentsInput: students,
        },
      });

      console.log(result);
      if (result.data?.resetPasswordRequest?.status === "success") {
        toast.success(result.data.resetPasswordRequest.message);
        // clearStudents();
        setStep(4);
      }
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
        <DialogClose className="bg-white rounded-full size-10 flex justify-center items-center">
          <X size={20} color="#506375" />
        </DialogClose>
      </div>
      <div className="bg-white rounded-lg px-8 py-12">
        <div className="">
          <div className="flex gap-4">
            <StepControl />
            <div className="">
              <DialogTitle className="font-bold text-lg text-black mb-1 leading-[24.3px]">Preview Students Data</DialogTitle>
              <DialogDescription className="font-medium text-grey-500 text-sm leading-[18.9px]">
                {selector === "manual" ? "Manual entry" : ".CSV/.XLS Upload"}
              </DialogDescription>
            </div>
          </div>
          <hr className="mt-4 mb-6" />
        </div>
        <div>
          <StudentPreviewList />
        </div>
        <div className="flex justify-end gap-[10px] mt-6">
          <DialogClose className="rounded-[5px] bg-white border border-grey-200 font-medium text-sm text-[#4A40BF] h-auto py-[15.5px] px-4">
            Close
          </DialogClose>
          <Button
            onClick={submit}
            className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
          >
            Add students(s)
          </Button>
        </div>
      </div>
    </DialogContent>
  );
};

export default StudentsPreview;
