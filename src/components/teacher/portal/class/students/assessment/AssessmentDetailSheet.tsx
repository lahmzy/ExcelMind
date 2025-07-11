"use client"

import { assignmentStatus, sujects } from "../../classData";
import SubjectCard from "../SubjectCard";
import AssessmentGuageCard from "./AssessmentGuageCard";
import AssessmentPie from "./AssessmentPie";
import AssignmentTab from "./assignment/AssignmentTab";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Image from "next/image";
import React, { useState } from "react";
import matrix from "../../../../../../../public/images/matrix.png";
import { assignmentsList } from "../../classData";
import josh from "../../../../../../../../public/images/jacobJones.png"
import { ArrowLeft2 } from "iconsax-react";
import { Button } from "@/components/ui/button";
import noteLesson from "../../../../../../../public/images/lessonNote.png"
import StudentDetailHeader from "../StudentDetailHeader";

const tabs = [
  { id: "assignments", label: "Assignments (12)", component: <AssignmentTab /> },
  { id: "tests", label: "Tests (10)", component: <div>Tests</div> },
  { id: "quizzes", label: "Quizzes (05)", component: <div>Quizzes</div> },
  { id: "exam", label: "Exam", component: <div>Exam</div> },
];

const AssessmentDetailSheet = () => {

  const [currentSubject, setCurrentSubject] = useState("F/Mathematics")

  const handleSubjectChange = (item:string) => {
    setCurrentSubject(item)
  }

  return (
    <div className="py-8 px-6 flex flex-col gap-6 overflow-y-scroll default-scroll">
        <StudentDetailHeader avatarUrl="" admissionNumber="ANS/2019/056" fullName="Cameron Williamson" />
      <header className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <AssessmentPie />
          <div className="overview-shadow grow background-white border w-full rounded-[10px] flex gap-2 flex-wrap px-4 py-3">
            {assignmentStatus.map((item, index) => (
              <AssessmentGuageCard key={index} {...item} />
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {sujects.map((item, index) => (
            <SubjectCard subjectName={item} key={index} currentSubject={currentSubject} handleSubjectChange={handleSubjectChange} />
          ))}
        </div>
      </header>

      <main className="bg-background overview-shadow rounded-lg border border-grey-300 mt-4">
        <Accordion className="" type="single" collapsible>
          {assignmentsList.map((weekData, index) => (
            <AccordionItem key={index} value={`week-${index}`}>
              <AccordionTrigger>
                <div className="flex items-start flex-col gap-1 px-4">
                  <p>{weekData.week}</p>
                  <span className="inline-block text-xs text-em-black font-normal">{weekData.subject}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-2">
                <header className="flex items-center gap-2 px-4 ">
                    <Image src={noteLesson} className="size-8" width={32} height={32} alt="lesson-note" />
                    <p className="flex flex-col gap-2">
                        <span className="inline-block font-medium text-xs text-grey-500">Lesson Note</span>
                        <span className="font-medium text-base text-grey-500">Introduction to Biostatistic</span>
                    </p>
                </header>
                {weekData.assignments.map((assignment, i) => (
                  <div
                    key={i}
                    className="p-4 border-b flex justify-between items-center cursor-pointer"
                  >
                    <div className="flex gap-2">
                      <Image src={matrix} alt="matrix" className="w-8 h-8" />
                      <div className="flex flex-col gap-1 whitespace-nowrap">
                        <h3 className="font-medium text-em-black text-xs">{assignment.title}</h3>
                        <p className="text-xs text-em-black font-normal">Due: {assignment.dueDate}</p>
                      </div>
                    </div>
                    <p
                      className={`${
                        assignment.status === "SUBMITTED" ? "text-success-green" : "text-error-red"
                      } text-xs font-medium border-r pr-4 border-r-grey-300`}
                    >
                      {assignment.status}
                    </p>
                    <p
                      className={`${
                        assignment.graded === "Graded" ? "text-primary-blue-300" : "text-warning-yellow"
                      } text-xs font-medium border-r border-r-grey-300 pr-4`}
                    >
                      {assignment.graded}
                    </p>
                    <p className="font-semibold">{assignment.score}</p>
                  </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </main>
    </div>
  );
};

export default AssessmentDetailSheet
