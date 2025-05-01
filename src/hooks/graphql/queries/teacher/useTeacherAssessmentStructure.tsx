import { gql, useQuery } from "@apollo/client";

export interface Data {
  assessmentDate: string;
  assessmentStructure: {
    assessmentType: string;
    id: string;
  };
  assessmentType: string;
  assignSubjectTeachersAsInvigilator: string;
  autoAssignInvigilators: boolean;
  classes: {
    classArmName: string;
    className: string;
  }[];
  endDate: string;
  endTime: string;
  id: string;
  invigilators: {
    firstName: string;
    fullName: string;
    id: string;
    lastName: string;
  };
  numberOfSubjectsPerDay: number;
  organizationId: string;
  startDate: string;
  startTime: string;
  subjects: {
    id: string;
    subjectName: string;
  }[];
  timeAllocationPerSubject: string;
  useSameScheduleForAllClasses: string;
}

interface Result {
  data: Data[];
  status: string;
  message: string;
}

interface IResponse {
  teacher_getAssessmentTimetableStructure: Result;
}

export const TEACHER_GET_ASSESSMENT_STRUCTURE = gql`
  query Teacher_getAssessmentTimetableStructure {
    teacher_getAssessmentTimetableStructure {
      data {
        assessmentDate
        assessmentStructure {
          assessmentType
          id
        }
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

const useTeacherAssessmentStructure = () => {
  const { data, loading, refetch } = useQuery<IResponse>(TEACHER_GET_ASSESSMENT_STRUCTURE);

  return {
    data: data?.teacher_getAssessmentTimetableStructure.data,
    refetch,
    loading,
    status: data?.teacher_getAssessmentTimetableStructure.status,
    message: data?.teacher_getAssessmentTimetableStructure.message,
  };
};

export default useTeacherAssessmentStructure;
