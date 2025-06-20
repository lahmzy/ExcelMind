import { Button } from "@/components/ui/button";
import { ADMIN_APPROVE_CURRICULUM } from "@/hooks/graphql/mutations/admin/academics/school-curriculum/mutation";
import { useMutation } from "@apollo/client";
import { AttachSquare, TickCircle } from "iconsax-react";
import { FC,useState } from "react";
import { toast } from "sonner";

interface ApproveCurriculumProps {
  curriculumId: string;
}

const ApproveCurriculum: FC<ApproveCurriculumProps> = ({ curriculumId }) => {

  const [feedback,setFeedback] = useState("")

  const [approveCurriculum, { loading }] = useMutation(ADMIN_APPROVE_CURRICULUM, {
    onCompleted: (data) => {
      toast.success(data?.admin_approveCurriculum?.message);
      window.location.reload();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleUpdateAdminApproval = async () => {
    await approveCurriculum({
      variables: {
        curriculumId,
        feedback:feedback,
        feedbackFiles:[]
      },
    });
  };

  return (
    <div className="rounded-[10px] px-6 py-8">
      <header className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-2">
        <h2 className="font-bold text-2xl text-em-black">Approve Curriculum</h2>
        <p className="text-base font-normal text-grey-500">
          You are about to approve curriculum update, Attach a feedback to approval
        </p>
      </header>
      <div className="flex items-center gap-2 bg-[#DBF0D9] rounded-[5px] p-3">
        <TickCircle size={16} color="#4BB543" />
        <p className="text-sm font-medium text-em-black">
          You are about to approve this curriculum update. Once approved, it will be made available for students.{" "}
        </p>
      </div>
      <section className="flex flex-col gap-2 mt-4">
        <h3 className="text-grey-500 text-base font-medium">Add a feedback</h3>
        <div className="border border-grey-300 px-4 py-3 h-[88px] flex flex-col justify-between rounded-[10px]">
          <input placeholder="Send a feedback on Curriculum" className="inline-block w-full outline-none border-none" />
          <p className="flex justify-end">
            <AttachSquare color="#107FEF" size={20} />
          </p>
        </div>
        <Button onClick={handleUpdateAdminApproval} className="ml-auto mt-2  bg-primary-blue-300 self-end">
          {loading ? "submitting..." : "Approve Curriculum"}
        </Button>
      </section>
    </div>
  );
};

export default ApproveCurriculum;
