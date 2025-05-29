import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import { AssessmentType } from "@/types/assessment";
import GenericAssessmentDisplay from "./GenericAssessmentDisplay";
import Submission from "./Submission";
import { useParams } from "next/navigation";

const Assignment = ({
  viewSubmissions,
  setViewSubmissions,
}: {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const params = useParams<{ classId: string, subjectId: string }>();
  const classId = params.classId;
  const subjectId = params.subjectId;

  const tabs = [
    {
      id: "assignments",
      label: "Assignments",
      component: (
        <GenericAssessmentDisplay 
          assessmentType={AssessmentType.ASSIGNMENT}
          classId={classId}
          subjectId={subjectId}
          viewSubmissions={viewSubmissions}
          setViewSubmissions={setViewSubmissions}
          additionalFilters={{
            isDraft: false  // Non-draft assignments
          }}
        />
      ),
    },
    { 
      id: "drafts", 
      label: "Drafts", 
      component: (
        <GenericAssessmentDisplay 
          assessmentType={AssessmentType.ASSIGNMENT}
          classId={classId}
          subjectId={subjectId}
          viewSubmissions={viewSubmissions}
          setViewSubmissions={setViewSubmissions}
          additionalFilters={{
            isDraft: true  // Draft assignments only
          }}
          showAsDrafts={true} // Additional prop to customize the UI for drafts
        />
      ),
    },
  ];
  
  return (
    <main className={`pb-12 bg-background rounded-lg px-1 ${viewSubmissions ? "max-w-[1000px]" : ""}`}>
      {!viewSubmissions && (
        <Tabs className="w-full" defaultValue="assignments">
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

      {viewSubmissions && <Submission viewSubmissions={viewSubmissions} setViewSubmissions={setViewSubmissions} />}
    </main>
  );
};

export default Assignment;
