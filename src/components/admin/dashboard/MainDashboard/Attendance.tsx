"use client";

import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowRight, Calendar, Calendar2 } from "iconsax-react";
import Link from "next/link";
import { useState } from "react";

const data = [
  {
    label: "Junior secondary school",
    value: "junior",
  },
  {
    label: "Senior secondary school",
    value: "senior",
  },
];

function EmptyList() {
  return (
    <div className="p-3 flex flex-col justify-center items-center">
      <Calendar2 size={24} color="#8999A9" />
      <p className="text-grey-400">No Attendance Taken Yet</p>
    </div>
  );
}
const Attendance = () => {
  const [value, setValue] = useState("junior");
  return (
    <Card>
      <CardHeader className="flex flex-row justify-end pb-[34px]">
        <CustomRadio data={data} value={value} setValue={setValue} />
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-8">
          <div className="">
            <div className="flex justify-between items-center gap-3 mb-3">
              <p className="font-bold text-sm text-black">Teachers Attendance</p>
              <p className="font-medium text-xs text-grey-400 flex items-center gap-1">
                <Calendar size={14} color="#8999A9" /> Today
              </p>
            </div>
            <hr />
            <div className="mt-3">
              <EmptyList />
            </div>
          </div>
          <div className="">
            <div className="flex justify-between items-center gap-3 mb-3">
              <p className="font-bold text-sm text-black">Students Attendance</p>
              <p className="font-medium text-xs text-grey-400 flex items-center gap-1">
                <Calendar size={14} color="#8999A9" /> Today
              </p>
            </div>
            <hr />
            <div className="mt-3">
              <EmptyList />
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <Link href="/admin/dashboard" className="rounded-full size-8 bg-primary-blue-100 flex items-center justify-center">
            <ArrowRight size={16} color="#107FEF" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default Attendance;
