"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import React from "react";

const ClassProfile = () => {
  return (
    <Card className="border border-grey-200 rounded-[10px]">
      <CardHeader>
        <CardTitle className="font-bold text-2xl text-black tracking-[0%]">JSS 2 - GOLD</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Separator />
        <div className="grid grid-cols-4 gap-6">
          <div className="border-r border-grey-200 pr-4 space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Total Students</p>
            <p className="font-sm font-medium text-black tracking-[0%]">13</p>
          </div>
          <div className="border-r border-grey-200 pr-4 space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Last Updated</p>
            <p className="font-sm font-medium text-black tracking-[0%]">78%</p>
          </div>
          <div className="space-y-2">
            <p className="font-medium text-xs text-grey-500 tracking-[0%]">Class Result Status</p>
            <div>
              <Badge className="bg-[#4BB54333] hover:bg-[#4BB54333] py-1 px-3 rounded-[5px] font-medium text-xs tracking-[0%] text-[#4BB543]">
                Approved
              </Badge>
            </div>
          </div>
        </div>
        <Separator />
        <div className="flex gap-4 items-center">
          <Image src="/images/user.png" alt="teacher profile" width={48} height={48} className="size-12 rounded-full" />
          <div className="space-y-2">
            <p className="font-medium text-sm tracking-[0%] text-grey-500">Class Teacher</p>
            <p className="font-medium text-black tracking-[0%]">Jacob Jones</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ClassProfile;
