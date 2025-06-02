"use client";

import FileCard from "@/components/student/portal/assignment/FileCard";
import QuestionCard from "@/components/student/portal/assignment/QuestionCard";
import TheoryQuestionCard from "@/components/student/portal/assignment/TheoryQuestionCard";
import { Slider } from "@/components/ui/slider";
import { STUDENT_CREATE_UPDATE_ASSIGNMENT_SUBMISSION } from "@/hooks/graphql/mutations/assignment/mutation";
import useStudentGetAssessment, { AssessmentQuestionDto } from "@/hooks/graphql/queries/student/useStudentGetAssessment";
import { useQuizStore } from "@/store/quiz-store";
import { useMutation } from "@apollo/client";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

type OptionDto = {
  id: string;
  text: string;
};

const Page = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Local state for assignment result summary
  const [assignmentResult, setAssignmentResult] = useState<{
    score: number;
    totalQuestions: number;
    type: string;
  } | null>(null);

  const params = useParams<{ assessmentId: string }>();
  const { data, loading } = useStudentGetAssessment({
    assessmentId: params?.assessmentId,
  });

  const questions: AssessmentQuestionDto[] = useMemo(() => data?.questions ?? [], [data]);

  const totalQuestions = questions.length;
  const question = questions[currentIdx];

  const { upsertSubmission, submissions,resetQuiz } = useQuizStore();

  useEffect(() => {
    if (!questions.length) return;
    resetQuiz()

    questions.forEach((q) => {
      const base = { questionId: q.id, questionType: q.questionType as any };
      let entry = null;

      switch (q.questionType) {
        case "MULTIPLE_CHOICE":
          entry = { ...base, answerId: "" };
          break;
        case "SHORT_ANSWER":
          entry = { ...base, answerText: "" };
          break;
        case "FILE_UPLOAD":
          entry = { ...base, answerFileUrl: "" };
          break;
      }

      if (entry) {
        upsertSubmission(entry);
      }
    });
  }, [questions, upsertSubmission]);

  const [submitAssignment, { loading: submitLoading }] = useMutation(STUDENT_CREATE_UPDATE_ASSIGNMENT_SUBMISSION, {
    onCompleted: (data) => {
      toast.success(data.student_createUpdateAssignmentSubmission.message);
      setCompleted(true);
      // Save the assignment result summary from the API response
      setAssignmentResult(data.student_createUpdateAssignmentSubmission.data?.result || null);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
  const handlePrevious = () => setCurrentIdx((i) => Math.max(0, i - 1));
  const handleNext = () => setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1));

  const handleFinish = async () => {
    await submitAssignment({
      variables: {
        input: {
          entries: submissions,
          assessmentId: params?.assessmentId,
        },
      },
    });
  
  };

  if (loading) return <div>Loading assessment…</div>;
  if (!questions.length) return <div>No questions found.</div>;

  return (
    <div className="mx-auto max-w-[560px] flex flex-col items-center mt-5 z-10 relative">
      <Slider value={[((currentIdx + 1) / totalQuestions) * 100]} max={100} step={1} className="w-full" />
      <main className="w-full mt-7 relative">
        {question.questionType === "MULTIPLE_CHOICE" && (
          <QuestionCard
            id={question.id}
            questionTitle={question.name}
            options={question.options}
            solution={false}
            currentIndex={currentIdx}
            totalQuestions={totalQuestions}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onFinish={handleFinish}
            completed={completed}
            questionType="MULTIPLE_CHOICE"
            assignmentResult={assignmentResult}
            submitLoading={submitLoading}
          />
        )}

        {question.questionType === "SHORT_ANSWER" && (
          <TheoryQuestionCard
            id={question.id}
            questionTitle={question.name}
            currentIndex={currentIdx}
            totalQuestions={totalQuestions}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onFinish={handleFinish}
            completed={completed}
            questionType="SHORT_ANSWER"
            // assignmentResult={assignmentResult}
          />
        )}

        {question.questionType === "FILE_UPLOAD" && (
          <FileCard
            id={question.id}
            title={question.name}
            onFinish={handleFinish}
            objective={question.hintText ?? ""}
            question={question.name}
            // mediaType={question.mediaType}
            // mediaUrl={question.mediaUrl}
            // assignmentResult={assignmentResult}
          />
        )}
      </main>
    </div>
  );
};

export default Page;
