import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { DELETE_ASSESSMENT_TIMETABLE_STRUCTURE } from "@/hooks/graphql/mutations/admin/timetable/mutations";
import {
  AssessmentTimetableStructureData,
  GET_ASSESSMENT_TIMETABLE_STRUCTURE,
  useAssessmentTimetableStructure,
} from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetableStructure";
import { useAssessmentsStructure } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import { useMutation } from "@apollo/client";
import { Add, Share, Trash } from "iconsax-react";
import { Loader } from "lucide-react";
import moment from "moment";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";
import CreateAssessmentTimetable from "./CreateAssessmentTimetable";

const ActiveAssessmentTimetable = () => {
  const { data, isLoading } = useAssessmentsStructure();
  const { data: assessmentStructure, isLoading: isAssessmentLoading } = useAssessmentTimetableStructure();
  return (
    <div className="space-y-[31px]">
      <div className="flex justify-end items-center gap-3">
        <Button className="bg-white border border-grey-200 py-2.5 px-4 rounded-5px text-custom-blue">
          <Share color="#094989" size={16} /> Publish
        </Button>
        <CreateAssessmentTimetable>
          <Button className="border border-custom-blue bg-custom-blue text-white py-2.5 px-4 rounded-5px ">
            Create new timetable
          </Button>
        </CreateAssessmentTimetable>
      </div>
      <main className="bg-grey-100 border border-grey-100 w-full p-8 space-y-8 rounded-[20px]">
        {isLoading ? (
          <div className="flex items-center justify-center">
            <Loader className="animate-spin" />
          </div>
        ) : (
          data?.assessmentStructures?.map((item) => (
            <div className="space-y-6" key={item.id}>
              <p className="font-bold text-base text-black">{item.assessmentType || ""}</p>
              <div className="rounded-[10px] bg-white ">
                <ScrollArea className="min-w-[997px]">
                  <div className="bg-grey-200 px-9 py-3 gap-4 grid grid-cols-6 rounded-t-[10px] min-w-[997px] w-full">
                    <p className="font-bold text-sm text-black col-span-2 min-w-[269px]">Assessment Date </p>
                    <p className="font-bold text-sm text-black">Classes </p>
                    <p className="font-bold text-sm text-black">Subjects per day </p>
                    <p className="font-bold text-sm text-black">Time allocation per subject </p>
                    <p className="font-bold text-sm text-black"></p>
                  </div>
                  <div className="bg-white rounded-b-[10px] space-y-4 px-5 py-4 min-w-[997px]">
                    {/* filter by assessment types */}

                    {isAssessmentLoading ? (
                      <div className="grid grid-cols-6 gap-4">
                        <div className="col-span-2">
                          <Skeleton className="w-full h-14" />
                        </div>
                        <Skeleton />
                        <Skeleton />
                        <Skeleton />
                        <Skeleton />
                        <Skeleton />
                      </div>
                    ) : (
                      assessmentStructure
                        ?.filter((struct) => struct.assessmentType === item.id)
                        ?.map((val) => <AssessmentStructure key={val.id} {...val} />)
                    )}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
                <hr />
                <div className="py-4 px-6">
                  <CreateAssessmentTimetable assessmentTypeId={item.id}>
                    <Button className="font-medium text-xs text-black bg-primary-blue-100 rounded-[100px]">
                      <Add size={14} color="#107FEF" /> Add another timetable
                    </Button>
                  </CreateAssessmentTimetable>
                </div>
              </div>
            </div>
          ))
        )}
        <Separator />
      </main>
    </div>
  );
};

function AssessmentStructure({
  startDate,
  classes,
  endDate,
  numberOfSubjectsPerDay,
  timeAllocationPerSubject,
  id,
}: AssessmentTimetableStructureData) {
  const [deleteStructure, { loading }] = useMutation(DELETE_ASSESSMENT_TIMETABLE_STRUCTURE, {
    onCompleted: (data) => {
      if (data?.admin_deleteAssessmentTimetableStructure.status === "success") {
        toast.success(data.admin_deleteAssessmentTimetableStructure.message);
      } else {
        toast.error(data.admin_deleteAssessmentTimetableStructure.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
    refetchQueries: [{ query: GET_ASSESSMENT_TIMETABLE_STRUCTURE }],
  });

  function submit(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    deleteStructure({
      variables: {
        adminDeleteAssessmentTimetableStructureId: id,
      },
    });
  }

  return (
    <div className="grid grid-cols-6 gap-4  bg-grey-100 p-4 items-center rounded-[10px]">
      <div className="col-span-2 min-w-[269px] bg-white border border-grey-200 py-[10.5px] px-4 font-medium rounded-[5px] text-sm text-grey-500">
        {`${moment(startDate).format("DD MMMM YYYY")} - ${moment(endDate).format("DD MMMM YYYY")}`}
      </div>
      <div className="bg-white border border-grey-200 py-[10.5px] px-4 font-medium rounded-[5px] text-sm text-grey-500">
        {classes?.flatMap((item) => item.className).join(", ")}
      </div>
      <div className="bg-white border border-grey-200 py-[10.5px] px-4 font-medium rounded-[5px] text-sm text-grey-500">
        {numberOfSubjectsPerDay || 0}
      </div>
      <div className="bg-white border border-grey-200 py-[10.5px] px-4 font-medium rounded-[5px] text-sm text-grey-500">
        {`${timeAllocationPerSubject.split(":")[0]} Hr : ${timeAllocationPerSubject.split(":")[1]} Mins` || ""}
      </div>
      <div className="flex items-end gap-2">
        <Link href={`timetable/create-assessment-timetable?id=${id}`}>
          <Button className=" border border-grey-200 bg-transparent rounded-[999px] py-[5.5px] px-[10.5px] font-medium text-[#094989]">
            View Timetable
          </Button>
        </Link>
        <div className="size-7 rounded-full bg-[#DB4A3526] flex items-center justify-center">
          <AlertDialog>
            <AlertDialogTrigger>
              <Trash size={20} color="#DB4A35" />
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Delete Timetable</AlertDialogTitle>
              <AlertDialogDescription>Are you sure you want to delete?</AlertDialogDescription>
              {loading ? (
                <Loader className="animate-spin" />
              ) : (
                <AlertDialogFooter>
                  <AlertDialogAction
                    className="bg-error-red text-sm font-medium text-white tracking-[0%] rounded-[5px]"
                    onClick={submit}
                  >
                    Delete
                  </AlertDialogAction>
                  <AlertDialogCancel className="bg-transparent border-none text-grey-500 font-medium text-sm tracking-[0%] rounded-[5px]">
                    Cancel
                  </AlertDialogCancel>
                </AlertDialogFooter>
              )}
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}

export default ActiveAssessmentTimetable;
