"use client";

import { Badge } from "@/components/ui/badge";
import { useAssessmentsStructure } from "@/hooks/graphql/queries/admin/useAssessmentsStructure";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { cn } from "@/lib/utils";
import { Add, Book1, Tag } from "iconsax-react";
import { Loader } from "lucide-react";
import Link from "next/link";

const Grading = () => {
  const { data, isLoading } = useAssessmentsStructure();
  const { classLevels } = useClassLevels();

  function generateColor(status: string) {
    switch (status.toLowerCase()) {
      case "excellent":
        return "text-success-green bg-[#4BB54333]";
      case "very good":
        return "text-primary-light-blue-300 bg-primary-light-blue-100";
      case "average":
        return "text-warning-yellow bg-[#F8A60A33]";
      case "poor":
        return "text-accent-orange-200 bg-accent-orange-100";
      default:
        return "text-error-red bg-[#E8503A33]";
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center">
        <Loader className="animate-spin" />
      </div>
    );
  }
  return (
    <div className="space-y-8 pb-10 w-[644px] ">
      <div className="flex justify-end">
        <Link
          href="/admin/academic/settings/manage-assessment"
          className="inline-flex items-center gap-2 px-3 py-2 text-sm border border-grey-200 rounded-md hover:bg-gray-50 text-[#4A40BF]"
        >
          <Book1 size={16} color="#094989" />
          <span>Manage Assessment Setup</span>
        </Link>
      </div>

      <div className="bg-[#F2F5F8] rounded-lg p-6 space-y-6">
        <h1 className="font-semibold text-gray-800">Assessment Structure</h1>

        {/* Assessment Type Section */}
        <div className="bg-white rounded-lg overflow-hidden">
          <div className="bg-[#DBE5F0] grid grid-cols-3 gap-6 px-10 py-4 text-grey-500 tracking-[0%] text-sm font-medium">
            <h3>Assessment Type</h3>
            <h3 className="text-center">Total Score (%)</h3>
            <h3>Applicable Classes</h3>
          </div>
          {data?.assessmentStructures && data?.assessmentStructures?.length > 0 ? (
            data.assessmentStructures.map((item) => (
              <div
                className="grid grid-cols-3 gap-6 px-10 py-4 text-sm font-medium border-b last:border-none text-black"
                key={item.id}
              >
                <p className="tracking-[0%]">{item.assessmentType || ""}</p>
                <p className="font-medium text-sm tracking-[0%] text-center">{item.totalScore || 0}</p>
                <div className="flex gap-2 flex-wrap">
                  {item.applicableClasses?.length === classLevels?.length ? (
                    <p className="text-sm font-medium tracking-[0%]">All Classes</p>
                  ) : (
                    item.applicableClasses.map((cls) => (
                      <p className="text-sm font-medium tracking-[0%]" key={cls.id}>
                        {cls.className?.split("_").join(" ")}
                      </p>
                    ))
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-4 ">
              <div className="space-y-2 flex flex-col justify-center items-center">
                <Book1 size={24} color="#8999A9" />
                <p>No assessments added yet</p>
              </div>
              <Link
                href="/admin/academic/settings/manage-assessment"
                className="bg-primary-blue-300 text-white flex items-center justify-center py-[10px] px-4 rounded-[5px] gap-2 font-medium text-sm tracking-[0%]"
              >
                <Add size={16} color="#fff" />
                <span>Add Assessment</span>
              </Link>
            </div>
          )}
        </div>

        {/* Grading Scale Section */}
        <h2 className="font-semibold">Grading Scale</h2>
        <div className="bg-white rounded-lg overflow-hidden">
          <div className="bg-[#DBE5F0] grid grid-cols-3 gap-6 px-10 py-4 text-grey-500 tracking-[0%] text-sm font-medium">
            <h3>Score Range (%)</h3>
            <h3>Grade</h3>
            <h3>Remark</h3>
          </div>

          {data?.gradingScales && data?.gradingScales?.length > 0 ? (
            data?.gradingScales.map((item) => (
              <div className="grid grid-cols-3 gap-6 px-10 py-3 text-sm font-medium" key={item.id}>
                <h3>{`${item.rangeStart || 0}% - ${item.rangeEnd || 0}%`}</h3>
                <h3>{item.grade || ""}</h3>
                <div>
                  <Badge
                    className={cn(
                      "hover:bg-inherit text-xs font-medium tracking-[0%] p-1 px-4 rounded-[5px] max-w-[95px] w-full flex items-center justify-center",
                      generateColor(item.remarks),
                    )}
                  >
                    {item.remarks}
                  </Badge>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-4 ">
              <div className="space-y-2 flex flex-col justify-center items-center">
                <Book1 size={24} color="#8999A9" />
                <p>No grades added yet</p>
              </div>
              <Link
                href="/admin/academic/settings/manage-assessment"
                className="bg-primary-blue-300 text-white flex items-center justify-center py-[10px] px-4 rounded-[5px] gap-2 font-medium text-sm tracking-[0%]"
              >
                <Add size={16} color="#fff" />
                <span>Add Assessment</span>
              </Link>
            </div>
          )}
        </div>

        {/* Compulsory Subjects Section */}
        <h2 className="font-semibold">All Subjects</h2>
        <div className="bg-white rounded-lg overflow-hidden">
          <div className="bg-[#DBE5F0] grid grid-cols-3 gap-6 px-10 py-4 text-grey-500 tracking-[0%] text-sm font-medium">
            <h3>All Subject</h3>
            <h3>Applicable Classes</h3>
            <h3>Pass Mark (%)</h3>
          </div>

          {data?.compulsorySubjects && data?.compulsorySubjects?.length > 0 ? (
            data?.compulsorySubjects.map((item) => (
              <div className="grid grid-cols-3 gap-6 px-10 text-sm font-medium border-b last:border-none" key={item.id}>
                <h3 className="border-r py-4 flex items-start">
                  {item.isCompulsory && <Tag size={14} color="#094989" />}
                  {item.subjectName || ""}
                </h3>
                <div className="flex flex-col gap-2 ">
                  {item.applicableClasses?.length === classLevels?.length ? (
                    <h3 className="border-b last:border-none py-4">All Classes</h3>
                  ) : (
                    item.applicableClasses.map((cls) => (
                      <h3 className="border-b last:border-none py-4" key={cls.id}>
                        {cls.className?.split("_").join(" ")}
                      </h3>
                    ))
                  )}
                </div>
                <h3 className="py-4 font-bold text-sm tracking-[0%] text-black border-l px-4">{item.passMark || 0}</h3>
              </div>
            ))
          ) : (
            <div className="p-12 flex flex-col items-center justify-center text-slate-400 space-y-4 ">
              <div className="space-y-2 flex flex-col justify-center items-center">
                <Book1 size={24} color="#8999A9" />
                <p>No subjects added yet</p>
              </div>
              <Link
                href="/admin/academic/settings/manage-assessment"
                className="bg-primary-blue-300 text-white flex items-center justify-center py-[10px] px-4 rounded-[5px] gap-2 font-medium text-sm tracking-[0%]"
              >
                <Add size={16} color="#fff" />
                <span>Add Assessment</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Grading;
