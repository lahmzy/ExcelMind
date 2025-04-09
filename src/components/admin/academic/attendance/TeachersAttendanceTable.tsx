import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import { studentsAttendanceData } from "./attendanceData";
import TeacherDetailSheet from "./TeacherDetailSheet";

const headers = ["Teacher", "Class Info", "Classes to be Taught", "Attendance Info", "Classed Taught this term"];

const TeachersAttendanceTable = () => {
  return (
    <main className="w-full mt-6 grow">
      <div className="rounded-xl border border-gray-200">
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
            {studentsAttendanceData.map((student, index) => (
              <TableRow key={index} className="items-center">
                <TableCell className="flex items-center gap-3 py-4">
                  <Image src={student.avatar} alt={student.name} width={32} height={32} className="rounded-full" />
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-em-black text-sm">{student.name}</p>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div>
                    <p className="flex items-center gap-1">
                      {student?.classInfo?.subjectTitle?.map((title, index) => (
                        <span key={index} className="font-bold inline-block text-sm text-em-black whitespace-nowrap">
                          {title}
                        </span>
                      ))}
                    </p>
                    <p className="flex items-center gap-1">
                      {student?.classInfo?.classArms?.map((arms, index) => (
                        <span key={index} className="font-medium inline-block text-xs text-grey-500">
                          {arms}
                        </span>
                      ))}
                    </p>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4">{student.classesToBeTaken} Classes</TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4 items-center ">
                  <div className="flex items-center gap-1">
                    <span
                      className={`h-[10px] w-[10px] rounded-full ${student.classesMissed ? "bg-warning-yellow" : "bg-success-green"}`}
                    ></span>
                    <div className="flex flex-col">
                      <p className="text-grey-400 font-medium text-sm">
                        <span className="text-em-black font-semibold">{`${student?.classesAttened} / ${student?.classesToBeTaken}`}</span>{" "}
                        Classes Attended
                      </p>
                      <span className={`${student.classesMissed > 0 ? "inline-block" : "hidden"} `}>
                        {student.classesMissed} Missed
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.classesTuaght}</TableCell>
                <TableCell className="text-primary-blue-200 font-bold">
                  <SheetModal side="right" content={<TeacherDetailSheet />}>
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

export default TeachersAttendanceTable;
