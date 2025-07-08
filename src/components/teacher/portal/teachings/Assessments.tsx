"use client";

import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Add } from "iconsax-react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { AssessmentType } from "@/types/assessment";
import AssessmentWrapper from "./AssessmentWrapper";
import GenericAssessmentDisplay from "./GenericAssessmentDisplay";
import { useAssessmentActionStore } from "@/store/teacher-assessment-store";

interface AssessmentsProps {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}

const Assessments: React.FC<AssessmentsProps> = ({ viewSubmissions, setViewSubmissions }) => {

  const { activeAssessmentTab,setActiveAssessmentTab} = useAssessmentActionStore();

  const params = useParams();
  const classId = params.classId as string;
  const subjectId = params.subjectId as string;

  const assessmentTabs = [
    {
      id: "assignments",
      label: "Assignments",
      assessmentType: AssessmentType.ASSIGNMENT,
      createLink: `/teacher/teachings/${classId}/${subjectId}/create-assignment`,
      createLabel: "Create New Assignment"
    },
    {
      id: "tests",
      label: "Tests", 
      assessmentType: AssessmentType.TEST,
      createLink: `/teacher/teachings/${classId}/${subjectId}/create-test`,
      createLabel: "Create New Test"
    },
    {
      id: "quizzes",
      label: "Quizzes",
      assessmentType: AssessmentType.QUIZ,
      createLink: `/teacher/teachings/${classId}/${subjectId}/create-quiz`,
      createLabel: "Create New Quiz"
    },
    {
      id: "exam",
      label: "Exam",
      assessmentType: AssessmentType.EXAM,
      createLink: `/teacher/teachings/${classId}/${subjectId}/create-exam`,
      createLabel: "Create New Exam"
    },
    // {
    //   id: "ca",
    //   label: "CA", 
    //   assessmentType: AssessmentType.CA,
    //   createLink: `/teacher/teachings/${classId}/${subjectId}/create-ca`,
    //   createLabel: "Create New CA"
    // },
    {
      id: "draft",
      label: "Draft",
      assessmentType: null,
      createLink: "",
      createLabel: ""
    }
  ];

  const currentTab = assessmentTabs.find(tab => tab.id === activeAssessmentTab);

  const searchParams = useSearchParams()
  const tabToShowAfterCreateAssessment = searchParams.get("subtab") || ""

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <div></div>
        {currentTab && currentTab.createLink && (
          <Link href={currentTab.createLink}>
            <Button className="font-medium text-base text-white bg-primary-blue-300 rounded-[5px] py-[14px] px-4">
              <Add size={20} color="#FFF" />
              <span>{currentTab.createLabel}</span>
            </Button>
          </Link>
        )}
      </div>

      <Tabs value={activeAssessmentTab || tabToShowAfterCreateAssessment} onValueChange={setActiveAssessmentTab} className="w-full">
        <TabsList className="border-b w-full flex justify-start gap-5 bg-background rounded-t-lg rounded-none h-auto px-4">
          {assessmentTabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="data-[state=active]:border-b-2 data-[state=active]:border-em-black data-[state=active]:shadow-none py-3 my-0
              rounded-none px-4 data-[state=active]:text-em-black
              data-[state=active]:bg-transparent hover:text-blue-600 font-medium text-grey-400 text-xs rounded-t-lg transition-colors"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {assessmentTabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className="px-0">
            {tab.id === "draft" ? (
              // For draft tab, show all draft assessments
              <GenericAssessmentDisplay
                assessmentType={AssessmentType.ASSIGNMENT} // We'll show all types of drafts
                classId={classId}
                subjectId={subjectId}
                viewSubmissions={viewSubmissions}
                setViewSubmissions={setViewSubmissions}
                additionalFilters={{
                  isDraft: true,
                }}
                showAsDrafts={true}
              />
            ) : tab.assessmentType ? (
              // For regular assessment tabs, show only published assessments without draft tab
              <GenericAssessmentDisplay
                assessmentType={tab.assessmentType}
                classId={classId}
                subjectId={subjectId}
                viewSubmissions={viewSubmissions}
                setViewSubmissions={setViewSubmissions}
                additionalFilters={{
                  isDraft: false,
                }}
              />
            ) : null}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default Assessments;