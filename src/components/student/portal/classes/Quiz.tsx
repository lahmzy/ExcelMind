"use client";

import FileCard from "@/components/student/portal/assignment/FileCard";
import QuestionCard from "@/components/student/portal/assignment/QuestionCard";
import TheoryQuestionCard from "@/components/student/portal/assignment/TheoryQuestionCard";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { STUDENT_CREATE_UPDATE_ASSESSMENT_SUBMISSION } from "@/hooks/graphql/mutations/assignment/mutation";
import useStudentGetAssessment, { AssessmentQuestionDto } from "@/hooks/graphql/queries/student/useStudentGetAssessment";
import { useQuizStore } from "@/store/quiz-store";
import { useMutation } from "@apollo/client";
import { useParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

const Quiz = ({ open, setOpen }: { open: boolean; setOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {
  return (
    <Dialog>
      <DialogContent>
        <Quizcomp />
      </DialogContent>
    </Dialog>
  );
};

type OptionDto = {
  id: string;
  text: string;
};

const Quizcomp = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Local state for assignment result summary
  const [assignmentResult, setAssignmentResult] = useState<{
    progress: number;
    score: number;
    totalQuestions: number;
    type: string;
    answeredQuestions: number
  } | null>(null);

  const params = useParams<{ assessmentId: string }>();
  const { data, loading } = useStudentGetAssessment({
    assessmentId: params?.assessmentId,
  });

  const questions: AssessmentQuestionDto[] = useMemo(() => data?.questions ?? [], [data]);

  const totalQuestions = questions.length;
  const question = questions[currentIdx];

  const { upsertSubmission, submissions, resetQuiz } = useQuizStore();

  useEffect(() => {
    if (!questions.length) return;
    resetQuiz();

    // Use question.id as key to ensure uniqueness
    questions.forEach((q, index) => {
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
  }, [questions, upsertSubmission, resetQuiz]);

  const [submitAssignment, { loading: submitLoading }] = useMutation(STUDENT_CREATE_UPDATE_ASSESSMENT_SUBMISSION, {
    onCompleted: (data) => {
      toast.success(data.student_createUpdateAssessmentSubmission.message);
      setCompleted(true);
      // Save the assignment result summary from the API response
      setAssignmentResult({
        ...(data.student_createUpdateAssessmentSubmission.data?.result || {}),
        progress: data.student_createUpdateAssessmentSubmission.data?.progress ?? null,
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handlePrevious = () => setCurrentIdx((i) => Math.max(0, i - 1));
  const handleNext = () => setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1));

  const handleFinish = async () => {
    const payloadEntries = submissions.map(({ questionType, ...rest }) => rest);
    await submitAssignment({
      variables: {
        input: {
          entries: payloadEntries,
          assessmentId: params?.assessmentId,
          type: "QUIZ",
        },
      },
    });
  };

  if (loading) return <div>Loading assessment…</div>;
  if (!questions.length) return <div>No questions found.</div>;

  // Add safety check for question existence
  if (!question) return <div>Question not found.</div>;

  return (
    <div className="mx-auto max-w-[560px] flex flex-col items-center mt-5 z-10 relative">
      <Slider value={[((currentIdx + 1) / totalQuestions) * 100]} max={100} step={1} className="w-full" />
      <main className="w-full mt-7 relative">
        {question.questionType === "MULTIPLE_CHOICE" && (
          <QuestionCard
            key={question.id} // Add key prop for React optimization
            id={question.id}
            questionTitle={question.name}
            options={question.options || []} // Ensure options is always an array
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
            key={question.id} // Add key prop for React optimization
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
            key={question.id} // Add key prop for React optimization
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

export default Quiz;
