import { Button } from "@/components/ui/button";
import { useQuizStore } from "@/store/quiz-store";
import { ArrowLeft2 } from "iconsax-react";
import { FC, useEffect, useState } from "react";
import AssignmentCompleted from "./AssignmentCompleted";
import { Loader } from "lucide-react";
import { usePathname,useSearchParams } from "next/navigation";
import useTeacherGetAssessmentSettings from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSettings";
import useStudentGetAssessmentSettings from "@/hooks/graphql/queries/student/assignment/useStudentGetAssessmentSettings";

interface QuestionCardProp {
  id: string;
  questionTitle: string;
  currentIndex: number;
  totalQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  completed: boolean;
  questionType: "MULTIPLE_CHOICE" | "SHORT_ANSWER" | "FILE_UPLOAD";
  solution?: boolean;
  correctAnswerText?: string;
  solutionCompleted?:boolean
  submitLoading?:boolean
  assignmentResult?: { score: number; totalQuestions: number; type: string,progress:number,answeredQuestions:number;maxScore:number } | null;
}

const TheoryQuestionCard: FC<QuestionCardProp> = ({
  questionTitle,
  onNext,
  currentIndex,
  totalQuestions,
  id,
  onFinish,
  onPrevious,
  completed,
  questionType,
  solution,
  correctAnswerText,
  solutionCompleted,
  submitLoading,
  assignmentResult
}) => {
  const { submissions, upsertSubmission } = useQuizStore();

  const submission = submissions.find((s) => s.questionId === id);
  const answeredText = questionType === "SHORT_ANSWER" ? submission?.answerText || "" : "";

  const [answerText, setAnswerText] = useState(solution ? (correctAnswerText ?? "") : (submission?.answerText ?? ""));

  console.log(assignmentResult)

  // Preload existing answerText if present
  useEffect(() => {
    const existing = submissions.find((s) => s.questionId === id)?.answerText;
    if (!solution) {
      const existing = submissions.find((s) => s.questionId === id)?.answerText;
      if (existing !== undefined) setAnswerText(existing);
    }
  }, [id, submissions]);

  // Update store whenever answerText changes
  useEffect(() => {
    if (!solution && answerText !== undefined) {
      upsertSubmission({
        questionId: id,
        questionType: "SHORT_ANSWER",
        answerText,
      });
    }
  }, [answerText, id, upsertSubmission, solution]);

  const isLast = currentIndex === totalQuestions - 1;
  const allAnswered = submissions.length >= totalQuestions;

  const saveAndNext = () => {
    console.log(answerText);
    // Update store with final answer
   if(!solution){
     upsertSubmission({
      questionId: id,
      questionType: "SHORT_ANSWER",
      answerText,
    });
   }
    onNext();
  };

  const saveAndFinish = async () => {
    console.log(answerText);

    // Update store with final answer
   if(!solution){
     upsertSubmission({
      questionId: id,
      questionType: "SHORT_ANSWER",
      answerText,
    });
   }

    onFinish();
  };

   const pathName = usePathname()
  
    const shouldShowSolution = (() => {
    const hiddenPaths = ["exam", "test", "ca"];
    return !hiddenPaths.some((segment) => pathName.includes(segment));
  })();

  const searchParams = useSearchParams()
  const assessmentId = searchParams.get("assessmentId") || ""
  
  const { data } = useStudentGetAssessmentSettings({ assessmentId: assessmentId });
  

  return (
    <div
      className={`w-full ${completed ? "bg-transparent" : "bg-background"} rounded-[25px] px-7 pt-[23px] pb-[43px] flex flex-col gap-4`}
    >
      <h2>{questionTitle}</h2>
      <main className="flex flex-col gap-[15px]">
        <textarea
          value={answerText}
          disabled={!!solution}
          onChange={solution ? undefined : (e) => setAnswerText(e.target.value)}
          placeholder="Type out your answer"
          className="w-full px-5 pt-[22px] text-[#0E3147] font-medium text-sm min-h-[371px] rounded-[25px] bg-[#F2F5F8] placeholder:text-grey-400 placeholder:text-xs placeholder:italic"
        />
      </main>
      <footer className="mt-3 flex flex-col gap-3">
        <p className="text-center text-base font-medium">
          {currentIndex + 1}/{totalQuestions}
        </p>
        <div className="flex flex-col sm:flex-row-reverse gap-2 justify-center">
          {!isLast ? (
            <Button
              onClick={saveAndNext}
              disabled={!answerText.trim()}
              className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
            >
              Next Question
            </Button>
          ) : (
            <Button
              onClick={saveAndFinish}
              disabled={!allAnswered || !answerText.trim()}
              className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
            >
              {submitLoading ? <Loader className="animate-spin" /> : "Finish"}
            </Button>
          )}
          <Button
            onClick={onPrevious}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 border border-[#094989] bg-background sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
          >
            <ArrowLeft2 size={16} color="#094989" />
            <span className="text-[#094989] text-base">Previous Question</span>
          </Button>
        </div>
      </footer>
      {completed && (
        <div className="absolute backdrop-blur-lg sm:backdrop-blur-sm inset-0 flex flex-col justify-center items-center sm:rounded-[25px] w-full sm:min-w-[522px]">
          <AssignmentCompleted solutionCompleted={solutionCompleted} showSolution={( data?.showAnswersImmediatelyAfterSelection && shouldShowSolution)||false} assignmentResult={assignmentResult} questionType="SHORT_ANSWER" />
        </div>
      )}
    </div>
  );
};

export default TheoryQuestionCard;
