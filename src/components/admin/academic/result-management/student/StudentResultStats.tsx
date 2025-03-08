import ControlledModal from "@/components/modal/ControlledModal";
import { Badge } from "@/components/ui/badge";
import { Edit2 } from "iconsax-react";
import { title } from "process";
import React, { useState } from "react";
import ChangeResultVerdict from "./ChangeResultVerdict";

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
    <table className="border rounded-[8px] bg-background">
      <thead>
        <tr className="pt-2">
          <td className="pl-6 pt-2 pb-1 text-sm font-medium text-em-black">Attendance Summary</td>
        </tr>
      </thead>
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
  const [openVerdictPopOver, setOpenVerdictPopOver] = useState(false);

  const handleOpen = (val: boolean) => {
    setOpenVerdictPopOver(val);
  };
  return (
    <div className="pb-4">
      <div className="flex p-4 gap-4 bg-gray-50">
        <AttendanceSummary />
        <Table data={firstTable} />
        <Table data={secondTable} />
      </div>
      <Badge className="flex gap-1 hover:bg-accent cursor-pointer border px-4 py-[10px] ml-auto items-center bg-background mr-4 border-grey-200 w-[171px] rounded-[5px]">
        <Edit2 size={16} color="#094989" />
        <span onClick={()=> setOpenVerdictPopOver(true)} className="text-primary-blue-300 font-medium text-xs">Change Class Verdict</span>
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
