import { gql, useQuery } from "@apollo/client";

export interface AssessmentTimetableStructureData {
  assessmentDate: string;
  assessmentType: string;
  assignSubjectTeachersAsInvigilator: boolean;
  autoAssignInvigilators: boolean;
  classes: {
    classArmName: string;
    className: string;
  }[];
  endDate: string;
  endTime: string;
  id: string;
  invigilators: {
    fullName: string;
  }[];
  numberOfSubjectsPerDay: number;
  organizationId: string;
  startDate: string;
  startTime: string;
  subjects: {
    id: string;
    subjectName: string;
  }[];
  timeAllocationPerSubject: string;
  useSameScheduleForAllClasses: boolean;
}

interface Response {
  data: AssessmentTimetableStructureData[];
  message: string;
  status: string;
}

interface QueryResponse {
  admin_getAssessmentTimetableStructures: Response;
}

export const GET_ASSESSMENT_TIMETABLE_STRUCTURE = gql`
  query Admin_getAssessmentTimetableStructures {
    admin_getAssessmentTimetableStructures {
      data {
        assessmentDate
        assessmentType
        assignSubjectTeachersAsInvigilator
        autoAssignInvigilators
        classes {
          classArmName
          className
        }
        endDate
        endTime
        id
        invigilators {
          firstName
          fullName
          id
          lastName
        }
        numberOfSubjectsPerDay
        organizationId
        startDate
        startTime
        subjects {
          id
          subjectName
        }
        timeAllocationPerSubject
        useSameScheduleForAllClasses
      }
      message
      status
    }
  }
`;

export const useAssessmentTimetableStructure = () => {
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_ASSESSMENT_TIMETABLE_STRUCTURE, {
    fetchPolicy: "network-only",
  });
  return {
    data: data?.admin_getAssessmentTimetableStructures.data || [],
    status: data?.admin_getAssessmentTimetableStructures.status,
    message: data?.admin_getAssessmentTimetableStructures.message,
    isLoading: loading,
    error,
    refetch,
  };
};
