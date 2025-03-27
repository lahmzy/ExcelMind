"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import React from "react";
import PositionTrophy from "../PositionTrophy";

const StudentProfile = () => {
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
            <p className="font-sm font-medium text-black tracking-[0%]">78%</p>
          </div>
          <div className=" pr-4 space-y-2 rounded-lg bg-grey-100 p-4">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Grade</p>
            <p className="font-sm font-medium text-black tracking-[0%]">A+</p>
          </div>
          <div className="pr-4 space-y-2 rounded-lg bg-grey-100 p-4">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Attendance</p>
            <p className="font-sm font-medium text-black tracking-[0%]">100%</p>
          </div>
          <div className="space-y-2 rounded-lg bg-grey-100 p-4">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Result Status</p>
            <div>
              <Badge className="bg-[#4BB54333] hover:bg-[#4BB54333] py-1 px-3 rounded-[5px] font-medium text-xs tracking-[0%] text-[#4BB543]">
                Approved
              </Badge>
            </div>
          </div>
        </div>
        <Separator />
        <div className="flex gap-6 items-start flex-col">
          <div className="space-y-3">
            <p className="font-medium text-sm tracking-[0%] text-black">Leaderboard position in Class</p>
            <p className="font-medium text-black tracking-[0%]">5th position out of 30 students</p>
          </div>
          <div className="w-full flex justify-center">
            <PositionTrophy position="5th" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StudentProfile;
