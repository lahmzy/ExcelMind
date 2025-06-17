import React, { useState } from "react";
import { AssessmentType } from "@/types/assessment";
import { useTeacherGetAssessmentsByType } from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentsByType";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import PastAssignmentCard from "./PastAssignmentCard";
import ScheduledAssignmentCard from "./ScheduledAssignmentCard";
import UpcomingAssignmentCard from "./UpcomingAssignmentCard";
import DraftAssignmentCard from "./DraftAssignmentCard";
import { SearchNormal } from "iconsax-react";

interface GenericAssessmentDisplayProps {
  assessmentType: AssessmentType;
  classId?: string;
  subjectId?: string;
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
  additionalFilters?: Record<string, any>;
  showAsDrafts?: boolean; // Whether to show as drafts (changes the UI)
}

/**
 * A generic component for displaying assessments of any type (Assignment, Quiz, Test, etc.)
 * Reuses existing card components but dynamically fetches data based on assessment type
 */
const GenericAssessmentDisplay: React.FC<GenericAssessmentDisplayProps> = ({
  assessmentType,
  classId,
  subjectId,
  viewSubmissions,
  setViewSubmissions,
  additionalFilters = {},
  showAsDrafts = false,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Fetch assessments data from the GraphQL API for the specific assessment type
  const { 
    scheduled,
    upcoming,
    past,
    allAssessments,
    isLoading,
    error
  } = useTeacherGetAssessmentsByType(
    assessmentType,
    classId ? [classId] : undefined,
    { 
      subjectId,
      ...additionalFilters
    }
  );

  // Format date function
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "dd MMM, yyyy, hh:mma");
    } catch (e) {
      return dateString;
    }
  };

  // Get the human-readable assessment type name
  const getAssessmentTypeName = () => {
    switch (assessmentType) {
      case AssessmentType.ASSIGNMENT:
        return "assignment";
      case AssessmentType.QUIZ:
        return "quiz";
      case AssessmentType.TEST:
        return "test";
      case AssessmentType.CA:
        return "continuous assessment";
      case AssessmentType.EXAM:
        return "exam";
      default:
        return "assessment";
    }
  };

  // Filter assessments by search term
  const filterBySearchTerm = (assessments: any[]) => {
    if (!searchTerm) return assessments;
    return assessments.filter((assessment) => assessment.name.toLowerCase().includes(searchTerm.toLowerCase()));
  };

  // Helper function to safely get the assigned student count
  const getAssignedCount = (assessment: any) => {
    // If assigneeIds is available, use its length
    if (assessment.assigneeIds && Array.isArray(assessment.assigneeIds)) {
      return assessment.assigneeIds.length;
    }
    
    // Fallback to the class arms count calculation if assigneeIds is not available
    return assessment.applicableClasses?.reduce(
      (acc: number, cls: any) => acc + (cls.classArms?.length || 0),
      0
    ) || 0;
  };

  // Get the submission count from the actual submissions data
  const getSubmissionCount = (assessment: any) => {
    // If submissions array is available, use its length
    if (assessment.submissions && Array.isArray(assessment.submissions)) {
      return assessment.submissions.length;
    }
    
    // Return zero if submissions data is not available
    return 0;
  };

  const getGradedCount = (assessment: any) => {
    // If submissions array is available, use its length
    if (assessment.submissions && Array.isArray(assessment.submissions)) {
      return assessment.submissions.length;
    }

    // Return zero if submissions data is not available
    return 0;
  };

  // Loading skeleton component
  const LoadingSkeleton = () => (
    <div className="flex flex-col gap-2 animate-pulse">
      <div className="h-6 w-1/3 bg-gray-200 rounded mb-2"></div>
      <div className="h-24 bg-gray-200 rounded mb-4"></div>
      <div className="h-24 bg-gray-200 rounded"></div>
    </div>
  );

  // Error component
  if (error) {
    return (
      <div className="p-4 border border-red-200 rounded-lg bg-red-50 text-red-600">
        Error loading {getAssessmentTypeName()}s. Please try again later.
      </div>
    );
  }

  // Special UI for drafts
  if (showAsDrafts) {
    const filteredAssessments = filterBySearchTerm(allAssessments);
    
    return (
      <div className="w-full flex flex-col gap-4 py-4">
        {isLoading ? (
          <LoadingSkeleton />
        ) : (
          <div className="flex flex-col gap-4">
            {/* Search bar for drafts */}
            <div className="flex items-center gap-2">
              <div className="flex flex-1 items-center w-full border border-gray-200 rounded-md px-3 py-2">
                <SearchNormal size={18} color="#8999A9" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
                />
              </div>
            </div>
            
            {filteredAssessments.length > 0 ? (
              <>
                <h2 className="text-lg font-bold">Drafts</h2>
                {filteredAssessments.map((assessment) => (
                  <DraftAssignmentCard
                    key={assessment.id}
                    title={assessment.name}
                    points={assessment.points}
                    status={assessment.mode}
                  />
                ))}
              </>
            ) : (
              <div className="p-8 text-center text-gray-500 border border-gray-200 rounded-lg">
                No draft {getAssessmentTypeName()}s found.
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Standard UI for regular assessments
  return (
    <div className="w-full flex flex-col gap-4 py-4">
      {isLoading ? (
        // Loading state
        <LoadingSkeleton />
      ) : (
        <>
          {/* Scheduled assessments section */}
          {scheduled.length > 0 && (
            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-bold pb-2">Schedule {getAssessmentTypeName()}s</h2>
              <div className="flex flex-col gap-2">
                {scheduled.map((assessment) => (
                  <ScheduledAssignmentCard
                    key={assessment.id}
                    title={assessment.name}
                    points={assessment.points}
                    status={assessment.mode}
                    publishDate={formatDate(assessment.dueDate)}
                    dueDate={formatDate(assessment.dueDate)}
                    assignedCount={getAssignedCount(assessment)}
                    setViewSubmissions={setViewSubmissions}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming assessments section */}
          {upcoming.length > 0 && (
            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-bold pb-2">Upcoming {getAssessmentTypeName()}s</h2>
              <div className="flex flex-col gap-2">
                {upcoming.map((assessment) => (
                  <UpcomingAssignmentCard
                    key={assessment.id}
                    title={assessment.name}
                    points={assessment.points}
                    status={assessment.mode}
                    dueDate={formatDate(assessment.dueDate)}
                    assignedCount={getAssignedCount(assessment)}
                    submissionCount={getSubmissionCount(assessment)}
                    gradedCount={getGradedCount(assessment)}
                    setViewSubmissions={setViewSubmissions}
                    assessmentId={assessment?.id}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Past assessments section */}
          {past.length > 0 && (
            <div className="flex flex-col gap-2">
              <h2 className="text-lg font-bold pb-2">Past {getAssessmentTypeName()}s</h2>
              <div className="flex flex-col gap-2">
                {past.map((assessment) => (
                  <PastAssignmentCard
                    key={assessment.id}
                    title={assessment.name}
                    points={assessment.points}
                    status={assessment.mode}
                    dueDate={formatDate(assessment.dueDate)}
                    assignedCount={getAssignedCount(assessment)}
                    submissionCount={getSubmissionCount(assessment)}
                    gradedCount={getGradedCount(assessment)}
                    viewSubmissions={viewSubmissions}
                    setViewSubmissions={setViewSubmissions}
                    assessmentId={assessment?.id}

                  />
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {scheduled.length === 0 && upcoming.length === 0 && past.length === 0 && (
            <div className="p-8 text-center text-gray-500 border border-gray-200 rounded-lg">
              No {getAssessmentTypeName()}s found. Create {getAssessmentTypeName()}s for this class to get started.
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GenericAssessmentDisplay;
