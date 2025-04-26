import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FC } from "react";
import DetailTableCard from "./DetailTableCard";

import { AttendanceRecord } from "./attendanceData";
import NoAttendanceTaken from "./NoAttendanceTaken";

const headers = ["Date", "Subject", "Attendance"];

interface DetailTableProps {
  tableData: AttendanceRecord[];
  isLoading?:boolean
}

const DetailTable: FC<DetailTableProps> = ({ tableData,isLoading }) => {
  return (
    <div className="rounded-xl border border-grey-200">
      {!tableData?.length ? (
        <NoAttendanceTaken isLoading={isLoading} headers={headers} />
      ) : (
        <Table className="rounded-lg">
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
                <TableCell className="py-2">
                  <DetailTableCard subjectTitle={item.subject} timeRange={item.timeRange || ""} />
                </TableCell>
                <TableCell className="text-sm font-medium py-2 text-center ">
                  <Button
                    variant="ghost"
                    size="sm"
                    className={` w-[88px] rounded-[5px] ${["TAUGHT", "PRESENT"].includes(item.status) ? "text-success-green bg-[#E4F4E3]" : ["LATE"].includes(item.status) ? "text-warning-yellow bg-[#FEF2DA]" : "text-error-red bg-[#FAE4E1]"}`}
                  >
                    {item.status}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default DetailTable;
