import { gql, useQuery } from "@apollo/client";
import React from "react";

export interface Student {
  avatarUrl: string;
  classLevel: {
    className: string;
  };
  id: string;
  firstName: string;
  fullName: string;
  lastName: string;
}

interface StudentsResponse {
  data: Student[];
  message: string;
  status: string;
}

interface GetSchoolEventsResponse {
  getStudents: StudentsResponse;
}

export const GET_STUDENTS = gql`
  query GetStudents($filters: StudentFilterInput) {
    getStudents(filters: $filters) {
      data {
        avatarUrl
        classLevel {
          className
        }
        id
        firstName
        fullName
        lastName
      }
      message
      status
    }
  }
`;
export function useStudents(options?: { classLevelIds: string[] }) {
  const { data, loading, error, refetch } = useQuery<GetSchoolEventsResponse>(GET_STUDENTS, {
    variables: {
      filters: {
        classLevelIds: options?.classLevelIds || [],
      },
    },
  });

  return {
    loading,
    refetch,
    error,
    data: data?.getStudents.data ?? [],
    message: data?.getStudents.message,
    status: data?.getStudents.status,
  };
}
