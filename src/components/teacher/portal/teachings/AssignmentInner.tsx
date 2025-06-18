import React from "react";
import PastAssignmentCard from "./PastAssignmentCard";
import ScheduledAssignmentCard from "./ScheduledAssignmentCard";
import UpcomingAssignmentCard from "./UpcomingAssignmentCard";
import { AssessmentType } from "@/types/assessment";
import { useTeacherGetAssessmentsByType } from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentsByType";
import { useParams } from "next/navigation";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

const AssignmentInner = ({
  viewSubmissions,
  setViewSubmissions,
}: {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const params = useParams<{ classId: string, subjectId: string }>();
  const classId = params.classId;
  const subjectId = params.subjectId;
  
  // Fetch assignments data from the GraphQL API
  const { 
    scheduled, 
    upcoming, 
    past, 
    isLoading, 
    error 
  } = useTeacherGetAssessmentsByType(
    AssessmentType.ASSIGNMENT,
    classId ? [classId] : undefined,
    { subjectId: subjectId }
  );

  // Format date function
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), "dd MMM, yyyy, hh:mma");
    } catch (e) {
      return dateString;
    }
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
        Error loading assignments. Please try again later.
      </div>
    );
  }

  return (
    <>
      <div className="w-full flex flex-col gap-4 py-4">
        {isLoading ? (
          // Loading state
          <LoadingSkeleton />
        ) : (
          <>
            {/* Scheduled assignments section */}
            {scheduled.length > 0 && (
              <div className="flex flex-col gap-2">
                <h2 className="text-lg font-bold pb-2">Schedule assignment</h2>
                <div className="flex flex-col gap-2">
                  {scheduled.map((assignment) => (
                    <ScheduledAssignmentCard
                      key={assignment.id}
                      title={assignment.name}
                      points={assignment.points}
                      status={assignment.mode}
                      publishDate={formatDate(assignment.dueDate)}
                      dueDate={formatDate(assignment.dueDate)}
                      assignedCount={assignment.applicableClasses.reduce(
                        (acc, cls) => acc + cls.classArms.length,
                        0
                      )}
                      setViewSubmissions={setViewSubmissions}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Upcoming assignments section */}
            {upcoming.length > 0 && (
              <div className="flex flex-col gap-2">
                <h2 className="text-lg font-bold pb-2">Upcoming assignments</h2>
                <div className="flex flex-col gap-2">
                  {upcoming.map((assignment) => (
                    <UpcomingAssignmentCard
                      key={assignment.id}
                      title={assignment.name}
                      points={assignment.points}
                      assessmentId=""
                      status={assignment.mode}
                      dueDate={formatDate(assignment.dueDate)}
                      assignedCount={assignment.applicableClasses.reduce(
                        (acc, cls) => acc + cls.classArms.length,
                        0
                      )}
                      setViewSubmissions={setViewSubmissions}
                      // These values would ideally come from additional API data
                      // For now, using placeholders based on assigned count
                      submissionCount={Math.floor(assignment.applicableClasses.reduce(
                        (acc, cls) => acc + cls.classArms.length,
                        0
                      ) * 0.8)} // Example: 80% of assigned have submitted
                      gradedCount={Math.floor(assignment.applicableClasses.reduce(
                        (acc, cls) => acc + cls.classArms.length,
                        0
                      ) * 0.5)} // Example: 50% of assigned have been graded
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Past assignments section */}
            {past.length > 0 && (
              <div className="flex flex-col gap-2">
                <h2 className="text-lg font-bold pb-2">Past assignments</h2>
                <div className="flex flex-col gap-2">
                  {past.map((assignment) => (
                    <PastAssignmentCard
                      key={assignment.id}
                      title={assignment.name}
                      points={assignment.points}
                      status={assignment.mode}
                      dueDate={formatDate(assignment.dueDate)}
                      assignedCount={assignment.applicableClasses.reduce(
                        (acc, cls) => acc + cls.classArms.length,
                        0
                      )}
                      // These values would ideally come from additional API data
                      submissionCount={Math.floor(assignment.applicableClasses.reduce(
                        (acc, cls) => acc + cls.classArms.length,
                        0
                      ) * 0.9)} // Example: 90% of assigned have submitted for past assignments
                      gradedCount={Math.floor(assignment.applicableClasses.reduce(
                        (acc, cls) => acc + cls.classArms.length,
                        0
                      ) * 0.8)} // Example: 80% of assigned have been graded
                      viewSubmissions={viewSubmissions}
                      setViewSubmissions={setViewSubmissions}
                      assessmentId=""
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Empty state */}
            {scheduled.length === 0 && upcoming.length === 0 && past.length === 0 && (
              <div className="p-8 text-center text-gray-500 border border-gray-200 rounded-lg">
                No assignments found. Create assignments for this class to get started.
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default AssignmentInner;
