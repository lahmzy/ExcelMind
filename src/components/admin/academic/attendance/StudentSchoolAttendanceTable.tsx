import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAdminGetStudentSchoolAttendance } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSchoolAttendance";
import { capitalizeFirstLetter, getInitials } from "@/lib/utils";
import { ArrowRight2, Calendar2 } from "iconsax-react";
import Image from "next/image";
import { FC } from "react";
import DetailSheet from "./SchoolAttendanceDetailSheet";

const headers = ["Student", "Log", "Days/Term"];

interface StudentsAttendanceTableProp {
  filterOptions: { date: string; classLevelId: string; log: string };
}

const StudentSchoolAttendanceTable: FC<StudentsAttendanceTableProp> = ({ filterOptions }) => {
  console.log(filterOptions);

  const { data: studentAttendance, loading: studentLoading } = useAdminGetStudentSchoolAttendance({
    attendanceDate: filterOptions?.date,
    ...(filterOptions?.classLevelId !== "all" ? { classLevelId: filterOptions.classLevelId } : {}),
    status:
      filterOptions?.log === "PRESENT"
        ? "PRESENT"
        : filterOptions?.log === "LATE"
          ? "LATE"
          : filterOptions?.log === "ABSENT"
            ? "ABSENT"
            : undefined,
  });

  return (
    <main className="max-w-[60%] mt-6 grow">
      {studentLoading ? (
        <p className="min-h-[200px] flex flex-col justify-center items-center">Loading... School Attendance</p>
      ) : (
        <div className="rounded-xl border border-gray-200">
          {/* Empty State */}
          {!studentAttendance?.length ? (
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
                    <TableHead
                      className="text-grey-500 font-medium text-sm leading-[18.9px] first:rounded-tl-xl py-6"
                      key={index}
                    >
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
                      {student.student.avatarUrl ? (
                        <Image
                          src={student.student.avatarUrl}
                          alt={student.student.fullName}
                          width={32}
                          height={32}
                          className="rounded-full"
                        />
                      ) : (
                        <div className=" w-8 h-8 rounded-full  bg-gray-200  flex items-center justify-center text-sm font-medium text-gray-600">
                          {getInitials(student.student.fullName)}
                        </div>
                      )}
                      <div className="flex flex-col gap-1">
                        <p className="font-bold text-em-black text-sm">{student.student.fullName}</p>
                        <p className="text-xs font-medium text-em-black">{`${student?.classLevel?.className || ""} ${student.classLevel.classArms?.[0].classArmName || ""}`}</p>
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
                        {capitalizeFirstLetter(student.status)}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm font-medium text-em-black py-4 ">
                      {/* {30}/<span className="text-sm font-medium text-grey-400">{30}</span> */}
                      {student.classesAttended}
                    </TableCell>
                    <TableCell className="text-primary-blue-200 font-bold">
                      <SheetModal
                        className="lg:min-w-[649px]"
                        side="right"
                        content={
                          <DetailSheet avatarUrl={student.student.avatarUrl || ""} fullName={student.student.fullName} studentId={student.student.id} attendee="Students" />
                        }
                      >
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
      )}
    </main>
  );
};

export default StudentSchoolAttendanceTable;
