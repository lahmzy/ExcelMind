import { Button } from "@/components/ui/button";
import useStudentGetAssessmentDetail from "@/hooks/graphql/queries/student/assignment/useStudentGetAssessmentDetail";
import { useQuizStore } from "@/store/quiz-store";
import useSubjectStore from "@/store/subject-store";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import book from "../../../../../public/images/book.png";
import bookQuestion from "../../../../../public/images/bookQustion.png";
import flame from "../../../../../public/images/flame.png";
import AssignmentCompletedProgress from "./AssignmentCompletedProgress";

interface SummaryCardProp {
  title: string;
  desc: string | number;
}

const SummaryCard: FC<SummaryCardProp> = ({ title, desc }) => {
  return (
    <div className="flex gap-2 px-4 py-4 rounded-[12px] shadow-[0px_0px_8px_0px_rgba(69,69,69,0.07)] w-[180px]">
      <Image className="w-[18px] h-[19.76px]" src={title === "Total Question" ? bookQuestion : flame} alt="icon" />
      <div className="flex flex-col gap-1">
        <p className="text-em-black text-xs font-normal">{title}</p>
        <span className="text-em-black font-bold text-sm">{title === "Assignment Score" ? `${desc}%` : desc}</span>
      </div>
    </div>
  );
};

interface StraightToSolutionProps {
  link: string;
  assessmentId: string;
  handleOpenModal:(value:boolean) => void
}

const StraightToSolution: FC<StraightToSolutionProps> = ({ link, assessmentId,handleOpenModal }) => {


  
  const { subject, setSubject } = useSubjectStore();
  const { clearAssignmentResult } = useQuizStore();
  const { data, loading } = useStudentGetAssessmentDetail({ assessmentId: assessmentId });

  const mixed = false;



  

  return loading ? (
    <p className="text-em-black font-medium min-h-[100px] flex justify-center items-center">Loading Assessment Result Detail</p>
  ) : (
    <div className="bg-[url('/images/assignmentCompletedBg.png')] sm:w-[522px] w-full object-cover bg-no-repeat bg-center flex flex-col items-center gap-2 sm:rounded-[25px] pt-[46px] pb-[20px]">
      <header className="flex flex-col items-center gap-[4px]">
        <Image src={book} alt="book" className="w-[100px] h-[100px]" />
        <p className="text-lg font-medium text-foreground">Assessment Completed</p>
      </header>
      <main className="flex flex-col items-center">
        <h1 className="font-bold text-2xl">{subject?.subjectName || data?.subjectName}</h1>
        <div className="flex flex-col gap-4 items-center">
          <p className={`text-[#6F66DA] font-bold text-base ${mixed ? "hidden" : "block"}`}>Overall Progress</p>
          <AssignmentCompletedProgress
            progress={data?.percentage || 0}
            correctAnswer={data?.score || 0}
            totalQuestion={data?.maxScore || 0}
          />{" "}

          <p className="text-center leading-6 text-[#3448A2] text-base font-bold max-w-[246px] mt-2">
            Your Teacher has review your work
          </p>
        </div>
        <section className={`flex flex-col items-center gap-2 `}>
          <h3 className="text-lg font-medium text-[#666666]"> {mixed ? "summary" : "Here is your result "} :</h3>
          <div className="flex gap-4 justify-center">
            <SummaryCard title="Total Question" desc={data?.totalQuestions || 0} />
            <SummaryCard title={mixed ? ("MIXED" === "MIXED" ? "MIXED" : "Essay") : "Assignment Score"} desc={data?.score || 0} />
          </div>
        </section>
      </main>
      <footer className="flex items-center gap-[15px] mt-[16px] w-full max-w-[465px]">
        {
          <Link className={`block`} href={link}>
            <Button className="flex border border-[#094989] items-center gap-2 rounded-[47px] w-[169.5px] h-[56px] hover:bg-transparent bg-background">
              <span className="text-base text-[#094989] font-bold inline-block">Solutions</span>
              <ArrowRight2 size={20} color="#094989" />
            </Button>
          </Link>
        }

        <Button onClick={()=> handleOpenModal(false)} className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] w-full rounded-[47px] px-[10px] h-[56px]">
          Cancel
        </Button>
      </footer>
    </div>
  );
};

export default StraightToSolution;
