import { Avatar } from "@/components/global/Avatar";
import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MyClassStudent } from "@/hooks/graphql/queries/teacher/useTeacherGetMyClassStudents";
import { ArrowRight2 } from "iconsax-react";
import { FC, useRef } from "react";
import NoMyClassData from "../NoMyClassData";
import StudentProfileDetail from "./StudentProfileDetail";

const headers = ["Student Name", "Email", "Phone Number", "Avg Attendance", "Positions", ""];

interface StudentsTabTableProps {
  myClassStudents: MyClassStudent[];
  isLoading: boolean;
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
}

const StudentsTabTable: FC<StudentsTabTableProps> = ({ myClassStudents, isLoading, selected, setSelected }) => {
  const selectAllRef = useRef<HTMLInputElement>(null);

  // Handle select all
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelected(myClassStudents.map((s) => s.id));
    } else {
      setSelected([]);
    }
  };

  // Handle select one
  const handleSelectOne = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]));
  };

  return !myClassStudents?.length ? (
    <NoMyClassData headers={headers} isLoading={isLoading} />
  ) : (
    <Table className="rounded-lg">
      <TableHeader className="bg-grey-100">
        <TableRow>
          {headers.map((item, index) => (
            <TableHead
              key={index}
              className={`text-grey-500 font-medium text-sm leading-[18.9px] py-6  
          ${index === 2 ? "border-r border-r-grey-200" : ""} 
          ${index === 3 || index === 5 ? "border-r border-r-grey-200" : ""}
          `}
            >
              {index === 0 ? (
                <div className="flex items-center gap-2">
                  <input
                    className="inline-block w-5 h-5 rounded-sm border border-gray-300"
                    type="checkbox"
                    ref={selectAllRef}
                    checked={selected.length === myClassStudents.length && myClassStudents.length > 0}
                    onChange={handleSelectAll}
                  />
                  <span>{item}</span>
                </div>
              ) : (
                item
              )}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {myClassStudents.map((student, index) => (
          <TableRow key={index} className="items-center border-b-grey-300">
            <TableCell className="flex items-center gap-2 py-4">
              <input
                type="checkbox"
                id={student?.id}
                className="inline-block w-5 h-5 rounded-sm border border-gray-300"
                checked={selected.includes(student.id)}
                onChange={() => handleSelectOne(student.id)}
              />
              <div className="flex items-center gap-3">
                <Avatar width={44} height={44} alt={student?.fullName} src={student?.avatarUrl} />
                <div className="flex flex-col gap-1">
                  <label className="font-bold text-em-black text-sm">{student.fullName || ""}</label>
                  <p className="text-xs font-medium text-em-black">{student.admissionNumber || ""}</p>
                </div>
              </div>
            </TableCell>
            <TableCell className="py-4">{student.email || ""}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student?.phoneNumber || ""}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">
              {student?.avgAttendancePercentage || ""}
            </TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">
              {student?.lastResultPosition || ""}
            </TableCell>
            <TableCell className="text-primary-blue-200 font-bold">
              <SheetModal className="lg:min-w-[658px]" side="right" content={<StudentProfileDetail admissionNumber={student?.admissionNumber || ""} avatarUrl={student?.avatarUrl || ""} fullName={student?.fullName || ""} id={student?.id || ""} />}>
                <Button className="font-bold" variant="ghost">
                  <ArrowRight2 size={16} fontWeight="700" fontSize={16} color="#566676" />
                </Button>
              </SheetModal>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default StudentsTabTable;
