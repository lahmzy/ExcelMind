import { title } from "process";
import React from "react";

function Table({ data }: { data: { title: string; value: string }[] }) {
  return (
    <table className="border rounded-[5px]">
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

const AttendanceSummary = () => {
  return (
    <table className="border rounded-[8px]">
      <div className="pl-6 pt-2 text-sm font-medium text-em-black">Attendance Summary</div>
    <tbody className="mt-0 rounded-8px">
      {attendanceData.map((item, i) => (
        <tr className="" key={i}>
          <td className="px-6 py-1 border font-medium text-sm text-black leading-[18.9px] tracking-[0%]">{item.title}</td>
          <td className="border px-6 py-1 min-w-[160px] font-bold text-sm text-black tracking-[0%] leading-[18.9px]">
            {item.value}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
  );
};

const StudentResultStats = () => {
  return (
    <div className="flex p-4 gap-8 justify-between">
      <AttendanceSummary />
      <Table data={firstTable} />
      <Table data={secondTable} />
    </div>
  );
};

export default StudentResultStats;
