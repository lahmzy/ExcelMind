import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExportSquare, Trash } from "iconsax-react";
import { Search } from "lucide-react";
import React, { FC } from "react";
import { sortBy } from "../class/classData";
import { ResultsTabStudent } from "./ResultsTabTable";
import useDocumentDownload from "@/hooks/useDocumentDownload";


interface ResultsTabTopProp {
  data:ResultsTabStudent[];
}

const ResultsTabTop:FC<ResultsTabTopProp> = ({data}) => {

  const columns:{
    name: string
    selector: (row: ResultsTabStudent) => string | number
  }[] = [
    {
      name: 'Student Name',
      selector: row => row.name,           // only pick the name
    },
    {
      name: 'Subjects Taken',
      selector: row => row.subjectTaken,
    },
    {
      name: 'Overall Score',
      selector: row => row.overallScore,
    },
    {
      name: 'Grade',
      selector: row => row.grade,
    },
    {
      name: 'Position',
      selector: row => row.position,
    },
    {
      name: 'Remarks',
      selector: row => row.remarks,
    },
    {
      name: 'Status',
      selector: row => row.status,
    },
   
  ]

  const {downloadAsCSV} = useDocumentDownload()

  return (
    <div className="flex justify-between items-center my-4">
      <div className="flex gap-4 items-center">
        <div className="flex items-center w-full max-w-sm border border-gray-200 rounded-sm px-4 py-3">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            placeholder="oluwole adewale"
            className="ml-2 w-full bg-transparent text-gray-600 placeholder:text-lg placeholder-gray-400 focus:outline-none"
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Select>
          <SelectTrigger className="w-[180px] px-3 py-6 background min-h-10 text-em-black font-medium text-xs">
            <SelectValue className="text-em-black font-medium text-xs h" placeholder="sort By:" />
          </SelectTrigger>
          <SelectContent className=" ">
            {sortBy.map((item, index) => (
              <SelectItem className="text-em-black font-medium text-xs" key={index} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={() => downloadAsCSV(data, columns, 'Teacher-Class-Results') } className="h-[39px] inline-flex gap-2 rounded-sm px-2 border border-grey-300 bg-background text-xs text-em-black font-medium">
          <ExportSquare size={16} color="#8999A9" />
          <span>Export</span>
        </Button>
      </div>
    </div>
  );
};

export default ResultsTabTop;
