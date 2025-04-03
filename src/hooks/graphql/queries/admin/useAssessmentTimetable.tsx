import { gql, useQuery } from "@apollo/client";
import React from "react";
import { AssessmentTimetableStructureData } from "./useAssessmentTimetableStructure";

interface ResponseData {
  classLevel: {
    classArmName: string;
    className: string;
  };
  date: string;
  endTime: string;
  id: string;
  invigilators: {
    admissionNumber: string;
    assignedClasses: {
      classArmName: string;
      className: string;
    }[];
    avatarUrl: string;
    classArm: {
      classArmName: string;
      className: string;
    };
    classTeacherFor: {
      classArmName: string[];
      className: string[];
    }[];
    fullName: string;
    subjects: {
      description: string;
      id: string;
      subjectName: string;
    }[];
  };
  startTime: string;
  status: string;
  subject: {
    applicableClasses: {
      classArmName: string;
      className: string;
    }[];
    code: string;
    id: string;
    subjectName: string;
    teachers: {
      fullName: string;
    }[];
  };
  timetable: AssessmentTimetableStructureData;
  timetableId: string;
}

interface Response {
  data: ResponseData[];
  message: string;
  status: string;
}

interface QueryResponse {
  getAssessmentTimetable: Response;
}

export const GET_ASSESSMENT_TIMETABLE = gql`
  query GetAssessmentTimetable($filter: GetAssessmentTimetableInput!) {
    getAssessmentTimetable(filter: $filter) {
      data {
        classLevel {
          classArmName
          className
        }
        date
        endTime
        id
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
          subjects {
            code
            description
            id
            isCompulsory
            passMark
            subjectName
          }
          timeZone
        }
        startTime
        status
        subject {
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
        timetable {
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
          numberOfSubjectsPerDay
          startDate
          startTime
          subjectIds
          timeAllocationPerSubject
          useSameScheduleForAllClasses
        }
        timetableId
      }
      message
      status
    }
  }
`;

const useAssessmentTimetable = (filter: {
  assessmentTimetableStructureId: string;
  classArmId?: string;
  classArmIds?: string[];
  classLevelId?: string;
  classLevelIds?: string[];
  teacherId?: string;
}) => {
  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_ASSESSMENT_TIMETABLE, {
    variables: {
      filter: filter,
    },
  });
  return {
    data: data?.getAssessmentTimetable.data,
    message: data?.getAssessmentTimetable.message,
    status: data?.getAssessmentTimetable.status,
    loading,
    error,
    refetch,
  };
};

export default useAssessmentTimetable;
