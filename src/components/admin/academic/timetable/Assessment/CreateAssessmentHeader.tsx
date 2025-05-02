"use client";

import { Button } from "@/components/ui/button";
import { UPDATE_ASSESSMENT_TIMETABLE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import useAssessmentTimetable, {
  GET_ASSESSMENT_TIMETABLE,
} from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetable";
import { useMutation } from "@apollo/client";
import { ArrowLeft } from "iconsax-react";
import { Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

const CreateAssessmentHeader = ({ formId }: { formId: string }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const structureId = searchParams.get("id");

  const {
    data: assessmentTimetable,
    loading: isTimetableFetching,
    refetch,
  } = useAssessmentTimetable({
    assessmentTimetableStructureId: structureId || "",
  });

  const [editTimetable, { loading }] = useMutation(UPDATE_ASSESSMENT_TIMETABLE, {
    onCompleted: (data) => {
      if (data?.admin_updateAssessmentTimetable.status === "success") {
        toast.success(data?.admin_updateAssessmentTimetable?.message);
        return;
      }
      toast.error(data?.admin_updateAssessmentTimetable?.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
    refetchQueries: [
      {
        query: GET_ASSESSMENT_TIMETABLE,
        variables: {
          filter: {
            assessmentTimetableStructureId: structureId || "",
          },
        },
      },
    ],
  });

  function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    const payload = assessmentTimetable
      ?.flatMap((item) => item.timetable.subjects.flatMap((sub) => sub.timetableId))
      .map((item) => ({
        id: item,
        status: "SUBMITTED",
      }));

    editTimetable({
      variables: {
        updates: {
          data: payload,
        },
      },
    });
  }

  return (
    <div className="flex justify-between items-center">
      <div className="flex-center gap-5">
        <button
          onClick={() => router.back()}
          type="button"
          className="bg-white rounded-[50%] size-10 lg:size-12 flex-center border border-gray-200"
        >
          <ArrowLeft className="w-4 lg:w-6" size={20} color="#292D32" />
        </button>

        <span className="hidden text-black text-2xl tracking-[0%] lg:block font-semibold">Create End Term Exam Timetable</span>
      </div>
      <div className="flex gap-3">
        <Button
          onClick={() => router.push("create-assessment-timetable/preview?id=" + structureId)}
          className="bg-white border border-grey-200 py-2.5 px-4 text-sm font-medium text-[#094989]"
          disabled={loading || isTimetableFetching}
        >
          Preview timetable
        </Button>
        <Button
          disabled={loading || isTimetableFetching}
          type="button"
          onClick={submit}
          className="bg-custom-blue text-white py-2.5 px-4 font-medium text-sm"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Save"}
        </Button>
      </div>
    </div>
  );
};

export default CreateAssessmentHeader;
