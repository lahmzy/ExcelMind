"use client";
import { gql, useQuery } from "@apollo/client";

const QUERY = gql`
  query Student_getCurriculumByFilters($filters: GetCurriculumByFiltersInput!) {
    student_getCurriculumByFilters(filters: $filters) {
      data {
        academicSession {
          endDate
          id
          sessionYear
          startDate
        }
        approvedAt
        approvedBy {
          avatarUrl
          email
          fullName
          id
        }
        classLevel
        comments {
          comment
          createdAt
          isAdminComment
          updatedAt
          user {
            avatarUrl
            email
            fullName
            id
          }
        }
        createdBy {
          avatarUrl
          email
          fullName
          id
        }
        created_at
        description
        id
        resources {
          description
          fileName
          fileSize
          fileType
          title
          type
          url
        }
        status
        subject {
          code
          description
          id
          subjectName
        }
        title
        updated_at
      }
      message
      status
    }
  }
`;

export interface CurriculumData {
  academicSession: {
    endDate: string;
    id: string;
    sessionYear: string;
    startDate: string;
  };
  approvedAt: string;
  approvedBy: {
    avatarUrl: string;
    email: string;
    fullName: string;
    id: string;
  };
  classLevel: string;
  comments: {
    comment: string;
    createdAt: string;
    isAdminComment: string;
    updatedAt: string;
    user: {
      avatarUrl: string;
      email: string;
      fullName: string;
      id: string;
    };
  }[];
  createdBy: {
    avatarUrl: string;
    email: string;
    fullName: string;
    id: string;
  };
  created_at: string;
  description: string;
  id: string;
  resources: {
    description: string;
    fileName: string;
    fileSize: string;
    fileType: string;
    title: string;
    type: string;
    url: string;
  }[];
  status: string;
  subject: {
    code: string;
    description: string;
    id: string;
    subjectName: string;
  };
  title: string;
  updated_at: string;
}

interface StudentCurriculum {
  data: CurriculumData[];
  message: string;
  status: string;
}

interface GetCurriculumFilter {
  student_getCurriculumByFilters: StudentCurriculum;
}
export const useStudentClassCurriculum = (filters: {
  academicSessionId?: string;
  subjectId?: string;
  teacherId?: string;
  termId?: string;
  type?: "SCHEME_OF_WORK" | "CURRICULUM";
}) => {
  console.log({ filters });
  const { data, loading, error, refetch } = useQuery<GetCurriculumFilter>(QUERY, {
    variables: {
      filters: { ...filters },
    },
  });
  return {
    data: data?.student_getCurriculumByFilters.data,
    message: data?.student_getCurriculumByFilters?.message,
    status: data?.student_getCurriculumByFilters?.status,
    isLoading: loading,
    error,
    refetch,
  };
};
