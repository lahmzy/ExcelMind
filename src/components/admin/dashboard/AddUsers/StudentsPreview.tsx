import FormButton from "@/components/form/FormButton";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CREATE_STUDENTS } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { GET_ORGANIZATION_SETUP } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import { useMutation } from "@apollo/client";
import React from "react";
import { toast } from "sonner";
import DialogCloseButton from "./DialogCloseButton";
import DialogCloseX from "./DialogCloseX";
import StudentPreviewList from "./StudentPreviewList";
import StepControl from "./StudentStepControl";

const StudentsPreview = ({}) => {
  const { setStudentStep, students, clearStudents, selector } = useAdminCreateUserStore();
  const [createStudent, { loading }] = useMutation(CREATE_STUDENTS);

  async function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    try {
      const result = await createStudent({
        variables: {
          createStudentsInput: {
            students,
          },
        },
        refetchQueries: [{ query: GET_ORGANIZATION_SETUP }],
      });

      if (result.data.admin_createStudents?.status === "error") {
        toast.error(result.data.admin_createStudents.message);
      }
      if (result.data?.admin_createStudents?.status === "success") {
        toast.success(result.data.admin_createStudents.message);
        setStudentStep(4);
      }
    } catch (error) {
      toast.error((error as any).message || "An error occurred while submitting the form.");
      console.log(error);
    }
  }
  return (
    <DialogContent
      showCloseButton={false}
      className={"bg-transparent gap-4 p-0 border-none shadow-none w-full max-w-[1200px] max-h-[95vh] overflow-y-auto"}
    >
      <div className="flex justify-end ">
        <DialogCloseX />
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
          <DialogCloseButton />
          <div className="w-fit">
            <FormButton
              onClick={submit}
              className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
              isLoading={loading}
            >
              Add students(s)
            </FormButton>
          </div>
        </div>
      </div>
    </DialogContent>
  );
};

export default StudentsPreview;
