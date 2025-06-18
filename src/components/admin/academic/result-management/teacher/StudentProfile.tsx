"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { capitalizeFirstLetter, getOrdinalSuffix } from "@/lib/utils";
import { FC } from "react";
import PositionTrophy from "../PositionTrophy";

interface StudentProfileProps {
  overallScore: number;
  resultStatus: string;
  attendanceRate: number;
  grade: string;
  totalStudentsInClass:number
  classPosition: number
}

const StudentProfile: FC<StudentProfileProps> = ({ overallScore, attendanceRate, grade, resultStatus, totalStudentsInClass,classPosition }) => {

  return (
    <Card className="border border-grey-200 rounded-[10px]">
      <CardHeader>
        <CardTitle className="text-left font-bold text-base tracking-[0%] text-black mb-4">Performance Summary</CardTitle>
        <Separator />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-6">
          <div className=" pr-4 space-y-2 rounded-lg bg-grey-100 p-4">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Overall Score</p>
            <p className="font-sm font-medium text-black tracking-[0%]">{overallScore}%</p>
          </div>
          <div className=" pr-4 space-y-2 rounded-lg bg-grey-100 p-4">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Grade</p>
            <p className="font-sm font-medium text-black tracking-[0%]">{grade}</p>
          </div>
          <div className="pr-4 space-y-2 rounded-lg bg-grey-100 p-4">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Attendance</p>
            <p className="font-sm font-medium text-black tracking-[0%]">{attendanceRate}%</p>
          </div>
          <div className="space-y-2 rounded-lg bg-grey-100 py-4 px-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Result Status</p>
            <div>
              <Badge
                className={`py-1 px-0 rounded-[5px] flex flex-wrap  font-medium text-base tracking-[0%] bg-transparent ${
                  resultStatus === "APPROVED"
                    ? " text-[#4BB543]"
                    : resultStatus === "PENDING"
                      ? " text-warning-yellow"
                      : ["NOT_SUBMITTED","AWAITING_FEEDBACK"].includes(resultStatus)
                        ? "text-warning-yellow"
                        : resultStatus === "REJECTED"
                          ? "text-error-red"
                          : ""
                }`}
              >
                {capitalizeFirstLetter(resultStatus)}
              </Badge>
            </div>
          </div>
        </div>
        <Separator />
        <div className="flex gap-6 items-start flex-col">
          <div className="space-y-3">
            <p className="font-medium text-sm tracking-[0%] text-black">Leaderboard position in Class</p>
            <p className="font-medium text-black tracking-[0%]">{getOrdinalSuffix(classPosition)} position out of {totalStudentsInClass} students</p>
          </div>
          <div className="w-full flex justify-center">
            <PositionTrophy position={getOrdinalSuffix(classPosition)} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentProfile;
