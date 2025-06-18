import { Button } from "@/components/ui/button";
import { Note, People } from "iconsax-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FC } from "react";

export interface AssessmentType {
  type: string;
  count: string;
}

export interface TeachingSubjectCardProps {
  subjectName: string;
  studentEnrolled: string;
  assessments: AssessmentType[];
  index: number;
  subjectId: string;
}

const TeachingSubjectCard: FC<TeachingSubjectCardProps> = ({
  index,
  subjectName,
  studentEnrolled,
  assessments,
  subjectId,
}) => {
  const params = useParams<{ classId: string }>();
  
  // Format assessment type for display (e.g., "ASSIGNMENT" -> "Assignment")
  const formatAssessmentType = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
  };

  return (
    <div className="px-3 py-4 bg-background rounded-[10px]">
      <header className="flex gap-[15.68px] items-center border-b border-b-grey-[#CDDBEA] pb-2">
        <div
          className={`flex items-center size-[39.21px] justify-center ${index % 2 === 0 ? "bg-warning-yellow" : "bg-success-green"}  rounded-full`}
        >
          <Note size={19.6} color="#FFFFFF" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-[17.64px] font-medium text-em-black">{subjectName}</h1>
          <p className="flex gap-[7.84px] items-center">
            <People size={15.68} color="#566676" />
            <span className="text-[#566676] text-[13.72px] font-normal">{studentEnrolled} students enrolled</span>
          </p>
        </div>
      </header>
      <main className="grid grid-cols-4 pt-4">
        {assessments.slice(0, 3).map((assessment, idx) => (
          <div key={idx} className="flex flex-col items-center gap- border-r border-r-grey-[#CDDBEA] last:border-none">
            <h1 className="text-[13.72px] font-normal text-grey-500">
              {assessment.count}
            </h1>
            <span className="text-[15.68px] font-medium text-em-black">{formatAssessmentType(assessment.type)}</span>
          </div>
        ))}
        <Link className="block justify-self-center self-center" href={`/teacher/teachings/${params?.classId}/${subjectId}`}>
          <Button className="px-4 h-[39px] max-w-[136px]  rounded-[5px] text-primary-blue-300 bg-background border border-primary-blue-300">
            View Curriculum
          </Button>
        </Link>
      </main>
    </div>
  );
};

export default TeachingSubjectCard;
