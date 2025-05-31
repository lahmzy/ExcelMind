"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import useClassAttendanceSummary from "@/hooks/graphql/queries/teacher/useClassAttendanceSummary";
import useTeacherClassWithArms from "@/hooks/graphql/queries/teacher/useTeacherClassWithArms";
import { getTodayDate, weekOptions } from "@/lib/utils";
import { Calendar, Chart1 } from "iconsax-react";
import { Loader } from "lucide-react";
import moment from "moment";
import { FC, useEffect, useState } from "react";
import PieGuage from "./PieGuage";
import { summarizeAttendance } from "@/lib/utils";

interface StatusInfoProp {
  status: "Present" | "Absent" | "Late";
  amount: number;
}

const StatusInfo: FC<StatusInfoProp> = ({ status, amount }) => {
  return (
    <div className="flex flex-col items-center  justify-center border-r border-r-grey-300 last:border-r-0">
      <p className="text-grey-500 text-sm font-medium">{status}</p>
      <span className="text-grey-500 text-xs font-normal">{amount}</span>
    </div>
  );
};

interface StatusRateIndicator {
  status: "Present" | "Absent" | "Late";
  rate: number;
}

const StatusRateIndicator: FC<StatusRateIndicator> = ({ status, rate }) => {
  return (
    <div className="flex gap-[2px] items-center">
      <span
        className={`inline-block w-2 h-1 rounded-[2px] ${
          status === "Present" ? "bg-success-green" : status === "Absent" ? "bg-error-red" : "bg-warning-yellow"
        }`}
      ></span>
      <div className="flex flex-col gap-2">
        <h3 className="text-black font-medium text-xs">{`${rate}%`}</h3>
        <p className="text-grey-500 font-normal text-xs">{status}</p>
      </div>
    </div>
  );
};

function EmptyState() {
  return (
    <div className="flex flex-col justify-center items-center space-y-4 py-4">
      <Chart1 size={24} color="#4BB543" />
      <p className="font-medium text-base text-center text-grey-500 tracking-[0%]">No Attendance Report</p>
    </div>
  );
}

const Attendances = () => {
  const startOfWeek = moment().startOf("isoWeek").format("D MMM YYYY");
  const endOfWeek = moment().endOf("isoWeek").format("D MMM YYYY");
  const [currentDay, setCurrentDay] = useState(getTodayDate());
  const [classArmId, setClassArmId] = useState("");

  const { classesWithArms } = useTeacherClassWithArms();

  useEffect(() => {
    if (classesWithArms.length) {
      setClassArmId(classesWithArms[0].armId);
    }
  }, [classesWithArms]);

  const { data: studentList, loading, refetch } = useClassAttendanceSummary({ classLevelId: classArmId, attendanceDate: currentDay });

  useEffect(() => {
    if (classArmId && currentDay) {
      refetch();
    }
  }, [classArmId, currentDay, refetch]);

  const counts = summarizeAttendance(studentList?.data || [])

  const present = counts?.totalPresent || 0
  const late = counts?.totalLate || 0
  const absent= counts?.totalAbsent || 0
  const total = counts?.totalStudents ||0

  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4 flex-row flex-wrap gap-3 justify-between items-center">
        <CardTitle className="font-bold text-black tracking-[0%] text-base">Attendances</CardTitle>
        <div className="text-sm flex gap-2 items-center text-gray-500">
          <Calendar size={16} color="#8999A9" />
          <span>{`${startOfWeek} - ${endOfWeek}`}</span>
        </div>
      </CardHeader>
      <Separator />
      {loading ? (
        <Loader className="animate-spin justify-center items-center" />
      ) : studentList?.data?.length ? (
        <>
          <CardContent className="px-4 py-4 flex flex-col gap-4">
            <section className="flex flex-col gap-4 px-2">
              <h3 className="font-medium text-sm text-em-black">This week</h3>
              <div className="flex gap-[10px]">
                {weekOptions.map((item, index) => (
                  <p
                    key={index}
                    onClick={() => setCurrentDay(item.value)}
                    className={`text-xs font-medium rounded-[4px] hover:cursor-pointer h-8 w-8 flex flex-col items-center justify-center ${currentDay === item.value ? "text-background bg-primary-blue-300" : "border text-primary-blue-300 border-primary-blue-300"} `}
                  >
                    {item.label}
                  </p>
                ))}
              </div>
            </section>
            <main className="mt-2">
              <div className="grid grid-cols-3  border px-2 border-grey-300 py-2 rounded-[8px]">
                <StatusInfo status="Present" amount={present} />
                <StatusInfo status="Absent" amount={absent} />
                <StatusInfo status="Late" amount={late} />
              </div>
              <div className="flex flex-col items-center gap-3 mt-4">
                <PieGuage present={present} absent={absent} late={late} total={total} />
                <div className="grid grid-cols-3 gap-7">
                  <StatusRateIndicator rate={Math.round((present/total)*100)} status="Present" />
                  <StatusRateIndicator rate={Math.round((late/total) * 100)} status="Late" />
                  <StatusRateIndicator rate={Math.round((absent/total) *100)} status="Absent" />
                </div>
              </div>
            </main>
          </CardContent>
          <Separator />
          <CardFooter className=" py-2">
            <span className="text-primary-blue-300  ml-auto inline-block hover:cursor-pointer font-medium text-xs">View All</span>
          </CardFooter>
        </>
      ) : (
        <EmptyState />
      )}
    </Card>
  );
};

export default Attendances;
