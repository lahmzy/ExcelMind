import { gql, useQuery } from "@apollo/client";

export interface AssessmentTimetableStructureData {
  assessmentDate: string;
  assessmentType: string;
  assignSubjectTeachersAsInvigilator: boolean;
  autoAssignInvigilators: boolean;
  classIds: string[];
  classes: {
    classArmName: string;
    className: string;
  }[];
  endDate: string;
  endTime: string;
  id: string;
  invigilatorIds: string[];
  invigilators: {
    assignedClasses: {
      classArmName: string;
      className: string;
    }[];
    classArm: {
      classArmName: string;
      className: string;
    };
    classLevel: {
      classArmName: string;
      className: string;
    };
    classTeacherFor: {
      classArmName: string;
      className: string;
    }[];
    fullName: string;
  }[];
  numberOfSubjectsPerDay: number;
  startDate: string;
  startTime: string;
  subjectIds: string[];
  subjects: {
    applicableClasses: {
      classArmName: string;
      className: string;
    }[];
    code: string;
    description: string;
    id: string;
    isCompulsory: boolean;
    passMark: number;
    subjectName: string;
    teachers: {
      fullName: string;
    }[];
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
        classIds
        classes {
          classArmName
          className
        }
        endDate
        endTime
        id
        invigilatorIds
        invigilators {
          admissionNumber
          assignedClasses {
            classArmName
            className
          }
          avatarUrl
          classArm {
            classArmName
            className
          }
          classLevel {
            classArmName
            className
          }
          classTeacherFor {
            classArmName
            className
          }
          country
          firstName
          fullName
          isHRComplete
          lastName
          phoneNumber
          state
          timeZone
        }
        numberOfSubjectsPerDay
        startDate
        startTime
        subjectIds
        subjects {
          applicableClasses {
            classArmName
            className
          }
          code
          description
          id
          isCompulsory
          passMark
          subjectName
          teachers {
            admissionNumber
            avatarUrl
            country
            firstName
            fullName
            isHRComplete
            lastName
            phoneNumber
            state
            timeZone
          }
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
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_ASSESSMENT_TIMETABLE_STRUCTURE);
  return {
    data: data?.admin_getAssessmentTimetableStructures.data || [],
    status: data?.admin_getAssessmentTimetableStructures.status,
    message: data?.admin_getAssessmentTimetableStructures.message,
    isLoading: loading,
    error,
    refetch,
  };
};
