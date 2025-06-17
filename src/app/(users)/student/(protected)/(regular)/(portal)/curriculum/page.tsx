import File from "@/components/student/portal/curriculum/File";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft2 } from "iconsax-react";
import Link from "next/link";
import React from "react";

const Curriculum = () => {
  return (
    <div className="flex flex-col space-y-[26px] gap-6">
      <div className="flex gap-6">
        <div className="">
          <Link
            href="/student/dashboard"
            className="flex items-center size-8 justify-center gap-2 border border-[#D9D8DE] rounded-full bg-[#fff]"
          >
            <ArrowLeft2 size={16} color="#302F37" />
          </Link>
        </div>
        <div className="space-y-2">
          <h1 className="font-bold text-2xl text-black tracking-[0%]">Curriculum</h1>
        </div>
      </div>
      <div className="bg-[#EDF8FF] rounded-lg py-4 px-6">
        <p className="text-base font-normal text-black leading-normal">
          A school curriculum is the structured set of courses, subjects, and learning experiences designed to educate students at
          different levels. It outlines what students should learn, how it will be taught, and the skills they need to develop.
          The curriculum includes core subjects like math, science, and language, as well as extracurricular activities,
          assessments, and learning objectives set by educational authorities.
        </p>
      </div>

      <Card className="shadow-none bg-white">
        <CardHeader className="flex flex-row justify-between items-center">
          <CardTitle>Select Academic Term</CardTitle>
          <select className="py-2 px-4 rounded-xl border border-grey-400 h-[45px]">
            <option value="1st">1st Term</option>
          </select>
        </CardHeader>
        <CardContent>
            <p className="text-lg font-medium text-[#110C11BF] mb-4">Subject Curriculum</p>
            <div className="grid sm:grid-cols-2 gap-6">
                <File />
                <File />
                <File />
            </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Curriculum;
