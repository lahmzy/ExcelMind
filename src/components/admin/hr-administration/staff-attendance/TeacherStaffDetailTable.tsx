import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { capitalizeFirstLetter, to24HourFormat } from "@/lib/utils";
import { FC } from "react";
import NoAttendanceTaken from "../../academic/attendance/NoAttendanceTaken";

const headers = ["Date", "Clock-in-Time", "Status"];

interface DetailTableProps {
  tableData: { date: string; checkInTime: string; status?: string }[];
  isLoading?:boolean
}

const TeacherStaffDetailTable: FC<DetailTableProps> = ({ tableData,isLoading }) => {
  return (
    <div className="rounded-xl border border-grey-200">
     {!tableData.length ? <NoAttendanceTaken headers={headers} isLoading={isLoading} /> :  <Table className="rounded-lg">
        <TableHeader className="bg-grey-200">
          <TableRow>
            {headers.map((item, index) => (
              <TableHead
                className="text-grey-500 font-medium text-sm leading-[18.9px] first:rounded-tl-xl last:rounded-tr-xl py-6"
                key={index}
              >
                {item}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableData.map((item, index) => (
            <TableRow key={index} className="items-center">
              <TableCell className="text-xs font-medium text-em-black py-2">{item.date}</TableCell>
              <TableCell className="text-sm font-medium text-grey-500 py-4">
                <input
                  defaultValue={to24HourFormat(item.checkInTime)}
                  className="inline-block grow bg-transparent rounded-[5px] h-9 p-4"
                  type="time"
                />
              </TableCell>
              <TableCell className="py-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-[88px] rounded-[5px] ${item.status === "PRESENT" ? "text-success-green bg-[#E4F4E3]" : item.status === "ABSENT" ? "bg-[#FAE4E1] text-error-red" : "text-warning-yellow bg-[#FEF2DA]"}`}
                >
                  {capitalizeFirstLetter(item.status || "")}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>}
    </div>
  );
};

export default TeacherStaffDetailTable;
