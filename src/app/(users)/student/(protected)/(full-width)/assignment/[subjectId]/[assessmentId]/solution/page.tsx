"use client"

import QuestionCard from "@/components/student/portal/assignment/QuestionCard";
import { Slider } from "@/components/ui/slider";
import { assignmentQuestions, questionsWithSolutions } from "@/components/student/portal/assignment/assignmentData";
import { useState } from "react";
import { useQuizStore } from "@/store/quiz-store";
import { usePathname } from "next/navigation";
import AssignmentCompletedProgress from "@/components/student/portal/assignment/AssignmentCompletedProgress";
import { useEffect } from "react";




const Page = () => {

const [currentIdx, setCurrentIdx] = useState(0);
const [completed,setCompleted] = useState(false);

const [questionType,setQuestionType] = useState<"MULTIPLE_CHOICE" | "SHORT_ANSWER" | "FILE_UPLOAD">("MULTIPLE_CHOICE")

const {setResults} = useQuizStore()
const totalQuestions = questionsWithSolutions.length;
const question = questionsWithSolutions[currentIdx]


useEffect(() => {

const results =  questionsWithSolutions.map((item) => ({
    questionId:item.id,
    selected:item.selected,
    correct:item.correct
  }))
    setResults(results)
  }, []);

const answers = useQuizStore((s) => s.results);
const allAnswered = answers.length >= totalQuestions;


const handlePrevious = () => setCurrentIdx((i) => Math.max(0, i - 1));
const handleNext = () => setCurrentIdx((i) => Math.min(totalQuestions - 1, i + 1));


const handleFinish = () => {
  setCompleted(true)
  console.log("Final answers:", useQuizStore.getState().results);

}



  return (
    <div className="mx-auto max-w-[560px] flex flex-col items-center mt-5">
      <Slider defaultValue={[50]} max={100} step={1} className="w-full" />
      <main className="w-full mt-7">
      <QuestionCard
          id={question.id}
          questionTitle={question.name}
          options={question.options}
          solution={true}
          currentIndex={currentIdx}
          totalQuestions={totalQuestions}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onFinish={handleFinish}
          completed={completed}
          questionType={questionType}
        />
        
      </main>
      {questionType === "MULTIPLE_CHOICE" && <AssignmentCompletedProgress totalQuestion={36} correctAnswer={28} solution className="absolute right-20 hidden lg:flex" />}
    </div>
  );
};

export default Page;
