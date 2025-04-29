"use client"

import QuestionCard from "@/components/student/portal/assignment/QuestionCard";
import { Slider } from "@/components/ui/slider";
import { assignmentQuestions } from "@/components/student/portal/assignment/assignmentData";
import { useState } from "react";
import { useQuizStore } from "@/store/quiz-store";
import TheoryQuestionCard from "@/components/student/portal/assignment/TheoryQuestionCard";
import FileCard from "@/components/student/portal/assignment/FileCard";




const Page = () => {

const [currentIdx, setCurrentIdx] = useState(0);
const [completed,setCompleted] = useState(false)
const [questionType,setQuestionType] = useState<"mcq" | "theory" | "file">("file")

const totalQuestions = assignmentQuestions.length;
const question = assignmentQuestions[currentIdx]


const answers = useQuizStore((s) => s.answers);
const allAnswered = answers.length >= totalQuestions;


const handlePrevious = () => setCurrentIdx((i) => Math.max(0, i - 1));
const handleNext = () => setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1));


const handleFinish = () => {
  setCompleted(true)
  console.log("Final answers:", useQuizStore.getState().answers);

}
  return (
    <div className="mx-auto max-w-[560px] flex flex-col items-center mt-5">
      <Slider defaultValue={[50]} max={100} step={1} className="w-full" />
      <main className="w-full mt-7">
      {questionType === "mcq" &&  <QuestionCard
          id={question.id}
          questionTitle={question.title}
          options={question.options}
          solution={false}
          currentIndex={currentIdx}
          totalQuestions={totalQuestions}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onFinish={handleFinish}
          completed={completed}
        />}
        {questionType === "theory" && <TheoryQuestionCard  id={question.id}
          questionTitle={"What were the primary factors that led to Nigeria gaining independence from British colonial rule in 1960?"}
          currentIndex={currentIdx}
          totalQuestions={totalQuestions}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onFinish={handleFinish}
          completed={completed} />}
      </main>
      {questionType === "file" && <FileCard onFinish={handleFinish} title="Instruction :" objective="This assignment is designed to assess your understanding of key physics concepts covered in our recent lessons. You are required to demonstrate your ability to apply theoretical knowledge to practical problems, analyze physical phenomena, and communicate your solutions effectively." question="Create a wireframe for volanic erruption that shows all what the volcano would need to errupt." />}
    </div>
  );
};

export default Page;
