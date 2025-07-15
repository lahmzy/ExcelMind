import { Button } from "@/components/ui/button";
import useStudentGetAssessmentSettings from "@/hooks/graphql/queries/student/assignment/useStudentGetAssessmentSettings";
import { QuizSubmissionEntry, useQuizStore } from "@/store/quiz-store";
import { ArrowLeft2, CloseCircle, Record, RecordCircle } from "iconsax-react";
import { Loader } from "lucide-react";
import { usePathname, useSearchParams } from "next/navigation";
import { FC } from "react";
import AssignmentCompleted from "./AssignmentCompleted";

interface QuestionCardProp {
  id: string;
  questionTitle: string;
  options: { text: string; id: string }[];
  questionType: "MULTIPLE_CHOICE" | "SHORT_ANSWER" | "FILE_UPLOAD";
  solution?: boolean;
  currentIndex: number;
  totalQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  completed: boolean;
  assignmentResult?: { score: number; totalQuestions: number; type: string; progress: number; answeredQuestions: number;maxScore:number } | null;
  submitLoading?: boolean;
  solutionCompleted?: boolean;
}

const QuestionCard: FC<QuestionCardProp> = ({
  id,
  questionTitle,
  options,
  questionType,
  solution = false,
  currentIndex,
  totalQuestions,
  onPrevious,
  onNext,
  onFinish,
  completed,
  assignmentResult,
  submitLoading,
  solutionCompleted,
}) => {
  const { submissions, upsertSubmission, results } = useQuizStore();

  console.log(options);

  // Find the existing submission entry for this question
  const submission = submissions.find((s) => s.questionId === id);

  // Determine the selected option for MCQ
  const selectedOption = questionType === "MULTIPLE_CHOICE" ? submission?.answerId || "" : "";

  // For essay and file types, you’d use submission.answerText or submission.answerFileUrl

  const isLast = currentIndex === totalQuestions - 1;
  const allAnswered = submissions.length >= totalQuestions;

  // Handler for MCQ selection
  const handleSelect = (value: string) => {
    if (solution) return;
    const entry: QuizSubmissionEntry = {
      questionId: id,
      questionType,
      answerId: value,
    };
    upsertSubmission(entry);
  };

  const pathName = usePathname();

  const shouldShowSolution = (() => {
    const hiddenPaths = ["exam", "test", "ca"];
    return !hiddenPaths.some((segment) => pathName.includes(segment));
  })();

  const searchParams = useSearchParams();

  const assessmentId = searchParams.get("assessmentId") || "";

  const { data } = useStudentGetAssessmentSettings({ assessmentId: assessmentId });

  return (
    <div
      className={`w-full ${completed ? "bg-transparent" : "bg-background"} rounded-[25px] px-7 pt-[23px] pb-[43px] flex flex-col gap-4`}
    >
      <h2 className="font-medium text-base text-foreground">{questionTitle}</h2>

      <main className="flex flex-col gap-[15px]">
        {options.map((opt, idx) => {
          let ring = "border-grey-200 bg-white text-em-black";
          let Icon = Record;
          let iconProps = { size: 18, color: "#AFBDCA" };

          if (!solution) {
            if (opt.id === selectedOption) {
              ring = "border-[#094989] text-[#094989]";
              Icon = RecordCircle;
              iconProps = { size: 18, color: "#094989" };
            }
          } else {
            const result = results.find((r) => r.questionId === id);

            console.log(result);
            const correct = result?.correct;

            console.log(opt?.id, selectedOption);
            if (opt.id === correct) {
              ring = "border-success-green bg-[#4BB5431A] text-green-700";
              Icon = RecordCircle;
              iconProps = { size: 18, color: "#4BB543" };
            } else if (opt.id === selectedOption) {
              ring = "border-error-red bg-[#FCE8E3] text-red-700";
              Icon = CloseCircle;
              iconProps = { size: 18, color: "#DB4A35" };
            }
          }

          return (
            <div
              key={`${id}::${opt.id}::${idx}`}
              onClick={() => questionType === "MULTIPLE_CHOICE" && handleSelect(opt.id)}
              className={`flex justify-between items-center text-sm border rounded-[12px] p-5 ${ring} ${solution ? "cursor-default" : "cursor-pointer"}`}
            >
              <p>{opt.text}</p>
              <Icon {...iconProps} />
            </div>
          );
        })}
      </main>

      <footer className="mt-3 flex flex-col gap-3">
        <p className="text-center text-base font-medium">
          {currentIndex + 1}/{totalQuestions}
        </p>
        <div className="flex flex-col sm:flex-row-reverse gap-2 justify-center">
          {!isLast ? (
            <Button
              onClick={onNext}
              disabled={solution ? false : questionType === "MULTIPLE_CHOICE" ? !selectedOption : false}
              className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
            >
              Next Question
            </Button>
          ) : (
            <Button
              onClick={onFinish}
              disabled={solution ? false : !allAnswered}
              className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
            >
              {submitLoading ? <Loader className="animate-spin" /> : "Finish"}
            </Button>
          )}
          <Button
            onClick={onPrevious}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 border hover:bg-transparent border-[#094989] bg-background sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
          >
            <ArrowLeft2 size={16} color="#094989" />
            <span className="text-[#094989] text-base">Previous Question</span>
          </Button>
        </div>
      </footer>

      {completed && (
        <div className="absolute backdrop-blur-lg sm:backdrop-blur-sm inset-0 flex flex-col justify-center items-center sm:rounded-[25px] w-full sm:min-w-[522px]">
          <AssignmentCompleted
            solutionCompleted={solutionCompleted}
            assignmentResult={assignmentResult}
            showSolution={(data?.showAnswersImmediatelyAfterSelection && shouldShowSolution) || false}
            questionType={questionType}
          />
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
