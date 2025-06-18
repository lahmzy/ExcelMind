import { Button } from "@/components/ui/button";
import { Setting2, Setting4 } from "iconsax-react";
import Link from "next/link";

const NoLessonPlanConfiguration = () => {
  return (
    <div>
      <div className="min-h-[469px] my-16 flex flex-col gap-8 items-center justify-center border border-grey-200 rounded-[10px]">
        <main className="flex flex-col gap-3 items-center">
          <Setting4 size="60" color="#8999A9" />
          <h4 className="text-lg font-bold text-em-black">
           Configure Lesson Plan for Teachers
          </h4>
          <p className="text-grey-500 font-base font-normal text-center max-w-[871px]">
           {`To enable teachers to upload lesson plans, the admin must first set up the lesson plan format. This ensures consistency and alignment with the school's curriculum, providing a clear structure for teachers to follow.`}
          </p>
        </main>
        <Link href="/admin/academic/school-curriculum/lesson-plan">
          <Button className="flex gap-2 items-center h-[39px] px-4 bg-primary-blue-300">
            <Setting2 size={16} color="#fff" />
            <span className="inline-block text-background font-medium text-sm">Configure Lesson Plan</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NoLessonPlanConfiguration;
