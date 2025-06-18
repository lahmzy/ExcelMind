
import React from "react";
import { AssessmentType } from "@/types/assessment";
import GenericAssessmentDisplay from "./GenericAssessmentDisplay";
import Submission from "./Submission";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useParams } from "next/navigation";
import { useAssessmentActionStore } from "@/store/teacher-assessment-store";
import ReviewAssessment from "./ReviewAssessment";
import GradeAssessment from "./GradeAssessment";

interface AssessmentWrapperProps {
  assessmentType: AssessmentType;
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
  showDraftsTab?: boolean; // Whether to show the drafts tab
}

/**
 * A wrapper component for displaying assessments of any type (Assignment, Quiz, Test, etc.)
 * Handles both regular assessments and drafts with tabs if needed
 */
const AssessmentWrapper: React.FC<AssessmentWrapperProps> = ({
  assessmentType,
  viewSubmissions,
  setViewSubmissions,
  showDraftsTab = true, // By default, show drafts tab
}) => {
  const params = useParams<{ classId: string; subjectId: string }>();
  const classId = params.classId;
  const subjectId = params.subjectId;
  const {assessmentAction} = useAssessmentActionStore()

  // Create tabs for assessments and drafts (if enabled)
  const tabs = [
    {
      id: "published",
      label: assessmentType === AssessmentType.ASSIGNMENT ? "Assignments" : 
             assessmentType === AssessmentType.QUIZ ? "Quizzes" :
             assessmentType === AssessmentType.TEST ? "Tests" :
             assessmentType === AssessmentType.EXAM ? "Exams" :  assessmentType === AssessmentType.CA ? "CA" :"Assessments",
      component: (
        <GenericAssessmentDisplay
          assessmentType={assessmentType}
          classId={classId}
          subjectId={subjectId}
          viewSubmissions={viewSubmissions}
          setViewSubmissions={setViewSubmissions}
          additionalFilters={{
            isDraft: false, // Non-draft assessments
          }}
        />
      ),
    },
  ];

  // Add drafts tab if enabled
  if (showDraftsTab) {
    tabs.push({
      id: "drafts",
      label: "Drafts",
      component: (
        <GenericAssessmentDisplay
          assessmentType={assessmentType}
          classId={classId}
          subjectId={subjectId}
          viewSubmissions={viewSubmissions}
          setViewSubmissions={setViewSubmissions}
          additionalFilters={{
            isDraft: true, // Draft assessments only
          }}
          showAsDrafts={true} // Custom UI for drafts
        />
      ),
    });
  }

  return (
    <main className={`pb-12 rounded-lg px-1 ${viewSubmissions ? "max-w-[1000px]" : ""}`}>
      {!viewSubmissions && !assessmentAction && (
        <Tabs className="w-full" defaultValue="published">
          <TabsList className="border-b w-full flex justify-start gap-5 bg-background rounded-t-lg rounded-none h-auto px-4">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-2 data-[state=active]:border-em-black data-[state=active]:shadow-none py-3 my-0
              rounded-none px-4 data-[state=active]:text-em-black
              data-[state=active]:bg-transparent hover:text-blue-600 font-meidum text-grey-400 text-xs rounded-t-lg transition-colors"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="px-4">
              <div className="">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      )}

      {viewSubmissions && <Submission assessmentType={assessmentType} viewSubmissions={viewSubmissions} setViewSubmissions={setViewSubmissions} />}

      {!viewSubmissions && assessmentAction === "Review" ? <ReviewAssessment assessmentType={assessmentType}  /> : assessmentAction === "Grade" ? <ReviewAssessment assessmentType={assessmentType} /> : null }
    </main>
  );
};

export default AssessmentWrapper;
