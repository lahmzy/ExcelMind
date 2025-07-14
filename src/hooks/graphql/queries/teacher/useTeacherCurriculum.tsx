import { gql, useQuery } from "@apollo/client";

export const GET_TEACHER_CURRICULUM = gql`
  query Teacher_getCurriculumByFilters($filters: GetCurriculumByFiltersInput!) {
    teacher_getCurriculumByFilters(filters: $filters) {
      data {
        academicSession {
          endDate
          id
          sessionYear
          startDate
        }
        approvalOrRejectionFeedback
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
        fileSize
        fileType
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

export interface Curriculum {
  academicSession: {
    endDate: string;
    id: string;
    sessionYear: string;
    startDate: string;
  };
  approvalOrRejectionFeedback: string;
  approvedAt: string | null;
  approvedBy: {
    avatarUrl: string;
    email: string;
    fullName: string;
    id: string;
  } | null;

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
  } | null;

  created_at: string;
  description: string;
  id: string;
  resources: {
    description: string;
    fileName: string;
    fileSize: number;
    fileType: string;
    title: string;
    type: "LINK" | "FILE";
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

interface CurriculumResponse {
  data: Curriculum[];
  message: string;
  status: string;
}

interface TeacherCurriculum {
  teacher_getCurriculumByFilters: CurriculumResponse;
}
export const useTeacherCurriculum = (filters?: { teacherId?: string; subjectId?: string }) => {
  const { data, loading, error, refetch } = useQuery<TeacherCurriculum>(GET_TEACHER_CURRICULUM, {
    variables: {
      filters: filters || {},
    },
  });

  return {
    data: data?.teacher_getCurriculumByFilters?.data || [],
    message: data?.teacher_getCurriculumByFilters?.message || "",
    status: data?.teacher_getCurriculumByFilters?.status,
    error: error,
    isLoading: loading,
    refetch,
  };
};
