import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DailySchoolAttendanceRecord } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSchoolAttendanceDetail";
import { Calendar2 } from "iconsax-react";
import { FC } from "react";
import NoAttendanceTaken from "./NoAttendanceTaken";

interface DetailTableProps {
  tableData: DailySchoolAttendanceRecord[];
  filterOptions: { date: { month: number; year: number }; log?: string };
  isLoading:boolean
}
const headers = ["Date", "Subject"];

const SchoolDetailTable: FC<DetailTableProps> = ({ tableData,isLoading }) => {
  return (
    <div>
      <div className="rounded-xl border border-grey-200">
        {!tableData.length ? (
          <NoAttendanceTaken isLoading={isLoading} headers={headers} />
        ) :  <Table className="rounded-lg">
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
              <TableCell className="text-sm font-medium py-2 text-center ">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-[88px] rounded-[5px] ${item.status === "PRESENT" ? "text-success-green bg-[#E4F4E3]" : item.status === "ABSENT" ? "bg-[#FAE4E1] text-error-red" : "text-warning-yellow bg-[#FEF2DA]"}`}
                >
                  {item.status}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table> }

      </div>
    </div>
  );
};

export default SchoolDetailTable;
