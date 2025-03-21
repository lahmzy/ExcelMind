"use client";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowLeft2 } from "iconsax-react";
import { useRouter } from "next/navigation";

const CreateTimetableHeader = ({ title }: { title: string }) => {
  const router = useRouter();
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
        <Button
          onClick={() => router.push("create-timetable/preview")}
          className="bg-white border border-grey-200 py-2.5 px-4 text-sm font-medium text-[#094989]"
        >
          Preview timetable
        </Button>
        <Button className="bg-custom-blue text-white py-2.5 px-4 font-medium text-sm">Save changes</Button>
      </div>
    </div>
  );
};

export default CreateTimetableHeader;
