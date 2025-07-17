import useTeacherGetAssessmentSubmission, {
  StandardAssessmentSubmissionEntry,
} from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSubmission";
import useTeacherGetAssessmentSubmissions from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSubmissions";
import { useAssessmentActionStore } from "@/store/teacher-assessment-store";
import { AssessmentType } from "@/types/assessment";
import { ArrowCircleLeft, ArrowCircleRight, TaskSquare } from "iconsax-react";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FC, useEffect, useState } from "react";
import jacob from "../../../../../public/images/jacobJones.png";
import ReviewAssessmentCard from "./ReviewAssessmentCard";

export const sampleEntries: StandardAssessmentSubmissionEntry[] = [
  // Multiple‐Choice Question
  {
    question: {
      id: "q1",
      name: "What is the capital of Nigeria?",
      orderIndex: 1,
      questionType: "MULTIPLE_CHOICE",
      correctAnswer: { id: "b", text: "Abuja" },
      options: [
        { id: "a", text: "Lagos" },
        { id: "b", text: "Abuja" },
        { id: "c", text: "Kano" },
        { id: "d", text: "Port Harcourt" },
      ],
      mediaType: "",
      mediaUrl: "",
    },
    answer: {
      selectedOptionId: "", // student didn't pick or we default to empty
      text: "c", // not used for MCQ
    },
    earnedPoints: 0,
    isAnswerCorrect: false,
    maxPossiblePoints: 5,
  },

  // Short‐Answer Question
  {
    question: {
      id: "q2",
      name: "Define photosynthesis.",
      orderIndex: 2,
      questionType: "SHORT_ANSWER",
      correctAnswer: { id: "", text: "" }, // unused for short answer
      options: [],
      mediaType: "",
      mediaUrl: "",
    },
    answer: {
      selectedOptionId: "", // unused for short answer
      text: "Photosynthesis is the process by which plants convert light into energy.",
    },
    earnedPoints: 4,
    isAnswerCorrect: true,
    maxPossiblePoints: 5,
  },
];

interface ReviewAssesmentProp {
  assessmentType: AssessmentType;
  onAssessmentReviewedOrGraded?: () => void;
}

