import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight2, ExportSquare, Trash } from "iconsax-react";
import { studentsInfo } from "./MyClassAssignmentAllSubject";

const MyClassTestAllSubject = () => {
  return (
    <div className="w-full">
      {/* Table Actions & Title */}
      <div className="flex justify-between items-center px-4 py-4">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-bold text-em-black">All Subject</h2>
          <div className="flex items-center gap-2">
            <span className="text-xs text-em-black font-medium">Sort by :</span>
            <Select defaultValue="Remark">
              <SelectTrigger className="w-[180px] px-3 py-6 background min-h-10 text-em-black font-medium text-xs">
                <SelectValue className="text-em-black font-medium text-xs h" placeholder="sort By:" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Remark">Remark</SelectItem>
                <SelectItem value="OverallScore">Overall Score</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button className="h-[39px] inline-flex gap-2 rounded-sm px-2 border border-grey-300 bg-background text-xs text-em-black font-medium">
            <Trash size={16} color="#8999A9" />
            <span>Remove</span>
          </Button>
          <Button className="h-[39px] inline-flex gap-2 rounded-sm px-2 border border-grey-300 bg-background text-xs text-em-black font-medium">
            <ExportSquare size={16} color="#8999A9" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      {/* Table */}
      <Table>
        <TableHeader className="bg-grey-100">
          <TableRow>
            <TableHead className="text-grey-500 font-medium text-sm leading-[18.9px] py-6  ">
              {/* <p className="flex items-center gap-2"> */}
                {/* <input type="checkbox" className="mr-2 size-5 rounded-[4px]" /> */}
                <span>Student Name</span>
              {/* </p> */}
            </TableHead>
            <TableHead>Test Given</TableHead>
            <TableHead>Completed Tests</TableHead>
            <TableHead>Overall Score (Average)</TableHead>
            <TableHead>Remark</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {studentsInfo.map((student) => (
            <TableRow className="border-b border-b-grey-200" key={student.name}>
              <TableCell className="flex items-center gap-2">
                <input type="checkbox" className="mr-2 size-5 rounded-[4px]" />
                <div className="w-11 h-11 rounded-full bg-gray-200" />
                <div className="flex flex-col gap-1">
                  <label htmlFor={student.name} className="font-bold text-em-black text-sm">
                    {student.name}
                  </label>
                  <p className="text-xs font-medium text-em-black">{student.reg}</p>
                </div>
              </TableCell>
              <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.assignments}</TableCell>
              <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.completed}</TableCell>
              <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.score}</TableCell>
              <TableCell>
                <button className={`px-3 py-1 rounded min-w-[156px] ${student.remark.color} text-xs font-medium`}>
                  {student.remark.label}
                </button>
              </TableCell>
              <TableCell>
                <button>
                  <ArrowRight2 size={20} className="text-[#094989]" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default MyClassTestAllSubject;
