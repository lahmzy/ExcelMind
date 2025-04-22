import { Button } from "@/components/ui/button";
import useAssessmentTimetable from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetable";
import { useAssessmentTimetableStructure } from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetableStructure";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { Calendar2 } from "iconsax-react";
import { Loader } from "lucide-react";
import React from "react";
import ActiveAssessmentTimetable from "./ActiveAssessmentTimetable";
import CreateAssessmentTimetable from "./CreateAssessmentTimetable";

const AssessmentTimetable = () => {
  const { data: assessmentStructure, isLoading } = useAssessmentTimetableStructure();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <Loader className="animate-spin" />
      </div>
    );
  }
  if (!assessmentStructure || assessmentStructure.length === 0) {
    return (
      <div>
        <main className="bg-grey-100 rounded-[20px] min-h-[70vh]">
          <div className="grid place-items-center min-h-[70vh] ">
            <div className="flex flex-col justify-center items-center w-[304px] m-auto">
              <Calendar2 size={24} color="#8999A9" />
              <p className="mt-2 mb-6 text-grey-400">No timetable for assessment yet</p>
              <CreateAssessmentTimetable>
                <Button className="w-full bg-button text-white h-auto p-2.5 rounded-[5px]"> + Create new timetable</Button>
              </CreateAssessmentTimetable>
            </div>
          </div>
        </main>
      </div>
    );
  }
  return <ActiveAssessmentTimetable />;
};

export default AssessmentTimetable;
