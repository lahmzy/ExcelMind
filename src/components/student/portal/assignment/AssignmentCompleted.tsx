import { Button } from "@/components/ui/button";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import { FC } from "react";
import book from "../../../../../public/images/book.png";
import bookQuestion from "../../../../../public/images/bookQustion.png";
import flame from "../../../../../public/images/flame.png";
import AssignmentCompletedProgress from "./AssignmentCompletedProgress";
import Link from "next/link";
import { usePathname,useSearchParams } from "next/navigation";
import useSubjectStore from "@/store/subject-store";
import { assign } from "lodash";
import { useQuizStore } from "@/store/quiz-store";
import useStudentGetAssessmentDetail from "@/hooks/graphql/queries/student/assignment/useStudentGetAssessmentDetail";

interface SummaryCardProp {
  title: string;
  desc: string|number;
}

const SummaryCard: FC<SummaryCardProp> = ({ title, desc }) => {
  return (
    <div className="flex gap-2 px-4 py-4 rounded-[12px] shadow-[0px_0px_8px_0px_rgba(69,69,69,0.07)] w-[180px]">
      <Image className="w-[18px] h-[19.76px]" src={title === "Total Question" ? bookQuestion : flame} alt="icon" />
      <div className="flex flex-col gap-1">
        <p className="text-em-black text-xs font-normal">
          {title}
        </p>
        <span className="text-em-black font-bold text-sm">{title === "Assignment Score" ?`${desc}%` : desc}</span>
      </div>
    </div>
  );
};

interface AssignmentCompletedProp {
   questionType?:"MULTIPLE_CHOICE" | "SHORT_ANSWER" | "FILE_UPLOAD"
   showSolution?:boolean
  assignmentResult?: { score: number; totalQuestions: number; type: string,progress:number,maxScore:number } | null;
  solutionCompleted?:boolean
}

const AssignmentCompleted:FC<AssignmentCompletedProp> = ({questionType,showSolution,assignmentResult,solutionCompleted}) => {


  const pathname = usePathname()

  const essay = questionType === "FILE_UPLOAD" || questionType === "SHORT_ANSWER"

  const { subject, setSubject } = useSubjectStore();

  const {clearAssignmentResult} = useQuizStore()

  function getStudentRouteFromPath(pathname: string): string {
  if (pathname.includes("assignment")) return "/student/assignment";
  if (pathname.includes("ca")) return "/student/ca";
  if (pathname.includes("quiz")) return "/student/quiz";
  if (pathname.includes("exam")) return "/student/exam";
  if (pathname.includes("test")) return "/student/test";


  return "/student/assignment"; // fallback route
}

  const searchParams = useSearchParams()
  const assessmentId = searchParams.get("assessmentId") || ""

const { data, loading } = useStudentGetAssessmentDetail({ assessmentId: assessmentId });

  return (
    <div className="bg-[url('/images/assignmentCompletedBg.png')] sm:w-[522px] w-full object-cover bg-no-repeat bg-center flex flex-col items-center gap-4 sm:rounded-[25px] pt-[46px] pb-[20px]">
      <header className="flex flex-col items-center gap-[9px]">
        <Image src={book} alt="book" className="w-[150px] h-[150px]" />
        <p className="text-lg font-medium text-foreground">Assessment Completed</p>
      </header>
      <main className="flex flex-col items-center">
        <h1 className="font-bold text-2xl">{subject?.subjectName || "Chemistry"}</h1>
        <div className="flex flex-col gap-4 items-center">
          <p className={`text-[#6F66DA] font-bold text-base ${essay ? "hidden" : "block"}`}>Overall Progress</p>
          {!essay ? <AssignmentCompletedProgress progress={assignmentResult?.progress || data?.percentage||0} correctAnswer={assignmentResult?.score || data?.score||0} totalQuestion={assignmentResult?.maxScore || data?.maxScore ||0} /> :
           <p className="text-center leading-6 text-[#3448A2] text-base font-bold max-w-[246px] mt-6">
            Your Teacher would review your work and get mark to you
           </p>
          }
        </div>
        <section className={`flex flex-col items-center gap-2 ${essay ? "mt-[81.33px]" : "" }`}>
          <h3 className="text-lg font-medium text-[#666666]"> {essay? "summary" : "Here is your result "} :</h3>
          <div className="flex gap-4 justify-center mt-2">
            <SummaryCard title="Total Question" desc={(assignmentResult?.totalQuestions || data?.totalQuestions) ?? 0} />
            <SummaryCard title = {essay ? assignmentResult?.type === "MIXED" ? "MIXED" : "Essay" : "Assignment Score"} desc={(assignmentResult?.score || data?.score) ?? 0} />
          </div>
        </section>
      </main>
      <footer className="flex items-center gap-[15px] mt-[26px] w-full max-w-[465px]">  
         {!solutionCompleted &&  <Link className={`${!showSolution ? "hidden" : "block"}`} href={`${pathname}/solution`}>
          <Button className="flex border border-[#094989] items-center gap-2 rounded-[47px] w-[169.5px] h-[56px] hover:bg-transparent bg-background">
            <span className="text-base text-[#094989] font-bold inline-block">Solutions</span>
            <ArrowRight2 size={20} color="#094989" />
          </Button>
          </Link>}
         <Link onClick={clearAssignmentResult} className="block grow" href={getStudentRouteFromPath(pathname)}>
         <Button className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] w-full rounded-[47px] px-[10px] h-[56px]">
            Go to Homepage
          </Button>
         </Link>
      </footer>
    </div>
  );
};

export default AssignmentCompleted;
