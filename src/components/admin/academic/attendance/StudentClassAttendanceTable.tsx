import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAdminGetStudentsSubjectClassAttendanceSummary } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSubjectClassAttendanceSummary";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import useTermSession from "@/store/attendance-store";
import { ArrowRight2, Calendar2 } from "iconsax-react";
import Image from "next/image";
import { FC } from "react";
import adamson from "../../../../../public/images/johson.png";
import ClassAttendanceDetailSheet from "./ClassAttendanceDetailSheet";
const headers = ["Student", "Class to be taken", "Attendance Info", "Classed Taken this term"];

interface StudentsClassAttendanceTableProp {
  filterOptions: { date: string; classLevelId: string; log: string };
}

const StudentClassAttendanceTable: FC<StudentsClassAttendanceTableProp> = ({ filterOptions}) => {
  const { academicYear } = useCurrentAcademicSession();
  const { terms } = useTerms(); // from backend
  const { term: schoolTerm } = useTermSession(); //local zustaand
  const currentSchoolTerm = terms.find((item) => item.id === schoolTerm.termId);

  const { data: adminClassSubjectdata, loading } = useAdminGetStudentsSubjectClassAttendanceSummary({
    date: filterOptions?.date,
    classLevelId: filterOptions?.classLevelId,
    academicSessionId: academicYear?.id,
    termId: currentSchoolTerm?.id,
    log:  filterOptions?.log === "PRESENT" ? "PRESENT" : filterOptions?.log === "LATE" ? "LATE" : filterOptions?.log === "ABSENT" ? "ABSENT" : undefined
  });

  console.log(adminClassSubjectdata);

  return (
    <main className="w-full mt-6 grow">
      <div className="rounded-xl border border-gray-200">
        {!adminClassSubjectdata?.length ? (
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
              {adminClassSubjectdata.map((student, index) => (
                <TableRow key={index} className="items-center">
                  <TableCell className="flex items-center gap-3 py-4">
                    <Image
                      src={student?.avatarUrl || adamson}
                      alt={student?.fullName || ""}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <div className="flex flex-col gap-1">
                      <p className="font-bold text-em-black text-sm">{student?.fullName || ""}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-medium text-grey-500 py-4">
                    {student?.totalClassesToday || 0} Classes
                  </TableCell>
                  <TableCell className="text-sm font-medium text-grey-500 py-4 items-center ">
                    <div className="flex items-center gap-1">
                      <span
                        className={`h-[10px] w-[10px] rounded-full ${student.missedClassesToday ? "bg-warning-yellow" : "bg-success-green"}`}
                      ></span>
                      <div className="flex flex-col">
                        <p className="text-grey-400 font-medium text-sm">
                          <span className="text-em-black font-semibold">{`${student?.attendedClassesToday || 0} / ${student?.totalClassesToday || 0}`}</span>{" "}
                          Classes Attended
                        </p>
                        <span className={`${student?.missedClassesToday > 0 ? "inline-block" : "hidden"} `}>
                          {student?.missedClassesToday || 0} Missed
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">
                    {student?.classProgress || ""}
                  </TableCell>
                  <TableCell className="text-primary-blue-200 font-bold">
                    <SheetModal side="right" content={<ClassAttendanceDetailSheet studentId={student?.studentId || ""} fullName={student?.fullName || ""} />}>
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

export default StudentClassAttendanceTable;
