import { Document } from "iconsax-react";

const NoLessonPlanYet = () => {
  return (
    <div className="w-full">
      <div className="min-h-[469px] my-16 flex flex-col gap-8 items-center justify-center border border-grey-200 rounded-[10px]">
        <main className="flex flex-col gap-3 items-center">
          <Document size="60" color="#8999A9" />
          <h4 className="text-lg font-bold text-em-black">No Lesson Plan Uploaded Yet</h4>
          <p className="text-grey-500 font-base font-normal text-center max-w-[871px]">
            Once teachers submit their lesson plans, they will appear here for review. Ensure that the lesson plan structure is
            properly set up so teachers can align their plans accordingly
          </p>
        </main>
      </div>
    </div>
  );
};

export default NoLessonPlanYet;