const ReviewAssessment: FC<ReviewAssesmentProp> = ({ assessmentType, onAssessmentReviewedOrGraded }) => {
  const { clearAssessmentAction, submissionId } = useAssessmentActionStore();

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const paramsAssessmentId = searchParams.get("assessmetId") || "";
  const paramsSubmissionId = searchParams.get("submissionId") || "";
  const { assessmentId: storeAssesmentId } = useAssessmentActionStore();

  const { data: submissionListData, loading: submissionListLoading } = useTeacherGetAssessmentSubmissions({
    assessmentId: paramsAssessmentId || storeAssesmentId,
    filters: {
      assessmentType:
        assessmentType === AssessmentType.ASSIGNMENT
          ? "ASSIGNMENT"
          : assessmentType === AssessmentType.QUIZ
            ? "QUIZ"
            : assessmentType === AssessmentType.TEST
              ? "TEST"
              : assessmentType === AssessmentType.EXAM
                ? "EXAM"
                : "CA",
    },
    paginationArgs: { page: 1, pageSize: 10 },
  });

  const [currentIdx, setCurrentIdx] = useState(0);

  const currentSubmissionId = submissionId || paramsSubmissionId || "";

  const { data, loading } = useTeacherGetAssessmentSubmission({ submissionId: currentSubmissionId });

  const currentQuestionIndex = submissionListData?.submissions?.items.findIndex((item) => item?.id === currentSubmissionId);

  useEffect(() => {
    if (!submissionListData?.submissions?.items) return;
    const idx = submissionListData.submissions.items.findIndex((it) => it?.id === currentSubmissionId);
    // clamp to valid range
    setCurrentIdx(idx >= 0 ? idx : 0);
  }, [submissionListData, currentSubmissionId]);

  const assessmentId = searchParams?.get("assessmentId") || "";

  // ---- 5. Handlers to go to prev/next submission ----
  const goToIndex = (newIdx: number) => {
    const items = submissionListData?.submissions?.items ?? [];
    if (newIdx < 0 || newIdx >= items.length) return;
    const newSubmissionId = items[newIdx]?.id;
    // push a new URL with the updated submissionId param:
    router.push(`${pathname}?tab=${searchParams?.get("tab")}&assessmentId?=${assessmentId}?submissionId=${newSubmissionId}`);
  };

  const handlePrev = () => goToIndex(currentIdx - 1);
  const handleNext = () => goToIndex(currentIdx + 1);

  return (
    <div className="">
      <header className="flex gap-2 items-center mt-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => clearAssessmentAction()}>
          <ArrowLeft />
          <h2 className="text-lg font-bold text-em-black">Review Student Assignment</h2>
        </div>
      </header>
      <main className="mt-6 flex gap-6 ">
        <section className="min-w-[660px] bg-background px-8 py-8">
          <header className="flex ites-center justify-between">
            <div className="flex items-center gap-2">
              {" "}
              <ArrowCircleLeft onClick={handlePrev} size={42} color="#094989" />
              <div className="flex items-center space-x-3">
                <Image
                  src={data?.student?.avatarUrl || jacob}
                  alt={`Joshua Adamson avatar`}
                  className="w-11 h-11 rounded-full object-cover bg-gray-200"
                  width={44}
                  height={44}
                />
                <div>
                  <h3 className="font-bold text-em-black text-sm">
                    {data?.student?.firstName || ""} {data?.student?.lastName || ""}
                  </h3>
                  <p className="text-sm font-normal text-grey-500">{data?.student?.email || ""}</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <p className="bg-[#FBDDDD] text-em-black font-semibold text-lg rounded-[5px] p-2">
                {data?.score || 0}/{data?.assessment?.points || 0}
              </p>

              <ArrowCircleRight onClick={handleNext} size={42} color="#094989" />
            </div>
          </header>
          <main>
            <h1 className="font-semibold text-lg text-black mt-4">Questions</h1>
            <div className="mt-4">
              <ReviewAssessmentCard
                submissionListLoading={submissionListLoading}
                entries={data?.entries || []}
                submissionId={paramsSubmissionId || submissionId}
                onAssessmentReviewedOrGraded={onAssessmentReviewedOrGraded}
                isLoading={loading}
              />
            </div>
          </main>
        </section>
        <aside className="bg-background grow max-h-[463px]  rounded-[8px] py-6">
          <header className="px-6">
            <div className="flex justify-between border-b border-b-grey-200 pb-4">
              <div className="flex items-center space-x-3">
                <Image
                  src={jacob}
                  alt={`Joshua Adamson avatar`}
                  className="w-11 h-11 rounded-full object-cover bg-gray-200"
                  width={44}
                  height={44}
                />
                <div>
                  <h3 className="font-bold text-em-black text-sm">
                    {data?.student?.firstName || ""} {data?.student?.lastName || ""}
                  </h3>
                  <p className="text-sm font-normal text-grey-500">{data?.student?.email || ""}</p>
                </div>
              </div>
              <p className="bg-[#FBDDDD] text-em-black font-semibold text-lg rounded-[5px] p-2">
                {data?.score || 0}/{data?.assessment?.points || 0}
              </p>
            </div>
          </header>
          <div className="grid grid-cols-2 mt-4 px-4">
            <div className="border-r flex flex-col gap-2 border-r-[#F48C06] px-4">
              <p className="text-sm font-normal text-em-black">Total Question</p>
              <span className="inline-block text-sm font-semibold text-em-black">{data?.totalQuestions || 0}</span>
            </div>
            <div className="flex flex-col gap-2  px-4">
              <p className="text-sm font-normal text-em-black">Total Points</p>
              <span className="inline-block text-sm font-semibold text-em-black">{data?.assessment?.points || 0}</span>
            </div>
            {/* <div className=" flex flex-col gap-2 px-4">
              <p className="text-sm font-normal text-em-black">Skipped</p>
              <span className="inline-block text-sm font-semibold text-em-black">4</span>
            </div> */}
          </div>
          <main className="mt-6">
            <header className="flex justify-between border-t border-t-grey-200 py-4 px-6">
              <div>
                <div className="flex gap-2 items-center">
                  <p className="bg-[#0A044E] w-10 h-10 rounded-full flex items-center justify-center p-[10px]">
                    <TaskSquare size={16} color="#FFFFFF" />
                  </p>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-em-black font-normal text-sm">{data?.isMultipleChoice ? "MCQ" : "MIXED"}</h3>
                    <div className="flex gap-2 items-center">
                      <p className="text-sm font-normal text-em-black">{data?.assessment?.name || ""}</p>
                      <span className="inline-block w-1 h-1 rounded-full bg-grey-500"></span>
                      <span
                        className={` ${data?.assessment?.mode === "OPEN" ? "text-success-green" : data?.assessment?.mode === "CLOSED" ? "text-error-red" : ""}text-success-green font-semibold text-sm`}
                      >
                        {data?.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-grey-400 font-semibold text-xs">{data?.score || 0} points</p>
            </header>
            {/* <div className="px-6 flex flex-col gap-4">
              <h2 className="font-medium text-base text-em-black">Private Comment</h2>
              <div className="flex items-center space-x-3">
                <Image
                  src={jacob}
                  alt={`teacher Avatar`}
                  className="w-11 h-11 rounded-full object-cover bg-gray-200"
                  width={44}
                  height={44}
                />
                <div>
                  <h3 className="font-medium text-em-black text-base">Peter James</h3>
                  <p className="text-sm font-normal text-[#B0AFB6]">16/07/2025</p>
                </div>
              </div>
              <input className="inline-block w-full px-4 h-12 border border-grey-200 rounded-[5px]" placeholder="welldone " />
              <Button className="ml-auto bg-primary-blue-300">Send</Button>
            </div> */}
          </main>
        </aside>
      </main>
    </div>
  );
};

export default ReviewAssessment;
