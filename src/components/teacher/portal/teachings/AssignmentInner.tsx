import React from "react";
import PastAssignmentCard from "./PastAssignmentCard";
import ScheduledAssignmentCard from "./ScheduledAssignmentCard";
import Submission from "./Submission";
import UpcomingAssignmentCard from "./UpcomingAssignmentCard";

const AssignmentInner = ({
  viewSubmissions,
  setViewSubmissions,
}: {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  return (
    <>
      <div className="w-full flex flex-col gap-4 py-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-bold pb-2">Schedule assignment</h2>

          <div className="flex flex-col gap-2">
            {/* here */}

            <ScheduledAssignmentCard
              title="Opium and Analgesic"
              points={30}
              status="OPEN"
              publishDate="10 Nov, 2024, 11:59PM"
              dueDate="10 Nov, 2024, 11:59PM"
              assignedCount={14}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-bold pb-2">Upcoming assignments</h2>

          <div className="flex flex-col gap-2">
            {/* here */}

            <UpcomingAssignmentCard
              title="Opium and Analgesic"
              points={30}
              status="OPEN"
              dueDate="10 Nov, 2024, 11:59PM"
              assignedCount={14}
              submissionCount={14}
              gradedCount={14}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-bold pb-2">Past assignments</h2>

          <div className="flex flex-col gap-2">
            {/* here */}

            <PastAssignmentCard
              title="Opium and Analgesic"
              points={30}
              status="CLOSED"
              dueDate="10 Nov, 2024, 11:59PM"
              assignedCount={14}
              submissionCount={14}
              gradedCount={14}
              viewSubmissions={viewSubmissions}
              setViewSubmissions={setViewSubmissions}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default AssignmentInner;
