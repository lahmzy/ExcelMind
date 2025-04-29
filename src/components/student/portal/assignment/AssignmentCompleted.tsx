import { Button } from "@/components/ui/button";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import { FC } from "react";
import book from "../../../../../public/images/book.png";
import bookQuestion from "../../../../../public/images/bookQustion.png";
import flame from "../../../../../public/images/flame.png";
import AssignmentCompletedProgress from "./AssignmentCompletedProgress";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface QuestionScoreProp {
  questionOrScore: "question" | "score";
  amount: number;
}

const QuestionAndScore: FC<QuestionScoreProp> = ({ questionOrScore, amount }) => {
  return (
    <div className="flex gap-2 px-4 py-4 rounded-[12px] shadow-[0px_0px_8px_0px_rgba(69,69,69,0.07)] w-[180px]">
      <Image className="w-[18px] h-[19.76px]" src={questionOrScore === "question" ? bookQuestion : flame} alt="icon" />
      <div className="flex flex-col gap-1">
        <p className="text-em-black text-xs font-normal">
          {questionOrScore === "question" ? "Total Question" : "AssigmentScore"}
        </p>
        <span className="text-em-black font-bold text-sm">{questionOrScore === "question" ? amount : `${amount}%`}</span>
      </div>
    </div>
  );
};

const AssignmentCompleted = () => {

  const pathname = usePathname()
  return (
    <div className="bg-[url('/images/assignmentCompletedBg.png')] sm:w-[522px] w-full object-cover bg-no-repeat bg-center flex flex-col items-center gap-4 sm:rounded-[25px] pt-[46px] pb-[20px]">
      <header className="flex flex-col items-center gap-[9px]">
        <Image src={book} alt="book" className="w-[150px] h-[150px]" />
        <p className="text-lg font-medium text-foreground">You have completed Assignment One</p>
      </header>
      <main className="flex flex-col items-center">
        <h1 className="font-bold text-2xl">Mathematics</h1>
        <div className="flex flex-col gap-4 items-center">
          <p className="text-[#6F66DA] font-bold text-base">Overall Progress</p>
          <AssignmentCompletedProgress correctAnswer={28} totalQuestion={36} />
        </div>
        <section className="flex flex-col items-center gap-2">
          <h3>Here is your result :</h3>
          <div className="flex gap-4 justify-center mt-2">
            <QuestionAndScore questionOrScore="question" amount={36} />
            <QuestionAndScore questionOrScore="score" amount={87} />
          </div>
        </section>
      </main>
      <footer className="flex items-center gap-[15px] mt-[26px] w-full max-w-[465px]">
          <Link className="block" href={`${pathname}/solution`}>
          <Button className="flex border border-[#094989] items-center gap-2 rounded-[47px] w-[169.5px] h-[56px] bg-background">
            <span className="text-base text-[#094989] font-bold inline-block">Solutions</span>
            <ArrowRight2 size={20} color="#094989" />
          </Button>
          </Link>
         <Link className="block grow" href="/student/assignment">
         <Button className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] w-full rounded-[47px] px-[10px] h-[56px]">
            Got to Homepage
          </Button>
         </Link>
        </footer>
    </div>
  );
};

export default AssignmentCompleted;
