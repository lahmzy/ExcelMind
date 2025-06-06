import { Button } from "@/components/ui/button";
import { CloseSquare, TickSquare,TickCircle, CloseCircle } from "iconsax-react";
import { Check } from "lucide-react";
import { FC } from "react";

interface BaseQuestion {
  id: string;
  type: "MULTIPLE_CHOICE" | "SHORT_ANSWER";
  pointsPossible: number;
  pointsAwarded?: number;
}

// a) Multiple-Choice version
interface MultipleChoiceQuestion extends BaseQuestion {
  type: "MULTIPLE_CHOICE";
  questionText: string;
  options: { key: string; text: string }[];
  correctAnswerKey: string;
  studentAnswerKey: string;
}

// b) Short-Answer version
interface ShortAnswerQuestion extends BaseQuestion {
  type: "SHORT_ANSWER";
  questionText: string;
  studentAnswerText: string;
  correctAnswerText?: string;
}

export type ReviewQuestion = MultipleChoiceQuestion | ShortAnswerQuestion;

interface ReviewAssessmentCardProps {
  questions: ReviewQuestion[];
}

const ReviewAssessmentCard: FC<ReviewAssessmentCardProps> = ({ questions }) => {
  return (
    <div className="space-y-6">
      {questions.map((q, index) => {
        if (q.type === "MULTIPLE_CHOICE") {
          return (
            <div key={q.id} className="p-4 border-b border-b-grey-200 bg-white">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-base text-em-black">
                  {index + 1}. {q.questionText}
                </span>
              </div>

              <ul className=" max-w-[68%] grid grid-cols-2 gap-y-3">
                {q.options.map((opt) => (
                  <li key={opt.key} className="">
                    <div className="flex items-center gap-2 w-full text-em-black font-normal">
                      <span className="font-semibold">{opt.key}.</span>
                      <span>{opt.text}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <footer className="flex justify-between mt-4">
                <div className="text-sm">
                <span className="text-grey-500  font-normal text-sm">
                  Correct answer: <strong className="text-em-black font-semibold">{q.correctAnswerKey}</strong>
                </span>
               <div className="flex gap-2">
                 <span className="text-grey-500  font-normal text-sm">
                  Student response:{" "}
                  <strong className="text-em-black font-semibold">
                    {q.studentAnswerKey}
                  </strong>
                </span>
                {q.correctAnswerKey === q.studentAnswerKey ? <p className="flex gap-1"><TickCircle size={20} color="#4BB543" /> <span>Correct</span></p> : <p><CloseCircle color="#E8503A" size={20}  /> <span>Wrong</span></p> }
               </div>
              </div>
              <p className="self-end text-xs text-grey-500 font-medium">{q.pointsAwarded}/{q.pointsPossible} points</p>
            </footer>
              </div>
          );
        } else {
          // It must be a Short Answer question:
          return (
            <div key={q.id} className="p-4 border-b border-b-grey-200 bg-white">
              <div className="mb-2">
                <span className="text-em-black font-medium text-base">
                  {index + 1}. {q.questionText}
                </span>
              </div>

              <div className="mb-2">
                <p className="text-em-black font-normal ml-4">
                  {q.studentAnswerText}
                </p>

              </div>

              <div className="flex gap-2 items-center justify-end">
                <span>Points</span>
                <input className="inline-block text-center text-base text-grey-400 font-medium focus:outline-none rounded-[5px] w-[61px] h-[42px] border border-grey-200" />
              </div>

            </div>
          );
        }
      })}
      <div className="flex justify-end mr-[14px]">
        <Button className="ml-auto bg-primary-blue-300">Submit</Button>
      </div>
    </div>
  );
};

export default ReviewAssessmentCard;
