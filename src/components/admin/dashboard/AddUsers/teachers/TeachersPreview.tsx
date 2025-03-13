import FormButton from "@/components/form/FormButton";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import useAdminCreateUserStore from "@/store/admin-create-user-store";
import React from "react";
import { toast } from "sonner";

import { CREATE_TEACHERS } from "@/hooks/graphql/mutations/admin/school-setup/mutation";
import { GET_ORGANIZATION_SETUP } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import { useMutation } from "@apollo/client";
import TeacherDialogCloseButton from "./TeacherDialogCloseButton";
import { default as TeacherDialogCloseX } from "./TeacherDialogCloseX";
import TeachersTable from "./TeachersTable";
import StepControl from "./TeacherStepControl";

const TeachersPreview = ({}) => {
  const { setTeacherStep, teachers, clearTeachers, selector } = useAdminCreateUserStore();
  const [createTeacher, { loading }] = useMutation(CREATE_TEACHERS, {
    refetchQueries: [{ query: GET_ORGANIZATION_SETUP }],
  });

  async function submit(e: React.MouseEvent) {
    e.preventDefault();
    const payload = teachers.map((teacher) => {
      return {
        fullName: teacher.fullName,
        assignedClasses: teacher.assignedClasses,
        classTeacherFor: teacher.classTeacherFor,
        email: teacher.email,
        subjects: teacher.subjects,
      };
    });
    try {
      const result = await createTeacher({
        variables: {
          createTeachersInput: {
            teachers: payload,
          },
        },
      });

      if (result.data.admin_createTeachers?.status === "error") {
        toast.error(result.data.admin_createTeachers.message);
      }
      if (result.data?.admin_createTeachers?.status === "success") {
        toast.success(result.data.admin_createTeachers.message);
        setTeacherStep(4);
      }
    } catch (error) {
      console.log(error);
      toast.error((error as any).message || "An error occurred while submitting the form.");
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
              isLoading={loading}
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
