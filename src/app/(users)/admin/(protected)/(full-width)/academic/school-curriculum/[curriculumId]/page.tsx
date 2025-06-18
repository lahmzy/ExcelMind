"use client";

import CurriculumDetail from "@/components/admin/academic/school-curriculum/admin-curriculum/CurriculumDetail";
import ArrowLeftIcon from "@/components/icons/ArrowLeftIcon";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

const Page = () => {
  const router = useRouter();

  return (
    <section className="px-[54px]">
      <header className="flex justify-between items-center">
        <div className="flex-center gap-5">
          <button
            onClick={() => router.back()}
            type="button"
            className="bg-white rounded-[50%] h-10 lg:h-12 w-10 lg:w-12 flex-center border border-gray-200"
          >
            <ArrowLeftIcon className="w-4 lg:w-6" />
          </button>

          <span className="hidden lg:block font-semibold">JSS 1 Educational Curriculum</span>
        </div>
        <div className="flex items-center gap-3">
          <Button className="h-[39px] px-4 py-[10px] text-primary-blue-300 bg-background rounded-[5px]">Cancel</Button>
          <Button className="h-[39px] px-4 py-[10px] bg-primary-blue-300 text-background rounded-[5px]">Edit</Button>
        </div>
      </header>
      <main className="mt-8 w-full">
        <CurriculumDetail />
      </main>
    </section>
  );
};

export default Page;
