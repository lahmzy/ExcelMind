import { gql, useQuery } from "@apollo/client";
import React from "react";
import { AssessmentTimetableStructureData } from "./useAssessmentTimetableStructure";

export interface ResponseData {
  classId: string;
  className: string;
  timetable: {
    classId: string;
    className: string;
    subjects: {
      assessmentEndDate: string;
      assessmentStartDate: string;
      assessmentType: string;
      assessmentTypeId: string;
      date: string;
      endTime: string;
      formattedDate: string;
      formattedTime: string;
      invigilators: {
        id: string;
        name: string;
      }[];
      startTime: string;
      status: string;
      subjectId: string;
      subjectName: string;
      timetableId: string;
    }[];
  };
}

export interface AssessmentTimetableResponse {
  data: { items: ResponseData[] };
  message: string;
  status: string;
}

interface QueryResponse {
  admin_getAssessmentTimetable: AssessmentTimetableResponse;
}

export const GET_ASSESSMENT_TIMETABLE = gql`
  query Admin_getAssessmentTimetable($filter: GetAssessmentTimetableInput!) {
    admin_getAssessmentTimetable(filter: $filter) {
      data {
        items {
          classId
          className
          timetable {
            classId
            className
            subjects {
              date
              endTime
              formattedDate
              formattedTime
              invigilators {
                id
                name
              }
              startTime
              status
              subjectId
              subjectName
              timetableId
            }
          }
        }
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
    fetchPolicy: "network-only",
  });
  return {
    data: data?.admin_getAssessmentTimetable?.data?.items,
    message: data?.admin_getAssessmentTimetable.message,
    status: data?.admin_getAssessmentTimetable.status,
    loading,
    error,
    refetch,
  };
};

export default useAssessmentTimetable;
