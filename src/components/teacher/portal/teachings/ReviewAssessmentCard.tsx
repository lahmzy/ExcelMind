import { Button } from "@/components/ui/button";
import { CloseCircle, TickCircle } from "iconsax-react";
import { FC } from "react";
import { StandardAssessmentSubmissionEntry,OptionType } from "@/hooks/graphql/queries/teacher/useTeacherGetAssignmentSubmission";


interface ReviewAssessmentCardProps {
  entries: StandardAssessmentSubmissionEntry[];
}

const ReviewAssessmentCard: FC<ReviewAssessmentCardProps> = ({ entries }) => {
  return (
    <div className="space-y-6">
      {entries.map((entry, index) => {
        const { question, answer, earnedPoints, maxPossiblePoints, isAnswerCorrect } = entry;

        if (question.questionType === "MULTIPLE_CHOICE") {
          return (
            <div key={question.id} className="p-4 border-b border-b-grey-200 bg-white">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-base text-em-black">
                  {index + 1}. {question.name}
                </span>
              </div>

              <ul className="max-w-[68%] grid grid-cols-2 gap-y-3">
                {question.options.map((opt: OptionType,index) => (
                  <li key={opt.id}>
                    <div className="flex items-center gap-2 w-full text-em-black font-normal">
                      <span className="font-semibold">{opt?.id}.</span>
                      <span>{opt.text}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <footer className="flex justify-between mt-4">
                <div className="text-sm">
                  <span className="text-grey-500 font-normal text-sm">
                    Correct answer:{" "}
                    <strong className="text-em-black font-semibold">
                      {question.correctAnswer.id}
                    </strong>
                  </span>
                  <div className="flex gap-2">
                    <span className="text-grey-500 font-normal text-sm">
                      Student response:{" "}
                      <strong className="text-em-black font-semibold">
                        {answer?.text}
                      </strong>
                    </span>
                    {isAnswerCorrect ? (
                      <p className="flex gap-1">
                        <TickCircle size={20} color="#4BB543" /> <span className="text-sm text-success-green font-normal">Correct</span>
                      </p>
                    ) : (
                      <p className="flex gap-1">
                        <CloseCircle color="#E8503A" size={20} /> <span className="text-error-red text-sm font-normal">Wrong</span>
                      </p>
                    )}
                  </div>
                </div>
                <p className="self-end text-xs text-grey-500 font-medium">
                  {earnedPoints}/{maxPossiblePoints} points
                </p>
              </footer>
            </div>
          );
        } else {
          // SHORT_ANSWER
          return (
            <div key={question.id} className="p-4 border-b border-b-grey-200 bg-white">
              <div className="mb-2">
                <span className="text-em-black font-medium text-base">
                  {index + 1}. {question.name}
                </span>
              </div>

              <div className="mb-2">
                <p className="text-em-black font-normal ml-4">
                  {answer.text}
                </p>
              </div>

              <div className="flex gap-2 items-center justify-end">
                <span>Points</span>
                <input
                  defaultValue={earnedPoints}
                  className="inline-block text-center text-base text-grey-400 font-medium focus:outline-none rounded-[5px] w-[61px] h-[42px] border border-grey-200"
                />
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
