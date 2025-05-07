"use client";

import { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import QuestionCard from "@/components/student/portal/assignment/QuestionCard";
import TheoryQuestionCard from "@/components/student/portal/assignment/TheoryQuestionCard";
import FileCard from "@/components/student/portal/assignment/FileCard";
import { useQuizStore } from "@/store/quiz-store";
import { StudentAssignmentQuestionType } from "@/hooks/graphql/queries/student/assignment/useStudentGetAssignments";
import { assignmentQuestions } from "@/components/student/portal/assignment/assignmentData";


const Page = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [completed, setCompleted] = useState(false);

  const totalQuestions = assignmentQuestions?.length;
  const question = assignmentQuestions[currentIdx];
  const { id, name: questionTitle, options, questionType } = question;

  const upsertSubmission = useQuizStore((s) => s.upsertSubmission);


  useEffect(() => {
    assignmentQuestions.forEach((q) => {
    
      const qType = q.questionType as "mcq" | "essay" | "file";
      
      const base = { questionId: q.id, questionType: qType };
      let entry;
      if (qType === "mcq") {
        entry = { ...base, answerId: "" };
      } else if (qType === "essay") {
        entry = { ...base, answerText: "" };
      } else /* file */ {
        entry = { ...base, answerFileUrl: "" };
      }
      upsertSubmission(entry);
    });
  }, [assignmentQuestions, upsertSubmission]);

  const handlePrevious = () => setCurrentIdx((i) => Math.max(0, i - 1));
  const handleNext = () => setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1));
  const handleFinish = () => setCompleted(true);

  return (
    <div className="mx-auto max-w-[560px] flex flex-col items-center mt-5 z-10 relative">
      <Slider defaultValue={[50]} max={100} step={1} className="w-full" />
      <main className="w-full mt-7 relative">
        {questionType === "mcq" && (
          <QuestionCard
            id={id}
            questionTitle={questionTitle}
            options={options}
            solution={false}
            currentIndex={currentIdx}
            totalQuestions={totalQuestions}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onFinish={handleFinish}
            completed={completed}
            questionType="mcq"
          />
        )}

        {questionType === "essay" && (
          <TheoryQuestionCard
            id={id}
            questionTitle={questionTitle}
            currentIndex={currentIdx}
            totalQuestions={totalQuestions}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onFinish={handleFinish}
            completed={completed}
            questionType="essay"
          />
        )}

        {questionType === "file" && (
          <FileCard
            id={id}
            title={questionTitle||"Instruction :" }
            onFinish={handleFinish}
            objective="This assignment is designed to assess your understanding of key physics concepts covered in our recent lessons. You are required to demonstrate your ability to apply theoretical knowledge to practical problems, analyze physical phenomena, and communicate your solutions effectively."
            question="Create a wireframe for volanic erruption that shows all what the volcano would need to errupt."

          />
        )}
      </main>
    </div>
  );
};

export default Page;
