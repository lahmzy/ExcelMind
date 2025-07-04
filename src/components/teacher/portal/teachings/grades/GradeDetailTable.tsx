import Table from "@/components/datatable/Table";
import ControlledModal from "@/components/modal/ControlledModal";
import SheetModal from "@/components/modal/SheetModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import useDocumentDownload from "@/hooks/useDocumentDownload";
import { ArrowRight2, ExportSquare } from "iconsax-react";
import { Search } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import { useState } from "react";
import { TableColumn } from "react-data-table-component";
import jacobJones from "../../../../../../public/images/jacobJones.png";
import { sortBy } from "../../class/classData";
import AddAssessmentScoreForm from "./AddAssessentScoreForm";
import { studentGradeData } from "./gradesData";
import ProfileAssessment from "./ProfileAssessment";

type TableContent = {
  id: string;
  studentName: string;
  assignmentAverage: number;
  testAverage: number;
  quizAverage: number;
  examScores: number;
  avatarUrl: string | StaticImageData;
  admissionNumber: string;
  overallScore: number;
  overallGrade: string;
  remark: string;
  status: string;
};

const GradeDetailTable = () => {
  const { downloadAsCSV } = useDocumentDownload();

  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = (state: boolean) => {
    setOpenModal(state);
  };

  const columns: TableColumn<TableContent>[] = [
    {
      name: "Student Name",
      selector: (row) => row.studentName,
      cell: (row: TableContent) => (
        <div className="flex items-center gap-2 min-w-[170px]">
          <Image
            src={row.avatarUrl || jacobJones}
            alt="profile"
            width={44}
            height={44}
            className="size-6 w-11 h-11 rounded-full"
          />
          <div>
            <p className="font-bold text-sm text-black leading-[18.9px] whitespace-nowrap">{row.studentName}</p>
            <span className="inline-block text-em-black font-medium text-xs">{row.admissionNumber}</span>
          </div>
        </div>
      ),
      sortable: true,
    },
    {
      name: "Assignment Ave",
      selector: (row) => row.assignmentAverage,
      cell: (row: TableContent) => <p className="text-sm font-medium text-grey-500">{row.assignmentAverage}%</p>,
      center: true,
    },
    {
      name: "Test Avg",
      selector: (row) => row.testAverage,
      cell: (row: TableContent) => <p className="text-sm font-medium text-grey-500">{row.testAverage}%</p>,
      center: true,
    },
    {
      name: "Quizes Avg",
      selector: (row) => row.quizAverage,
      cell: (row: TableContent) => <p className="text-sm font-medium text-grey-500">{row.quizAverage}%</p>,
      center: true,
    },
    {
      name: "Overall Score",
      selector: (row) => row.overallScore,
      cell: (row: TableContent) => <p className="text-sm font-medium text-grey-500">{row.testAverage}%</p>,
      center: true,
    },
    {
      name: "Overall Grade",
      selector: (row) => row.overallScore,
      cell: (row: TableContent) => <p className="text-sm font-medium text-grey-500">{row.overallGrade}</p>,
      center: true,
    },
    {
      name: "Remarks",
      selector: (row) => row.remark,
      cell: (row: TableContent) => <p className="text-sm font-medium text-grey-500 text-center">{row.remark}</p>,
      center: true,
    },
    {
      name: "Status",
      selector: (row) => row.status,
      cell: (row: TableContent) => (
        <Badge
          className={`text-xs font-medium px-3 py-2 rounded-[5px] min-w-[70px] flex justify-center ${row.status === "Excellent" ? "text-success-green bg-[#DBF0D9]" : row.status === "Average" ? "text-warning-yellow bg-[#FEEDCE]" : "text-error-red bg-[#FCE8E3]"}`}
        >
          {row.status}
        </Badge>
      ),
      center: true,
    },
    {
      name: "",
      selector: (row) => "",
      omit: true,
      cell: (row: TableContent) => (
        <SheetModal className="lg:min-w-[646px]" side="right" content={<ProfileAssessment handleOpenModal={handleOpenModal} />}>
          <ArrowRight2 size={24} fontWeight="700" fontSize={16} color="#094989" />
        </SheetModal>
      ),
    },
  ];

  return (
    <div className="bg-background px-2 py-3 rounded-[5px]">
      <header className="flex flex-col gap-4">
        <h1 className="text-base font-bold text-em-black border-b border-b-grey-200 pb-3">Students Performance Summary</h1>
        <div className="flex justify-between gap-4 items-center my-4">
          <div className="flex gap-4 items-center w-full">
            <div className="flex items-center w-full border border-gray-200 rounded-sm px-4 py-3">
              <Search size={20} className="text-gray-400 " />
              <input
                type="text"
                placeholder="oluwole adewale"
                className="ml-2 w-full inline-block bg-transparent text-gray-600 placeholder:text-lg placeholder-gray-400 focus:outline-none"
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
            <Button
              onClick={() => downloadAsCSV(studentGradeData, columns, "Grade Results")}
              className="h-[39px] inline-flex gap-2 rounded-sm px-2 border border-grey-300 bg-background text-xs text-em-black font-medium"
            >
              <ExportSquare size={16} color="#8999A9" />
              <span>Export</span>
            </Button>
          </div>
        </div>
      </header>
      <main>
        <Table columns={columns} data={studentGradeData} customStyles={customStyles} />
      </main>
      <ControlledModal
        className="max-h-[90vh] sm:max-w-[820px] overflow-y-scroll default-scroll"
        hideCancel
        open={openModal}
        handleOpen={(state) => handleOpenModal(state)}
        content={<AddAssessmentScoreForm handleOpenModal={handleOpenModal} />}
      />
    </div>
  );
};

const customStyles = {
  table: {
    style: {
      // border: "1px solid #DBE5F0",
      borderTop: 0,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },
  },
  headRow: {
    style: {
      background: "#F2F5F8",
      paddingTop: 12,
      paddingBottom: 12,
    },
  },
  headCells: {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "#566676",
      paddingTop: 16, // Padding for the header cells
      paddingBottom: 16,
    },
  },
  head: {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "#566676",
    },
  },
  cells: {
    style: {
      paddingBlock: 16,
    },
  },
};

export default GradeDetailTable;
