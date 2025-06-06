import { useAssessmentActionStore } from "@/store/teacher-assessment-store";
import { ArrowCircleLeft, ArrowCircleRight, TaskSquare } from "iconsax-react";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import jacob from "../../../../../public/images/jacobJones.png";
import ReviewAssessmentCard, { ReviewQuestion } from "./ReviewAssessmentCard";

const sampleQuestions: ReviewQuestion[] = [
  {
    id: "1",
    type: "MULTIPLE_CHOICE",
    questionText: "What is the capital of Oyo State?",
    options: [
      { key: "a", text: "Ibadan" },
      { key: "b", text: "Oluyole" },
      { key: "c", text: "Bashorun" },
      { key: "d", text: "Ondo" },
    ],
    correctAnswerKey: "a",
    studentAnswerKey: "a",
    pointsPossible: 10,
    pointsAwarded: 10,
  },
  {
    id: "2",
    type: "SHORT_ANSWER",
    questionText: "What is the basic unit of life?",
    studentAnswerText: "The cell is the basic unit of living things.",
    correctAnswerText: "The cell is the fundamental building block of all living organisms, responsible for all life processes.",
    pointsPossible: 20,
    pointsAwarded: 20,
  },
  // …etc.
];

const ReviewAssessment = () => {
  const { clearAssessmentAction } = useAssessmentActionStore();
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
              <ArrowCircleLeft size={42} color="#094989" />
              <div className="flex items-center space-x-3">
                <Image
                  src={jacob}
                  alt={`Joshua Adamson avatar`}
                  className="w-11 h-11 rounded-full object-cover bg-gray-200"
                  width={44}
                  height={44}
                />
                <div>
                  <h3 className="font-bold text-em-black text-sm">Joshua Adamson</h3>
                  <p className="text-sm font-normal text-grey-500">Joshylola123@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <p className="bg-[#FBDDDD] text-em-black font-semibold text-lg rounded-[5px] p-2">10/30</p>

              <ArrowCircleRight size={42} color="#094989" />
            </div>
          </header>
          <main>
            <h1 className="font-semibold text-lg text-black mt-4">Questions</h1>
            <div className="mt-4">
              <ReviewAssessmentCard questions={sampleQuestions} />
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
                  <h3 className="font-bold text-em-black text-sm">Joshua Adamson</h3>
                  <p className="text-sm font-normal text-grey-500">Joshylola123@gmail.com</p>
                </div>
              </div>
              <p className="bg-[#FBDDDD] text-em-black font-semibold text-lg rounded-[5px] p-2">10/30</p>
          </div>
          </header>
          <div className="grid grid-cols-3 mt-4 px-4">
            <div className="border-r flex flex-col gap-2 border-r-[#F48C06] px-4">
              <p className="text-sm font-normal text-em-black">Total Question</p>
              <span className="inline-block text-sm font-semibold text-em-black">14</span>
            </div>
             <div className="border-r flex flex-col gap-2 border-r-[#F48C06] px-4">
              <p className="text-sm font-normal text-em-black">Total Points</p>
              <span className="inline-block text-sm font-semibold text-em-black">100</span>
            </div>
             <div className=" flex flex-col gap-2 px-4">
              <p className="text-sm font-normal text-em-black">Skipped</p>
              <span className="inline-block text-sm font-semibold text-em-black">4</span>
            </div>
          </div>
          <main className="mt-6">
            <header className="flex justify-between border-t border-t-grey-200 py-4 px-6">
              <div>
               <div className="flex gap-2 items-center">
                 <p className="bg-[#0A044E] w-10 h-10 rounded-full flex items-center justify-center p-[10px]">
                  <TaskSquare size={16} color="#FFFFFF" />
                </p>
                <div className="flex flex-col gap-2">
                  <h3 className="text-em-black font-normal text-sm">MCQ</h3>
                  <div className="flex gap-2 items-center">
                    <p className="text-sm font-normal text-em-black">Biology Quiz</p>
                    <span className="inline-block w-1 h-1 rounded-full bg-grey-500"></span>
                    <span className={`text-success-green font-semibold text-sm`}>OPEN</span>
                  </div>
                </div>
               </div>
              </div>
              <p className="text-grey-400 font-semibold text-xs">100 points</p>
            </header>
            <div className="px-6 flex flex-col gap-4">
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
            </div>
          </main>
        </aside>
      </main>
    </div>
  );
};

export default ReviewAssessment;
