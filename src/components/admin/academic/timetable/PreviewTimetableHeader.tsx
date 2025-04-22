"use client";

import { Button } from "@/components/ui/button";
import { EDIT_TIMETABLE, UPDATE_ASSESSMENT_TIMETABLE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import { GET_ASSESSMENT_TIMETABLE } from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetable";
import { useTempTimetableStore } from "@/store/admin-tempTimetable-store";
import { useMutation } from "@apollo/client";
import { ArrowLeft } from "iconsax-react";
import { Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

const PreviewTimetableHeader = () => {
  const router = useRouter();

  const { timetableIds, setLoading, loading, clearAll } = useTempTimetableStore();

  const [editTimetable, { loading: editLoading }] = useMutation(EDIT_TIMETABLE, {
    onCompleted: (data) => {
      if (data?.editTimetable.status === "success") {
        toast.success(data?.editTimetable?.message);
        return;
      }
      toast.error(data?.editTimetable?.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  async function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    try {
      setLoading(true);
      const results = await Promise.allSettled(
        timetableIds
          .filter((item) => item)
          .map((item) =>
            editTimetable({
              variables: {
                editTimetableInput: { id: item, status: "SUBMITTED" },
              },
            }),
          ),
      );

      results.forEach((result, index) => {
        if (result.status !== "fulfilled") {
          console.error(`Failed to edit timetable with ID ${timetableIds[index]}:`, result.reason);
          return;
        }
      });

      if (results.length === timetableIds.length) {
        router.push("/admin/academic/timetable");
        clearAll();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex justify-between items-center">
      <div className="flex-center gap-5">
        <Button
          onClick={() => {
            router.back();
          }}
          type="button"
          className="bg-white rounded-[50%] size-10 lg:size-12 flex-center border border-gray-200"
        >
          <ArrowLeft className="w-4 lg:w-6" size={20} color="#292D32" />
        </Button>

        <span className="hidden text-black text-2xl tracking-[0%] lg:block font-semibold">Preview Timetable</span>
      </div>
      <div className="flex gap-3">
        <Button
          className="bg-white border border-grey-200 py-2.5 px-4 text-sm font-medium text-[#094989]"
          onClick={() => router.back()}
          disabled={loading}
        >
          Continue Editing
        </Button>
        <Button
          type="button"
          onClick={submit}
          disabled={loading}
          className="bg-custom-blue text-white py-2.5 px-4 font-medium text-sm"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Save"}
        </Button>
      </div>
    </div>
  );
};

export default PreviewTimetableHeader;
