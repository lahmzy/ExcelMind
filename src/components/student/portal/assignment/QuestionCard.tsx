import { Button } from "@/components/ui/button";
import { ArrowLeft2, Record, RecordCircle,CloseCircle } from "iconsax-react";
import { FC, useState } from "react";
import AssignmentCompleted from "./AssignmentCompleted";
import { useQuizStore } from "@/store/quiz-store";

interface QuestionCardProp {
  id: number;
  questionTitle: string;
  options: { label: string; value: string }[];
  solution?: boolean;
  currentIndex: number;
  totalQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  completed:boolean
}

const QuestionCard: FC<QuestionCardProp> = ({ questionTitle, options, solution,currentIndex,id,totalQuestions,onFinish,onPrevious,onNext,completed }) => {
  
 const {answers,setAnswer,results} = useQuizStore()
 
  const selectedOption =
    answers.find((a) => a.questionId === id)?.option || "";

  // Check if this is the last question and if all are answered
  const isLast = currentIndex === totalQuestions - 1;
  const allAnswered = answers.length >= totalQuestions;


  const handleSelect = (value: string) => {
    if (!solution) setAnswer(id, value);
  };


  return (
    <div className="w-full bg-background rounded-[25px] px-7 pt-[23px] pb-[43px] flex flex-col gap-4">
      <h2 className="font-medium text-base text-foreground">{questionTitle}</h2>
      <main className="flex flex-col gap-[15px]">
      {options.map((opt, idx) => {
       
          let ring = "border-grey-200 bg-white text-em-black";
          let Icon = Record;
          let iconProps = { size: 18, color: "#AFBDCA" };

          if (!solution) {
            // Highlight only the selected option
            if (opt.value === selectedOption) {
              ring = "border-[#094989] text-[#094989]";
              Icon = RecordCircle;
              iconProps = { size: 18, color: "#094989" };
            }
          } else {
  
            const result = results.find((r) => r.questionId === id);
      
            const correct = result?.correct;
            if (opt.value === correct) {
              ring = "border-success-green bg-[#4BB5431A] text-green-700";
              Icon = RecordCircle;
              iconProps = { size: 18, color: "#4BB543" };
            } else if (opt.value === selectedOption) {
              ring = "border-error-red bg-[#FCE8E3] text-red-700";
              Icon = CloseCircle;
              iconProps = { size: 18, color: "#DB4A35" };
            }
          }

          return (
            <div
              key={idx}
              onClick={() => handleSelect(opt.value)}
              className={`flex justify-between items-center text-sm border rounded-[12px] p-5 ${ring} ${
                solution ? "cursor-default" : "cursor-pointer"
              }`}
            >
              <p>{opt.label}</p>
              <Icon {...iconProps} />
            </div>
          );
        })}
      </main>
      <footer className="mt-3 flex flex-col gap-3">
        <p className="text-center text-base font-medium">{currentIndex + 1}/{totalQuestions}</p>
        <div className="flex flex-col sm:flex-row-reverse gap-2 justify-center">
          {!isLast ? (
            <Button
              onClick={onNext}
              disabled={!selectedOption}
              className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
            >
              Next Question
            </Button>
          ) : (
            <Button
              onClick={onFinish}
              disabled={!allAnswered}
              className="text-background bg-[linear-gradient(90deg,_#463BC1_7.29%,_#ADA6FF_91.72%)] sm:min-w-[238px] rounded-[47px] px-[10px] h-[56px] disabled:opacity-50"
            >
              Finish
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
          <AssignmentCompleted questionType="mcq" />
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
