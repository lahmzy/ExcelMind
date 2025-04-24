"use client"

import QuestionCard from "@/components/student/portal/assignment/QuestionCard";
import { Slider } from "@/components/ui/slider";
import { questionOptions } from "@/components/student/portal/assignment/assignmentData";

const Page = () => {
  return (
    <div className="mx-auto max-w-[560px] flex flex-col items-center mt-5">
      <Slider defaultValue={[50]} max={100} step={1} className="w-full" />
      <main className="w-full mt-7">
        <QuestionCard options={questionOptions} questionTitle="A rectangular garden has a length that is 5 meters longer than its width. If the perimeter of the garden is 34 meters, what are the dimensions of the garden?" />
      </main>
    </div>
  );
};

export default Page;
