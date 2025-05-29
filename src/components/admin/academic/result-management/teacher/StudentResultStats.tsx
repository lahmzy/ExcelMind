import { AssessmentResultAttendanceSummary, AssessmentResultStats, AssessmentResultSummary } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import React, { FC } from "react";
import { AssessmentResultClassVerdict } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { useMemo } from "react";
import { over } from "lodash";
import { mockAttendanceSummary } from "./teacherData";

function Table({ data }: { data: { title: string; value: string }[] }) {
  return (
    <table className="border rounded-[5px] bg-background w-full">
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

const attendanceData = [
  { title: "No of time School opened", value: "100" },
  { title: "No of Time Present", value: "100" },
  { title: "No of Time Absent", value: "0" },
];

interface AttendanceSummaryProps {
  assessmentResultAttendanceSummary: AssessmentResultAttendanceSummary;
}

const AttendanceSummary: FC<AttendanceSummaryProps> = ({
  assessmentResultAttendanceSummary,
}) => {
  const integratedAttendanceData = attendanceData.map((item, index) => ({
    title: item?.title,
    value:
      index === 0
        ? assessmentResultAttendanceSummary?.noOfTimeSchoolOpened
        : index === 1
        ? assessmentResultAttendanceSummary?.noOfTimePresent
        : assessmentResultAttendanceSummary?.noOfTimeAbsent,
  }));
  return (
    <table className="border rounded-[8px] bg-background w-full">
      <thead>
        <tr className="pt-2">
          <td className="pl-6 pt-2 pb-1 text-sm font-medium text-em-black">
            Attendance Summary
          </td>
        </tr>
      </thead>
      <tbody className="mt-0 rounded-8px">
        {integratedAttendanceData.map((item, i) => (
          <tr className="" key={i}>
            <td className="px-6 py-1 border font-medium text-sm text-black leading-[18.9px] tracking-[0%]">
              {item.title}
            </td>
            <td className="border px-6 py-1 min-w-[160px] font-bold text-sm text-black tracking-[0%] leading-[18.9px]">
              {item.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

interface StudentResultStatsProps {
  assessmentResultSummary?: AssessmentResultSummary;
  assessmentResultStats?: AssessmentResultStats;
  attendanceSummary?: AssessmentResultAttendanceSummary;
  overallScore?: number;
}

const StudentResultStats: FC<StudentResultStatsProps> = ({
  assessmentResultSummary,
  assessmentResultStats,
  attendanceSummary,
  overallScore,
}) => {
  //  First Table

  const fmtNum = (v?: number | null) =>
    v == null ? "0" : String(v);

   const firstTable = useMemo(() => {
    return [
      {
        title: "Term results so far",
        value: fmtNum(assessmentResultStats?.totalTermResultSoFar),
      },
      {
        title: "Total subjects taken",
        value: fmtNum(assessmentResultStats?.totalSubjectsTaken),
      },
      {
        title: "Total marks obtained (%)",
        value: fmtNum(assessmentResultStats?.totalMarksObtained),
      },
      {
        title: "Total marks obtainable (%)",
        value: fmtNum(assessmentResultStats?.totalMarksObtainable),
      },
    ];
  }, [
    assessmentResultStats?.totalMarksObtainable,
    assessmentResultStats?.totalMarksObtained,
    assessmentResultStats?.totalSubjectsTaken,
    assessmentResultStats?.totalTermResultSoFar,
  ]);

  // SecondTable

  const secondTable = useMemo(() => {
    // Properly distinguish between 0 and null/undefined values
    const fmt = (v?: number | string | null) => {
      if (v === null || v === undefined || v === "") return "NA";
      return String(v); // This will correctly show 0 as "0"
    };

    const formatVerdict = (
      v?: AssessmentResultClassVerdict | null
    ): string => {
      switch (v) {
        case AssessmentResultClassVerdict.PASS:
          return "PASS";
        case AssessmentResultClassVerdict.FAIL:
          return "FAIL";
        case AssessmentResultClassVerdict.CONDITIONAL_PASS:
          return "CONDITIONAL PASS";
        default:
          return "NA";
      }
    };

    return [
      {
        title: "Compulsory subjects pass rate",
        value:
          assessmentResultSummary?.compulsorySubjectsPassed !== undefined && 
          assessmentResultSummary?.totalCompulsorySubjects !== undefined
            ? `${assessmentResultSummary.compulsorySubjectsPassed} of ${assessmentResultSummary.totalCompulsorySubjects}`
            : "NA",
      },
      {
        title: "Overall score (%)",
        // Use the overallScore prop directly
        value: fmt(overallScore),
      },
      {
        title: "Grade",
        value: fmt(assessmentResultSummary?.grade),
      },
      {
        title: "Class verdict",
        value: formatVerdict(assessmentResultSummary?.classVerdict),
      },
    ];
  }, [
    assessmentResultSummary?.compulsorySubjectsPassed,
    assessmentResultSummary?.totalCompulsorySubjects,
    assessmentResultSummary?.grade,
    assessmentResultSummary?.classVerdict,
    overallScore,
  ]);

  return (
    <div className="pb-4">
      <div className="flex gap-4">
        <Table data={firstTable} />
        <Table data={secondTable} />
        <AttendanceSummary
          assessmentResultAttendanceSummary={attendanceSummary || mockAttendanceSummary}
        />
      </div>
    </div>
  );
};

export default StudentResultStats;
