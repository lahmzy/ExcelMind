"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useTempTimetableStore } from "@/store/admin-tempTimetable-store";
import { ArrowLeft } from "iconsax-react";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const CreateTimetableHeader = ({ title }: { title: string }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const structureID = searchParams.get("id");
  const classId = searchParams.get("class");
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

        <span className="hidden text-black text-2xl tracking-[0%] lg:block font-semibold">{title}</span>
      </div>
      <div className="flex gap-3">
        <Link
          href={`create-timetable/preview?id=${structureID}&class=${classId}`}
          className="block bg-white border border-grey-200 py-2.5 px-4 text-sm font-medium text-[#094989] rounded-[5px]"
        >
          Preview timetable
        </Link>
        <ConfirmAlert classId={classId || ""} />
      </div>
    </div>
  );
};

export default CreateTimetableHeader;

function ConfirmAlert({ classId }: { classId: string }) {
  const [dialogOpen, setDialogOpen] = useState(false);

  const { classLevels, isLoading } = useClassLevels();
  const currentClassLevel = classLevels?.find((cls) => cls.id === classId);

  const { timetableIds, loading } = useTempTimetableStore();

  // if class arms length matches number of items in the timetable store, it means timetable was created for all classArms
  const isCompleted = currentClassLevel?.classArms && currentClassLevel?.classArms.length <= timetableIds?.length;
  console.log(currentClassLevel?.classArms.length, timetableIds?.length);

  if (isLoading || loading) {
    return <Loader2 className="animate-spin" size={14} />;
  }

  if (isCompleted) {
    return (
      <Button form="timetable-form" className="bg-custom-blue text-white py-2.5 px-4 font-medium text-sm">
        Save changes
      </Button>
    );
  }

  return (
    <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <AlertDialogTrigger className="bg-custom-blue rounded-[5px] text-white py-2.5 px-4 font-medium text-sm">
        Save changes
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Submit Timetable</AlertDialogTitle>
          <AlertDialogDescription> You haven&apos;t completed setup for each class arm</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Go back</AlertDialogCancel>
          <AlertDialogAction disabled={loading} form="timetable-form">
            Continue Anyway
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
