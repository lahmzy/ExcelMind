import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import useAdminGetTeacherClassAttendanceSummary from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetTeacherClassAttendanceSummary";
import { ArrowRight2, Calendar2 } from "iconsax-react";
import Image from "next/image";
import { studentsAttendanceData } from "./attendanceData";
import TeacherDetailSheet from "./TeacherDetailSheet";
import { FC } from "react";
import ronald from "../../../../../public/images/ronald.png"

const headers = ["Teacher", "Class Info", "Classes to be Taught", "Attendance Info", "Classed Taught this term"];

interface TeacherAttendanceTableProps {
  filterOptions: {status:string,date:string}
}

const TeachersAttendanceTable:FC<TeacherAttendanceTableProps> = ({filterOptions}) => {
  const { data: teacherAttendanceData } = useAdminGetTeacherClassAttendanceSummary({ date: filterOptions?.date, status: filterOptions?.status === "MISSED" ? "MISSED" : filterOptions?.status === "LATE" ? "LATE" : filterOptions?.status === "TAUGHT" ? "TAUGHT" : undefined });

  console.log(teacherAttendanceData);
  const classesMissed = 0
  return (
    <main className="w-full mt-6 grow">
      <div className="rounded-xl border border-gray-200">
        {!teacherAttendanceData?.length ? (
          <div>
            <header className="flex items-center justify-around bg-grey-200 rounded-t-xl">
              {headers.map((item, index) => (
                <p className="text-grey-500 font-medium text-sm leading-[18.9px] rounded-t-xl px-4 py-4" key={index}>
                  {item}
                </p>
              ))}
            </header>
            <main className="flex flex-col items-center justify-center min-h-[102px]">
              <div className="flex flex-col gap-2 items-center">
                <Calendar2 size={24} color="#8999A9" />
                <span className="text-base font-normal text-grey-400">No attendance Taken</span>
              </div>
            </main>
          </div>
        ) : (
          <Table className="rounded-lg">
            <TableHeader className="bg-grey-200">
              <TableRow>
                {headers.map((item, index) => (
                  <TableHead className="text-grey-500 font-medium text-sm leading-[18.9px] first:rounded-tl-xl py-6" key={index}>
                    {item}
                  </TableHead>
                ))}
                <TableHead></TableHead>
                <TableHead className="rounded-tr-xl"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teacherAttendanceData.map((teacher, index) => (
                <TableRow key={index} className="items-center">
                  <TableCell className="flex items-center gap-3 py-4">
                    <Image src={teacher?.avatarUrl || ronald} alt="teacher image" width={32} height={32} className="rounded-full" />
                    <div className="flex flex-col gap-1">
                      <p className="font-bold text-em-black text-sm">{teacher.fullName || ""}</p>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div>
                      <p className="flex items-center gap-1">
                        {teacher?.subjects?.map((title, index) => (
                          <span key={index} className="font-bold inline-block text-sm text-em-black whitespace-nowrap">
                            {title || ""}
                          </span>
                        ))}
                      </p>
                      <p className="flex items-center gap-1">
                        {teacher?.assignedClasses?.map((arms, index) => (
                          <span key={index} className="font-medium inline-block text-xs text-grey-500">
                            {arms?.displayName || ""}
                          </span>
                        ))}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-medium text-grey-500 py-4">{teacher?.classesToBeTaught || ""} Classes</TableCell>
                  <TableCell className="text-sm font-medium text-grey-500 py-4 items-center ">
                    <div className="flex items-center gap-1">
                      <span
                        className={`h-[10px] w-[10px] rounded-full ${classesMissed ? "bg-warning-yellow" : "bg-success-green"}`}
                      ></span>
                      <div className="flex flex-col">
                        <p className="text-grey-400 font-medium text-sm">
                          <span className="text-em-black font-semibold">{teacher?.attendanceInfo || ""}</span>{" "}
                          Classes Attended
                        </p>
                        <span className={`${classesMissed > 0 ? "inline-block" : "hidden"} `}>
                          {classesMissed} Missed
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{teacher?.classProgress}</TableCell>
                  <TableCell className="text-primary-blue-200 font-bold">
                    <SheetModal side="right" content={<TeacherDetailSheet teacherId={teacher?.teacherId} />}>
                      <Button className="font-bold" variant="ghost">
                        <span>Detail</span> <ArrowRight2 size={16} fontWeight="700" fontSize={16} color="#107FEF" />
                      </Button>
                    </SheetModal>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </main>
  );
};

export default TeachersAttendanceTable;
