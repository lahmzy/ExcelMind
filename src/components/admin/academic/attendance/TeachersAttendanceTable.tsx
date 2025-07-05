import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import useAdminGetTeacherClassAttendanceSummary from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetTeacherClassAttendanceSummary";
import { getInitials } from "@/lib/utils";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import { FC } from "react";
import NoAttendanceTaken from "./NoAttendanceTaken";
import TeacherDetailSheet from "./TeacherDetailSheet";

const headers = ["Teacher", "Class Info", "Classes to be Taught", "Attendance Info", "Classed Taught this term"];

interface TeacherAttendanceTableProps {
  filterOptions: { status: string; date: string };
}

const TeachersAttendanceTable: FC<TeacherAttendanceTableProps> = ({ filterOptions }) => {
  const { data: teacherAttendanceData, loading } = useAdminGetTeacherClassAttendanceSummary({
    date: filterOptions?.date,
    status:
      filterOptions?.status === "MISSED"
        ? "MISSED"
        : filterOptions?.status === "LATE"
          ? "LATE"
          : filterOptions?.status === "TAUGHT"
            ? "TAUGHT"
            : undefined,
  });

  return (
    <main className="w-full mt-6 grow">
      <div className="rounded-xl border border-gray-200">
        {!teacherAttendanceData?.length ? (
          <NoAttendanceTaken headers={headers} isLoading={loading} />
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
                    {teacher.avatarUrl ? (
                      <Image src={teacher.avatarUrl} alt={teacher.fullName} width={32} height={32} className="rounded-full" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
                        {getInitials(teacher.fullName || "")}
                      </div>
                    )}
                    <div className="flex flex-col gap-1">
                      <p className="font-bold text-em-black text-sm">{teacher.fullName || ""}</p>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="space-y-1 max-w-[300px]">
                      {/* Subjects: show up to 3, then +N */}
                      <p className="flex flex-wrap gap-2">
                        {teacher.subjects?.slice(0, 3).map((title, i) => (
                          <span key={i} className="font-bold text-sm text-em-black whitespace-nowrap">
                            {title}
                          </span>
                        ))}
                        {teacher.subjects && teacher.subjects.length > 3 && (
                          <span className="font-bold text-sm text-grey-500">+{teacher.subjects.length - 3} more</span>
                        )}
                      </p>

                      {/* Assigned classes: similar approach if you like */}
                      <p className="flex flex-wrap gap-2">
                        {teacher.assignedClasses?.slice(0, 3).map((arm, i) => (
                          <span key={i} className="font-medium text-xs text-grey-500 whitespace-nowrap">
                            {arm.displayName}
                          </span>
                        ))}
                        {teacher.assignedClasses && teacher.assignedClasses.length > 3 && (
                          <span className="font-medium text-xs text-grey-400">+{teacher.assignedClasses.length - 3} more</span>
                        )}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm font-medium text-grey-500 py-4">{teacher?.classesToBeTaught || ""}</TableCell>
                  <TableCell className="text-sm font-medium text-grey-500 py-4 items-center ">
                    <div className="flex items-center gap-1">
                      <span
                        className={`h-[10px] w-[10px] rounded-full ${teacher?.attendanceRemark !== "✔ All attended" ? "bg-warning-yellow" : "bg-success-green"}`}
                      ></span>
                      <div className="flex flex-col">
                        <p className="text-grey-400 font-medium text-sm">
                          <span className="text-em-black font-semibold">{teacher?.attendanceInfo || ""}</span>{" "}
                        </p>
                        <span className={`${teacher?.attendanceRemark !== "✔ All attended" ? "inline-block" : "hidden"} `}>
                          {teacher?.attendanceRemark}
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
