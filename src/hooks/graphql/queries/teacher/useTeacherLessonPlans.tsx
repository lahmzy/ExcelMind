import { gql, useQuery } from "@apollo/client";

export const GET_TEACHER_LESSON_PLANS = gql`
  query Teacher_getLessonPlanByFilters($filters: GetLessonPlanByFiltersInput!) {
    teacher_getLessonPlanByFilters(filters: $filters) {
      data {
        approvedAt
        approvalOrRejectionFeedback
        approvedBy {
          avatarUrl
          email
          fullName
          id
        }
        class {
          classArmName
          className
          id
        }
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
        curriculum {
          description
          id
          title
        }
        fileName
        fileSize
        fileType
        fileUrl
        id
        instructionalMaterials {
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
        term {
          endDate
          id
          startDate
          termName
        }
        title
        updated_at
        weekNumber
      }
      message
      status
    }
  }
`;

export interface LessonPlanData {
  approvalOrRejectionFeedback:string;
  approvedAt: string;
  approvedBy: {
    avatarUrl: string;
    email: string;
    fullName: string;
    id: string;
  };
  class: {
    classArmName: string;
    className: string;
    id: string;
  };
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
  curriculum: {
    description: string;
    id: string;
    title: string;
  };
  evaluationMethods: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  fileUrl: string;
  id: string;
  instructionalMaterials: {
    description: string;
    fileName: string;
    fileSize: number;
    fileType: string;
    title: string;
    type: string;
    url: string;
  };
  objectives: string;
  status: string;
  subject: {
    code: string;
    description: string;
    id: string;
    subjectName: string;
  };
  term: {
    endDate: string;
    id: string;
    startDate: string;
    termName: string;
  };
  title: string;
  updated_at: string;
  weekNumber: number;
}

interface Result {
  data: LessonPlanData[];
  message: string;
  status: string;
}

interface TeacherLessonPlan {
  teacher_getLessonPlanByFilters: Result;
}

export const useTeacherLessonPlans = (filters?: { teacherId?: string; subjectId?: string }) => {
  const { data, loading, error, refetch } = useQuery<TeacherLessonPlan>(GET_TEACHER_LESSON_PLANS, {
    variables: {
      filters: filters || {},
    },
  });

  return {
    data: data?.teacher_getLessonPlanByFilters?.data || [],
    message: data?.teacher_getLessonPlanByFilters?.message || "",
    status: data?.teacher_getLessonPlanByFilters?.status,
    error: error,
    isLoading: loading,
    refetch,
  };
};
