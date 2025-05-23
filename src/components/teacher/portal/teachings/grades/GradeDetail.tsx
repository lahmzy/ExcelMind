import { FC } from "react";
import GradeDetailAverageScore from "./GradeDetailAverageScore";
import GradeDetailInfo from "./GradeDetailInfo";
import GradeDetailTable from "./GradeDetailTable";

interface GradeDetailProps {
  gradeId: string;
}

const GradeDetail: FC<GradeDetailProps> = ({ gradeId }) => {
  return (
    <div className="b">
      <header className="flex gap-4 items-center">
        <GradeDetailAverageScore classScore={6} totalScore={10} index={0} />
        <div className="bg-background flex w-full justify-around items-center px-3 py-4 border border-[#F2F5F8] rounded-[10px]">
          <GradeDetailInfo status="Total Assignments" amount={16} bgColor="blue" />
          <GradeDetailInfo status="Total Quiz" amount={10} bgColor="green" />
          <GradeDetailInfo status="Total Tests" amount={0} bgColor="yellow" />
          <GradeDetailInfo status="Exam" amount={0} bgColor="yellow" />
          <GradeDetailInfo status="Pending Task" amount={6} bgColor="red" />
        </div>
      </header>
      <main>
        <GradeDetailTable />
      </main>
    </div>
  );
};

export default GradeDetail;
