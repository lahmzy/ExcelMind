import { Button } from "@/components/ui/button";
import { TEACHER_REVIEW_ASSESSMENT_SUBMISSION } from "@/hooks/graphql/mutations/teacher/teachings/mutation";
import { OptionType, StandardAssessmentSubmissionEntry } from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSubmission";
import { useMutation } from "@apollo/client";
import { CloseCircle, TickCircle } from "iconsax-react";
import { FC, useState } from "react";
import { toast } from "sonner";
import { useAssessmentActionStore } from "@/store/teacher-assessment-store";

interface ReviewAssessmentCardProps {
  entries: StandardAssessmentSubmissionEntry[];
  submissionId?: string;
  submissionListLoading: boolean;
  onAssessmentReviewedOrGraded?: () => void;
  isLoading?:boolean
}

type ReviewEntryInput = {
  questionId: string;
  score: string;
};

const ReviewAssessmentCard: FC<ReviewAssessmentCardProps> = ({
  entries: reviewEnteries,
  submissionId,
  submissionListLoading,
  onAssessmentReviewedOrGraded,
  isLoading
}) => {
  const [inputs, setInputs] = useState<ReviewEntryInput[]>([]);

  // Determine assessment type: 'mcq' if all are MULTIPLE_CHOICE, 'mixed' if any SHORT_ANSWER
  const assessmentType = reviewEnteries.some((e) => e.question.questionType === "SHORT_ANSWER") ? "mixed" : "mcq";

  const { clearAssessmentAction} = useAssessmentActionStore();

  const [reviewAssessment, { loading }] = useMutation(TEACHER_REVIEW_ASSESSMENT_SUBMISSION, {
    onCompleted: (data) => {
      toast.success(data.teacher_reviewAssessmentSubmission.message);
      if (onAssessmentReviewedOrGraded) {
        onAssessmentReviewedOrGraded();
        clearAssessmentAction()
      }
      // window.location.reload();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleTeacherAssessmentReview = async () => {
    await reviewAssessment({
      variables: {
        input: {
          submissionId: submissionId,
          approveGrading: true,
          entries: inputs.map((i) => ({
            questionId: i.questionId,
            score: parseFloat(i.score),
          })),
        },
      },
    });
  };

  const handleScoreChange = (questionId: string, score: string) => {
    setInputs((prev) => {
      const others = prev.filter((x) => x.questionId !== questionId);
      return [...others, { questionId, score }];
    });
  };

  return (
    <div className="space-y-6">
      {isLoading ? (
        <p className="text-em-black font-medium min-h-[200px] flex justify-center items-center">Loading Questions and Answers</p>
      ) : (
        reviewEnteries.map((entry, index) => {
          const { question, answer, earnedPoints, maxPossiblePoints, isAnswerCorrect } = entry;

          function numToLetter(n: number): string | null {
            if (n < 1 || n > 26) {
              return null;
            }
            return String.fromCharCode(96 + n);
          }

          function roundToTwoDecimals(num: number): number {
            return Math.round(num * 100) / 100;
          }

          if (question.questionType === "MULTIPLE_CHOICE") {
            return (
              <div key={question.id} className="p-4 border-b border-b-grey-200 bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-base text-em-black">
                    {index + 1}. {question.name}
                  </span>
                </div>

                <ul className="max-w-[68%] grid grid-cols-2 gap-y-3">
                  {question.options.map((opt: OptionType, index) => (
                    <li key={opt.id}>
                      <div className="flex items-center gap-2 w-full text-em-black font-normal">
                        <span className="font-semibold">{numToLetter(index + 1)}.</span>
                        <span>{opt.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="flex justify-between mt-4">
                  <div className="text-sm">
                    <span className="text-grey-500 font-normal text-sm">
                      Correct answer: <strong className="text-em-black font-semibold">{question.correctAnswer.text}</strong>
                    </span>
                    <div className="flex gap-2">
                      <span className="text-grey-500 font-normal text-sm">
                        Student response: <strong className="text-em-black font-semibold">{answer?.text}</strong>
                      </span>
                      {isAnswerCorrect ? (
                        <p className="flex gap-1">
                          <TickCircle size={20} color="#4BB543" />{" "}
                          <span className="text-sm text-success-green font-normal">Correct</span>
                        </p>
                      ) : (
                        <p className="flex gap-1">
                          <CloseCircle color="#E8503A" size={20} />{" "}
                          <span className="text-error-red text-sm font-normal">Wrong</span>
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="self-end text-xs text-grey-500 font-medium">
                    {earnedPoints}/{roundToTwoDecimals(maxPossiblePoints)} points
                  </p>
                </footer>
              </div>
            );
          } else {
            // SHORT_ANSWER
            const override = inputs.find((i) => i.questionId === question.id);
            return (
              <div key={question.id} className="p-4 border-b border-b-grey-200 bg-white">
                <div className="mb-2">
                  <span className="text-em-black font-medium text-base">
                    {index + 1}. {question.name}
                  </span>
                </div>

                <div className="mb-2">
                  <p className="text-em-black font-normal ml-4">{answer.text}</p>
                </div>

                <div className="flex gap-2 items-center justify-end">
                  <span>Points</span>
                  <input
                    value={override?.score ?? earnedPoints.toString()}
                    onChange={(e) => handleScoreChange(question.id, e.target.value)}
                    className="inline-block text-center text-base text-grey-400 font-medium focus:outline-none rounded-[5px] w-[61px] h-[42px] border border-grey-200"
                  />
                </div>
              </div>
            );
          }
        })
      )}

      <div className="flex justify-end mr-[14px]">
        <Button onClick={handleTeacherAssessmentReview} className="ml-auto bg-primary-blue-300">
          {loading ? "Submitting..." : assessmentType === "mcq" ? "Approve" : "Submit"}
        </Button>
      </div>
    </div>
  );
};

export default ReviewAssessmentCard;
