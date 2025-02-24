"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, ArrowLeft2 } from "iconsax-react";
import { useRouter } from "next/navigation";

const ResultHeader = ({ title }: { title: string }) => {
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
      <div>
        <div className="w-fit">
          <Select>
            <SelectTrigger className="px-4 py-[10px] text-xs tracking-[0%] text-black font-medium border-[0.5px] border-grey-300 h-auto bg-grey-100">
              <SelectValue placeholder="Class - Term" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025/2026 Term 1">2025/2026 - Term 1</SelectItem>
              <SelectItem value="2025/2026 Term 2">2025/2026 - Term 2</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};

export default ResultHeader;
