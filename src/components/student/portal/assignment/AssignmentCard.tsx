
import { ArrowRight2 } from "iconsax-react";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FC, useState } from "react";
import chalkBoard from "../../../../../public/images/Chalkboard.png";
import StraightToSolution from "./StraightToSolution";
import useStudentGetAssessmentSettings from "@/hooks/graphql/queries/student/assignment/useStudentGetAssessmentSettings";

interface AssignmentCardProp {
  title: string;
  questionsNumber: number;
  daysLeft: string;
  isCompleted?: boolean;
  subjectId: string;
  assessmentId: string;
  link: string;
}

const AssignmentCard: FC<AssignmentCardProp> = ({ title, daysLeft, isCompleted, questionsNumber, link, assessmentId }) => {
  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = (state: boolean) => {
    setOpenModal(state);
  };

  const { data } = useStudentGetAssessmentSettings({ assessmentId: assessmentId });

  const handleClick = () => {

    if (data?.showAnswersImmediatelyAfterGrading) {
      handleOpenModal(true);
    }
  };

  console.log(data)

  return (
    <>
      <div
        style={{ boxShadow: "0px 0px 8px 0px rgba(69, 69, 69, 0.12)" }}
        className="flex justify-between pt-4 pr-7 h-[127px] pl-2 rounded-[24px]"
      >
        <div className="flex item-center gap-[5px]">
          <Image src={chalkBoard} className="w-[52px] h-[52px]" alt="chalk board" />
          <div className="flex flex-col gap-[10px]">
            <p className="text-[#111A24] font-normal text-base">{title}</p>
            <span className="inline-block text-[#6B7280] text-xs">{questionsNumber} Questions</span>
            <span className="inline-block text-error-red font-bold">{daysLeft} days Left</span>
          </div>
        </div>
        { (data?.showAnswersImmediatelyAfterGrading && isCompleted )? <span onClick={handleClick} className="text-[#111A24] font-normal text-base inline-block cursor-pointer">Solution</span> : isCompleted ? (
          <CheckCircle  size={15} color="#00BF71" />
        ) : (
          <Link href={link}>
            <ArrowRight2 size={16} color="#094989" />
          </Link>
        )}
      </div>
      {openModal && (
        <div className="absolute backdrop-blur-lg sm:backdrop-blur-sm inset-0 flex flex-col items-center justify-start sm:rounded-[25px] w-full sm:min-w-[522px]">
          <div className="h-full max-h-[150vh] flex flex-col justify-center">
            <StraightToSolution handleOpenModal={handleOpenModal} assessmentId={assessmentId} link={`${link}/solution`} />
          </div>
        </div>
      )}
    </>
  );
};

export default AssignmentCard;
