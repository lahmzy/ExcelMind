"use client";
import CustomSelect from "@/components/select/CustomSelect";
import { BaseAssessmentSubmissionType } from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSubmissions";
import { SearchNormal } from "iconsax-react";
import React, { FC, useState } from "react";
import SubmissionCard from "./SubmissionCard";

export const sampleBaseAssessmentSubmissions: BaseAssessmentSubmissionType[] = [
  {
    id: "submission-001",
    isMultipleChoice: true,
    progress: 100,
    score: 8,
    state: "SUBMITTED",
    status: "GRADED",
    totalQuestions: 3,
    student: {
      id: "student-001",
      email: "jane.doe@example.com",
      firstName: "Jane",
      lastName: "Doe",
      avatarUrl: ""
    },
    entries: [
      {
        question: {
          id: "q1",
          name: "What is 2 + 2?",
          questionType: "MULTIPLE_CHOICE",
          orderIndex: 1,
          options: [
            { id: "opt1", text: "3" },
            { id: "opt2", text: "4" },
            { id: "opt3", text: "5" },
          ],
          mediaType: "",
          mediaUrl: "",
        },
        answer: {
          selectedOptionId: "opt2",
          text: "",
        },
      },
      {
        question: {
          id: "q2",
          name: "What color is the sky?",
          questionType: "MULTIPLE_CHOICE",
          orderIndex: 2,
          options: [
            { id: "optA", text: "Blue" },
            { id: "optB", text: "Green" },
            { id: "optC", text: "Red" },
          ],
          mediaType: "",
          mediaUrl: "",
        },
        answer: {
          selectedOptionId: "optA",
          text: "",
        },
      },
      {
        question: {
          id: "q3",
          name: "Define gravity.",
          questionType: "SHORT_ANSWER",
          orderIndex: 3,
          options: [],
          mediaType: "",
          mediaUrl: "",
        },
        answer: {
          selectedOptionId: "",
          text: "Gravity is a force that attracts two bodies toward each other.",
        },
      },
    ],
  },

  {
    id: "submission-002",
    isMultipleChoice: false,
    progress: 50,
    score: undefined,
    state: "NOT_SUBMITTED",
    status: "PENDING_REVIEW",
    totalQuestions: 2,
    student: {
      id: "student-002",
      email: "john.smith@example.com",
      firstName: "John",
      lastName: "Smith",
      avatarUrl: "",
    },
    entries: [
      {
        question: {
          id: "q4",
          name: "Explain evaporation.",
          questionType: "SHORT_ANSWER",
          orderIndex: 1,
          options: [],
          mediaType: "",
          mediaUrl: "",
        },
        answer: {
          selectedOptionId: "",
          text: "",
        },
      },
      {
        question: {
          id: "q5",
          name: "Choose the state of water at 100°C.",
          questionType: "MULTIPLE_CHOICE",
          orderIndex: 2,
          options: [
            { id: "a", text: "Liquid" },
            { id: "b", text: "Gas" },
            { id: "c", text: "Solid" },
          ],
          mediaType: "",
          mediaUrl: "",
        },
        answer: {
          selectedOptionId: "",
          text: "",
        },
      },
    ],
  },
];

interface SubmissionTableProp {
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
  baseAssessmentSubmission: BaseAssessmentSubmissionType[];
  isLoading?: boolean;
}

const SubmissionTable: FC<SubmissionTableProp> = ({ setViewSubmissions,baseAssessmentSubmission,isLoading }) => {
  const [value, setValue] = useState("j-1");

  return (
    <div className="">
      {/* search */}
      <div className="flex justify-between gap-6 mb-4">
        <div className="flex gap-4">
          <div className="flex items-center w-full max-w-sm border border-gray-200 rounded-md px-3 py-2 xl:min-w-[347px]">
            <SearchNormal size={18} color="#8999A9" />
            <input
              type="text"
              placeholder="Search subject"
              className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <CustomSelect label="Grade" options={[{ label: "All", value: "all" }]} />
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {isLoading ? <p>Loading Submissions</p> : !baseAssessmentSubmission?.length ? <p>No Submission for this assessment</p> : (
          baseAssessmentSubmission?.map((item, index) => (
            <SubmissionCard
              key={item?.id || index}
              studentName={`${item?.student?.firstName} ${item?.student?.lastName}`}
              avatarUrl={item?.student?.avatarUrl|| ""}
              status={item.status}
              studentEmail={item?.student?.email}
              score={item?.score}
              totalQuestions={item?.totalQuestions}
              isGraded={item?.status === "GRADED"}
              // state={item?.state === "SUBMITTED" ? "SUBMITTED" : "NOT_SUBMITTED"}
              // studentId={item?.student?.id}
              // setViewSubmissions={setViewSubmissions}
              // submissionId={item?.id}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default SubmissionTable;
