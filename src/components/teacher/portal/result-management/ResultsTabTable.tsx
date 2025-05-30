import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import { resultsData } from "./data";
import { ClassLevelResult } from "@/hooks/graphql/queries/teacher/useTeacherGetClassLevelResult";
import { StaticImageData } from "next/image";
import jones from "../../../../../public/images/jacobJones.png";
import { capitalize } from "lodash";
import { capitalizeFirstLetter } from "@/lib/utils";


export interface ResultsTabStudent{
    id: number;
    image: string | StaticImageData ;
    name: string;
    subText: string; // admission number
    email: string;
    phone: string;
    subjectTaken: number;
    overallScore: string;
    grade: string;
    position: string;
    remarks: string;
    status: string;
}

export interface ResultsTabTableProp {
  data:ClassLevelResult[];
  isLoading?: boolean;
}

const headers = ["Student Name", "Subjects Taken", "Overall Score", "Grade", "Positions", "Remarks", "Status", ""];

const ResultsTabTable: FC<ResultsTabTableProp> = ({data,isLoading}) => {

  console.log(data)
  return (
    <Table className="rounded-lg">
      <TableHeader className="bg-grey-100">
        <TableRow>
          {headers.map((item, index) => (
            <TableHead
              key={index}
              className={`text-grey-500 font-medium text-sm leading-[18.9px] py-6  
          ${index === 1 ? "border-r border-r-grey-200" : ""} 
          ${index === 4 || index === 5 || index === 6 ? "border-r border-r-grey-200" : ""}
          `}
            >
              {index === 0 ? (
                <div className="flex items-center gap-2">
                  <input className="inline-block w-5 h-5 rounded-sm border border-gray-300" type="checkbox" />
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
        {data.map((student, index) => (
          <TableRow key={index} className="items-center border-b-grey-300">
            <TableCell className="flex items-center gap-2 py-4">
              <input type="checkbox" className="inline-block w-5 h-5 rounded-sm border border-gray-300" />
              <div className="flex items-center gap-3">
                <Image src={student?.student?.avatarUrl || jones} alt={"student name"} width={44} height={44} className="rounded-full" />
                <div className="flex flex-col gap-1">
                  <label  className="font-bold text-em-black text-sm">
                    {`${student?.student?.firstName || "Jacob"} ${student?.student?.lastName ||"Jones"}`}
                  </label>
                  <p className="text-xs font-medium text-em-black">{student?.student?.admissionNumber || ""}</p>
                </div>
              </div>
            </TableCell>
            <TableCell className="py-4 text-center">{student?.totalSubjectsTaken || 0}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student?.overallScore || 0}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student?.grade || ""}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student?.classPosition || 0}</TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">
              <Badge
                className={`${student?.resultSummary?.classVerdict === "PASS" ? "bg-[#4BB54333] hover:bg-[#4BB54333] text-[#4BB543]" : "bg-[#FF000033] hover:bg-[#FF000033] text-[#FF0000]"} py-1 px-3 rounded-[5px] font-medium text-xs tracking-[0%]`}
              >
                {capitalizeFirstLetter(student?.resultSummary?.classVerdict || "")}
              </Badge>
            </TableCell>
            <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">
              <Badge
                className={`${student?.status === "APPROVED" ? "bg-[#4BB54333] hover:bg-[#4BB54333] text-[#4BB543]" : ["AWAITING_FEEDBACK","PENDING"].includes(student?.status) ? "bg-[#FEEDCE] text-warning-yellow" : "bg-[#FF000033] hover:bg-[#FF000033] text-[#FF0000]"} py-1 px-3 rounded-[5px] font-medium text-xs tracking-[0%]`}
              >
                {capitalizeFirstLetter(student?.status)}
              </Badge>
            </TableCell>
            <TableCell className="text-[#094989] font-bold">
              <Link
                href={`/teacher/results-management/${student.student.id}`}
                className="ml-auto text-center flex items-center gap-1 text-xs font-bold text-primary-blue-300 py-[10px] px-4 rounded-[5px]"
              >
                <span>View result</span>
                <ArrowRight2 size={16} color="#094989" fontWeight={700} fontSize="500px" />
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ResultsTabTable;
