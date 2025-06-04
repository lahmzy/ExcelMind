import FormButton from "@/components/form/FormButton";
import Modal from "@/components/modal/Modal";
import { Dialog, DialogClose, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { ADMIN_REVIEW_CLASS_RESULT,ADMIN_REVIEW_STUDENT_RESULT } from "@/hooks/graphql/mutations/admin/academics/result-management/mutation";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import useTermSession from "@/store/attendance-store";
import { useMutation } from "@apollo/client";
import { Like1, LikeDislike } from "iconsax-react";
import { FC } from "react";
import { toast } from "sonner";
// import { formatAcademicSession } from "@/lib/utils";

interface ApproveResultProp {
  classDisplayName: string;
  classLevelId?: string;
  adminReviewStudentResult?:boolean
  resultId?: string
}

const ApproveResult: FC<ApproveResultProp> = ({ classDisplayName, classLevelId,resultId,adminReviewStudentResult }) => {
  const [approveResult, { loading }] = useMutation(ADMIN_REVIEW_CLASS_RESULT, {
    onCompleted: (data) => {
      toast.success(data.admin_reviewClassResult.message);
      // Refresh the page after successful approval
      window.location.reload();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const [approveStudentResult, { loading:studentLoading }] = useMutation(ADMIN_REVIEW_STUDENT_RESULT, {
    onCompleted: (data) => {
      toast.success(data.admin_reviewStudentResult.message);
      // Refresh the page after successful approval
      window.location.reload();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const { academicYear } = useCurrentAcademicSession();
  const { term } = useTermSession();

  const handleUpdateAdminApproval = async () => {
   if(adminReviewStudentResult){
     await approveStudentResult({
      variables: {
        input: {
          resultId: resultId,
          action: "APPROVE",
        },
      },
    });
   }else {
    await approveResult({
      variables: {
        input: {
          classLevelId: classLevelId,
          termId: term?.termId,
          action: "APPROVE",
        },
      },
    });
   }
  };

  return (
    <Dialog>
      <DialogTrigger className="rounded-[5px] bg-[#094989] text-white py-[10px] px-4 text-sm tracking-[0%]">
        Approve Result
      </DialogTrigger>
      <Modal>
        <div className="space-y-6">
          <DialogTitle className="font-bold text-xl tracking-[0%] text-black">Approve Result</DialogTitle>
          <Separator />
          <p className="">
            This will approve the results for {classDisplayName} for {academicYear?.sessionYear || ""} - {term?.termLabel}
          </p>
          <div>
            <div className="rounded-[5px] py-3 px-4 bg-primary-teal-100 space-y-3">
              <div className="flex gap-3 ">
                <Like1 color="#24B7C9" size={16} />
                <span className="font-medium text-xs tracking-[0%] text-black">
                  Ensure all results have been reviewed properly for errors
                </span>
              </div>
              <div className="flex gap-3">
                <LikeDislike color="#24B7C9" size={16} />
                <span className="font-medium text-xs tracking-[0%] text-black">
                  Once you approve a result, you can&apos;t disapprove it
                </span>
              </div>
            </div>
            <div className="flex justify-end gap-[10px] mt-6">
              <DialogClose className="text-[#4A40BF] font-medium text-sm tracking-[0%] border border-grey-200 bg-white rounded-[5px] py-[10px] px-4">
                Cancel
              </DialogClose>
              <div className="w-fit">
                <FormButton
                  onClick={handleUpdateAdminApproval}
                  isLoading={loading || studentLoading}
                  className="rounded-[5px] bg-button border border-grey-200 font-medium text-sm text-white h-auto py-[15.5px] px-4"
                >
                  Approve
                </FormButton>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </Dialog>
  );
};

export default ApproveResult;
