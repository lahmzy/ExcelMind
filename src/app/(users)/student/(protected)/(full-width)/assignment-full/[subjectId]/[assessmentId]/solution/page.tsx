// app/student/[assessmentId]/page.tsx
"use client";

import TheoryQuestionCard from "@/components/student/portal/assignment/TheoryQuestionCard";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import AssignmentCompletedProgress from "@/components/student/portal/assignment/AssignmentCompletedProgress";
import QuestionCard from "@/components/student/portal/assignment/QuestionCard";
import { Slider } from "@/components/ui/slider";

import useStudentGetAssessmentSolution, {
  QuestionSolutionType,
} from "@/hooks/graphql/queries/student/assignment/useStudentGetAssessmentSolution";
import { useQuizStore } from "@/store/quiz-store";
const Page = () => {
  const params = useParams<{ assessmentId: string }>();
  const { data, loading } = useStudentGetAssessmentSolution({
    assessmentId: params.assessmentId,
  });

  console.log(data)

  // local pagination state
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [solutionCompleted, setSolutionCompleted] = useState(false);

  const { setResults, results ,assignmentResult} = useQuizStore();

  // once data.questions arrives, push it into your zustand store
  useEffect(() => {
    if (!data?.questions) return;

    const quizResults = data.questions.map((q) => ({
      questionId: q.id ?? "",
      selected: q.studentAnswer?.id ?? "",
      correct: q.correctAnswer?.id ?? "",
    }));
    setResults(quizResults);
  }, [data?.questions, setResults]);

  if (loading) return <div>Loading assessment…</div>;
  if (!data || data.questions.length === 0) return <div>No questions found.</div>;

  const questions = data.questions as QuestionSolutionType[];
  const totalQuestions = questions.length;
  const question = questions[currentIdx];

  // handlers
  const handlePrevious = () => setCurrentIdx((i) => Math.max(0, i - 1));
  const handleNext = () => setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1));
  const handleFinish = () => {
    setCompleted(true);
    console.log("Final answers:", useQuizStore.getState().results);
    setSolutionCompleted(true);
  };

  return (
    <div className="mx-auto max-w-[560px] flex flex-col items-center mt-5">
      <Slider value={[((currentIdx + 1) / totalQuestions) * 100]} max={100} step={1} className="w-full" />
      <main className="w-full mt-7">
        {question.questionType === "MULTIPLE_CHOICE" && (
          <QuestionCard
            key={question.id} // Add key prop for React optimization
            id={question.id}
            questionTitle={question.name}
            options={question.options || []} // Ensure options is always an array
            solution={true}
            currentIndex={currentIdx}
            totalQuestions={totalQuestions}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onFinish={handleFinish}
            completed={completed}
            questionType="MULTIPLE_CHOICE"
            solutionCompleted={solutionCompleted}
            assignmentResult={assignmentResult}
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
            solution={true}
            correctAnswerText={question.correctAnswerText}
            solutionCompleted={solutionCompleted}
            assignmentResult={assignmentResult}
          />
        )}
      </main>

      {/* show real progress from the fetched data */}
      {question.questionType === "MULTIPLE_CHOICE" && !completed && (
        <AssignmentCompletedProgress
          totalQuestion={data.totalQuestions}
          correctAnswer={data.correctAnswers}
          progress={data?.percentage}
          solution
          className="absolute right-20 hidden lg:flex"
        />
      )}
    </div>
  );
};

export default Page;
