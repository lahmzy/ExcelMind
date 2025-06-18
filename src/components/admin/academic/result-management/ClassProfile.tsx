"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import React,{FC} from "react";
import { ClassInfo } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";
import { StatusBadge } from "./ClassResultTable";
import jacobJones from "../../../../../public/images/jacobJones.png";

interface ClassProfileProps {
   classInfo?: ClassInfo
   isLoading?:boolean
}

const ClassProfile:FC<ClassProfileProps> = ({classInfo,isLoading}) => {
  return (
    <Card className="border border-grey-200 rounded-[10px]">
      <CardHeader>
        <CardTitle className="font-bold text-2xl text-black tracking-[0%]"> {classInfo?.name || ""}</CardTitle>
      </CardHeader>
      {isLoading ? <p className="text-em-black flex justify-center">Loading.. Class Profile</p> : <CardContent className="space-y-4">
        <Separator />
        <div className="grid grid-cols-4 gap-6">
          <div className="border-r border-grey-200 pr-4 space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Total Students</p>
            <p className="font-sm font-medium text-black tracking-[0%]">{classInfo?.totalStudents || 0}</p>
          </div>
          <div className="border-r border-grey-200 pr-4 space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Last Updated</p>
            <p className="font-sm font-medium text-black tracking-[0%]">{classInfo?.resultCompletionPercentage}%</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Class Result Status</p>
            <div>
                {StatusBadge({ title: classInfo?.status ||""})}
            </div>
          </div>
        </div>
        <Separator />
        <div className="flex gap-4 items-center">
          <Image src={classInfo?.teacher?.avatarUrl || jacobJones } alt="teacher profile" width={48} height={48} className="size-12 rounded-full" />
          <div className="space-y-2">
            <p className="font-medium text-sm tracking-[0%] text-grey-500">Class Teacher</p>
            <p className="font-medium text-black tracking-[0%]">{classInfo?.teacher?.fullName || ""}</p>
          </div>
        </div>
      </CardContent>}
    </Card>
  );
};

export default ClassProfile;
