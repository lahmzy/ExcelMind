import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import React,{FC} from "react";
import { studentsAttendanceData } from "./attendanceData";
import DetailSheet from "./DetailSheet";
import { useAdminGetStudentsAttendance } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentsAttendance";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import useTermSession from "@/store/attendance-store";

const headers = ["Student Class", "Log", "Classes Attended"];

interface StudentsAttendanceTableProp {
  filterOptions: {date:string,classLevelId:string,log:string}
}

const StudentsAttendanceTable:FC<StudentsAttendanceTableProp> = ({filterOptions}) => {

  const {term:termId,setTerm} = useTermSession()
  const {academicYear} = useCurrentAcademicSession()

  const {data:studentAttendance, loading:studentLoading} = useAdminGetStudentsAttendance()

   console.log(termId.termId, academicYear?.id);

  return (
    <main className="max-w-[60%] mt-6 grow">
      <div className="rounded-xl border border-gray-200">
        <Table className="rounded-lg">
          <TableHeader className="bg-grey-200">
            <TableRow>
              {headers.map((item, index) => (
                <TableHead className="text-grey-500 font-medium text-sm leading-[18.9px] first:rounded-tl-xl py-6" key={index}>
                  {item}
                </TableHead>
              ))}
              <TableHead className="rounded-tr-xl"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {studentAttendance.map((student, index) => (
              <TableRow key={index} className="items-center">
                <TableCell className="flex items-center gap-3 py-4">
                  <Image src={""} alt={"student name"} width={32} height={32} className="rounded-full" />
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-em-black text-sm">{student.student.fullName}</p>
                    <p className="text-xs font-medium text-em-black">{`${student.classLevel.className} ${student.classLevel.classArms?.[0].classArmName}`}</p>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <span
                    className={`min-h-[27px] text-center w-[72px] py-1 rounded-md inline-block capitalize font-medium text-sm ${
                      student.status === "PRESENT"
                        ? "bg-[#4BB54326] text-success-green px-2"
                        : student.status === "LATE"
                          ? "bg-[#F8A60A26] text-warning-yellow"
                          : "bg-[#DB4A3526] text-error-red px-2"
                    }`}
                  >
                    {student.status}
                  </span>
                </TableCell>
                <TableCell className="text-sm font-medium text-em-black py-4 text-center ">
                  {30}/<span className="text-sm font-medium text-grey-400">{30}</span>
                </TableCell>
                <TableCell className="text-primary-blue-200 font-bold">
                  <SheetModal className="lg:min-w-[649px]" side="right" content={<DetailSheet />}>
                    <Button className="font-bold" variant="ghost">
                      <span>Detail</span> <ArrowRight2 size={16} fontWeight="700" fontSize={16} color="#107FEF" />
                    </Button>
                  </SheetModal>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </main>
  );
};

export default StudentsAttendanceTable;
