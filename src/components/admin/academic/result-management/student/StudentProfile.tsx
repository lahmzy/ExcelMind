"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { capitalizeFirstLetter, getOrdinalSuffix } from "@/lib/utils";
import Image from "next/image";
import { FC } from "react";
import PositionTrophy from "../PositionTrophy";
import { humanizeEnum } from "@/lib/utils";

interface StudentProfileProps {
  grade: string;
  overallScore: number;
  position?: number;
  status: string;
  totalStudents?: number;
  totalSubjects: number;
  fullName: string;
  avatarUrl?: string;
  classLevel?: string;
}

const StudentProfile: FC<StudentProfileProps> = ({
  grade,
  overallScore,
  position,
  status,
  totalStudents,
  totalSubjects,
  fullName,
  avatarUrl,
  classLevel,
}) => {
  return (
    <Card className="border border-grey-200 rounded-[10px]">
      <CardHeader>
        <Image src="/images/user.png" alt="student profile image" width={64} height={64} className="size-[64px]" />
        <CardTitle className="mt-3 mb-2 font-bold text-lg text-black tracking-[0%]">{fullName}</CardTitle>
        <p className="font-medium text-sm text-grey-500 tracking-[0%]">{classLevel}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <Separator />
        <div className="grid grid-cols-4 gap-6">
          <div className="border-r border-grey-200 pr-4 space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Subjects taken</p>
            <p className="font-sm font-medium text-black tracking-[0%]">{totalSubjects}</p>
          </div>
          <div className="border-r border-grey-200 pr-4 space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Overall Score</p>
            <p className="font-sm font-medium text-black tracking-[0%]">{overallScore}%</p>
          </div>
          <div className="border-r border-grey-200 pr-4 space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Grade</p>
            <p className="font-sm font-medium text-black tracking-[0%]">{grade}</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Class Result Status</p>
            <div>
              <Badge
                className={`py-1 px-2 flex justify-center rounded-[5px] font-medium text-base tracking-[0%] min-w-[130px] bg-transparent ${
                  status === "APPROVED"
                    ? " text-[#4BB543] bg-[#E4F4E3]"
                    : status === "PENDING"
                      ? " text-warning-yellow bg-[#FEEDCE]"
                      : ["NOT_SUBMITTED","AWAITING_FEEDBACK"].includes(status)
                        ? "text-warning-yellow bg-[#FEEDCE]"
                        : status === "REJECTED  bg-[#FADCD8]"
                          ? "text-error-red"
                          : ""
                }`}
              >
                {humanizeEnum(status)}
              </Badge>
            </div>
          </div>
        </div>
        <Separator />
        <div className="flex gap-6 items-center">
          <PositionTrophy position={getOrdinalSuffix(position||0)} />
          <div className="space-y-3">
            <p className="font-medium text-sm tracking-[0%] text-black">Leaderboard position in Class</p>
            <p className="font-medium text-black tracking-[0%]">Out of {totalStudents} students</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentProfile;
