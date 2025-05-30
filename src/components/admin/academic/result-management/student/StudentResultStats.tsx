import ControlledModal from "@/components/modal/ControlledModal";
import { Badge } from "@/components/ui/badge";
import { Edit2 } from "iconsax-react";
import { title } from "process";
import React, { FC, useState } from "react";
import ChangeResultVerdict from "./ChangeResultVerdict";
import { AttendanceStatistics, ResultSummary,CumulativeResultStats } from "@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail";
import { useMemo } from "react";


function Table({ data }: { data: { title: string; value: string }[] }) {
  return (
    <table className="border rounded-[5px] bg-background">
      <tbody className="">
        {data.map((item, i) => (
          <tr className="" key={i}>
            <td className="px-6 py-3 border font-medium text-sm text-black leading-[18.9px] tracking-[0%]">{item.title}</td>
            <td className="border px-6 py-3 min-w-[160px] font-bold text-sm text-black tracking-[0%] leading-[18.9px]">
              {item.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

interface FirstTableProps{
 termResultSoFar:number,
 totalSubjectTaken: number,
 totalMarksObtainable: number
 totalMarksObtained:number
}

const firstTable = [
  {
    title: "Total term result so far",
    value: "1",
  },
  {
    title: "Total subjects taken",
    value: "5",
  },
  {
    title: "Total marks obtainable (%)",
    value: "500",
  },
  {
    title: "Total marks obtained (%)",
    value: "396",
  },
];

const FirstTable:FC<FirstTableProps> = ({termResultSoFar,totalSubjectTaken,totalMarksObtained,totalMarksObtainable}) => {
  
   const integratedAttendanceData = firstTable.map((item, index) => ({
    title: item?.title,
    value:
      index === 0
        ? termResultSoFar
        : index === 1
        ? totalSubjectTaken
        : index === 2
        ? totalMarksObtainable
        : totalMarksObtained
  }));

  return (
      <table className="border rounded-[5px] bg-background">
      <tbody className="">
        {integratedAttendanceData.map((item, i) => (
          <tr className="" key={i}>
            <td className="px-6 py-3 border font-medium text-sm text-black leading-[18.9px] tracking-[0%]">{item.title}</td>
            <td className="border px-6 py-3 min-w-[160px] font-bold text-sm text-black tracking-[0%] leading-[18.9px]">
              {item.value || 0}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )

}

const secondTable = [
  {
    title: "Compulsory subjects pass rate",
    value: "2 of 2",
  },
  {
    title: "Overall score (%)",
    value: "78",
  },
  {
    title: "Grade",
    value: "A+",
  },
  {
    title: "Class verdict",
    value: "PASS",
  },
];

interface SecondTableProps {
  compulsorySubjectPassed:number,
  overallScore:number,
  grade: string,
  classVerdict:string
}

const SecondTable:FC<SecondTableProps> = ({compulsorySubjectPassed,overallScore,grade,classVerdict}) => {
  
   const integratedAttendanceData = secondTable.map((item, index) => ({
    title: item?.title,
    value:
      index === 0
        ? compulsorySubjectPassed
        : index === 1
        ? overallScore
        : index === 2
        ? grade
        : classVerdict
  }));

  return (
      <table className="border rounded-[5px] bg-background">
      <tbody className="">
        {integratedAttendanceData.map((item, i) => (
          <tr className="" key={i}>
            <td className="px-6 py-3 border font-medium text-sm text-black leading-[18.9px] tracking-[0%]">{item.title}</td>
            <td className="border px-6 py-3 min-w-[160px] font-bold text-sm text-black tracking-[0%] leading-[18.9px]">
              {item.value || 0}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )

}

const attendanceData = [
  { title: "No of time School opened", value: "100" },
  { title: "No of Time Present", value: "100" },
  { title: "No of Time Absent", value: "0" },
];

interface AttendanceSummary {
   attendanceStats?: AttendanceStatistics
}

const AttendanceSummary:FC<AttendanceSummary> = ({attendanceStats}) => {

   const integratedAttendanceData = attendanceData.map((item, index) => ({
    title: item?.title,
    value:
      index === 0
        ? attendanceStats?.totalSchoolOpened
        : index === 1
        ? attendanceStats?.totalAbsent
        : attendanceStats?.totalPresent,
    }));
  return (
    <table className="border rounded-[8px] bg-background">
      <thead>
        <tr className="pt-2">
          <td className="pl-6 pt-2 pb-1 text-sm font-medium text-em-black">Attendance Summary</td>
        </tr>
      </thead>
      <tbody className="mt-0 rounded-8px">
       {integratedAttendanceData.map((item, i) => (
          <tr className="" key={i}>
            <td className="px-6 py-1 border font-medium text-sm text-black leading-[18.9px] tracking-[0%]">
              {item.title}
            </td>
            <td className="border px-6 py-1 min-w-[160px] font-bold text-sm text-black tracking-[0%] leading-[18.9px]">
              {item.value || 0}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

interface StudentResultStats{
  attendanceStats?: AttendanceStatistics
  resultSummary?: ResultSummary
  cummulativeResult?: CumulativeResultStats
}

const StudentResultStats:FC<StudentResultStats> = ({attendanceStats,resultSummary,cummulativeResult}) => {
  const [openVerdictPopOver, setOpenVerdictPopOver] = useState(false);

  const handleOpen = (val: boolean) => {
    setOpenVerdictPopOver(val);
  };


  
  return (
    <div className="pb-4">
      <div className="flex p-4 gap-4 bg-gray-50">
        <AttendanceSummary />
        <FirstTable totalMarksObtained={cummulativeResult?.totalMarksObtained||0} totalMarksObtainable={cummulativeResult?.totalMarksObtainable||0} termResultSoFar={0} totalSubjectTaken={resultSummary?.totalSubjects || 0} />
        <SecondTable compulsorySubjectPassed={0} grade={resultSummary?.grade || ""} classVerdict={cummulativeResult?.verdict || ""} overallScore={resultSummary?.overallScore || 0} />
      </div>
      <Badge onClick={()=> setOpenVerdictPopOver(true)} className="flex gap-1 hover:bg-accent cursor-pointer border px-4 py-[10px] ml-auto items-center bg-background mr-4 border-grey-200 w-[171px] rounded-[5px]">
        <Edit2 size={16} color="#094989" />
        <span className="text-primary-blue-300 font-medium text-xs">Change Class Verdict</span>
      </Badge>
      <ControlledModal
        open={openVerdictPopOver}
        handleOpen={(val) => handleOpen(val)}
        content={<ChangeResultVerdict handleClose={() => handleOpen(false)} />}
      />
    </div>
  );
};

export default StudentResultStats;
