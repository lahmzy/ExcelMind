import { gql, useQuery } from "@apollo/client";
import { AssessmentType } from "@/types/assessment";

// Assessment author interface
interface AssessmentAuthor {
  avatarUrl: string | null;
  email: string;
  firstName: string;
  id: string;
  lastName: string;
}

// Subject interface
interface AssessmentSubject {
  code: string | null;
  description: string | null;
  id: string;
  isCompulsory: boolean;
  passMark: number;
  subjectName: string;
  applicableClasses: {
    classArmName: string;
    className: string;
    id: string;
  }[];
  teachers: {
    email: string;
    fullName: string;
    id: string;
  }[];
}

// Class arm interface
interface AssessmentClass {
  classArms: {
    classArmName: string;
    id: string;
  }[];
  className: string;
  id: string;
}

// Assessment item interface
export interface AssessmentItem {
  assigneeIds: string[];
  author: AssessmentAuthor;
  dueDate: string;
  id: string;
  mode: string;
  name: string;
  notificationChannels: string[];
  points: number;
  subject: AssessmentSubject;
  applicableClasses: AssessmentClass[];
  submissions?: {
    assessmentId: string;
    id: string;
    score: number;
    studentId: string;
  }[];
}

// Pagination metadata interface
interface PaginationMetadata {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

// Response data interface
interface AssessmentResponseData {
  metadata: PaginationMetadata;
  items: AssessmentItem[];
}

// Filter interface
export interface AssessmentFilter {
  assessmentType: AssessmentType;
  classIds?: string[];
  assignedToMe?: boolean;
  createdByMe?: boolean;
  isDraft?: boolean;
  isPublished?: boolean;
  isScheduled?: boolean;
  mode?: string;
  subjectId?: string;
}

// Pagination args interface
interface OffsetPaginationArgs {
  page?: number | null;
  pageSize?: number | null;
}

// Main response interface
interface AssessmentResponse {
  message: string;
  status: string;
  data: AssessmentResponseData;
}

// Query response interface
interface QueryResponse {
  teacher_getAssessments: AssessmentResponse;
}

// GraphQL Query
export const GET_TEACHER_ASSESSMENTS_BY_TYPE = gql`
  query Teacher_getAssessments($paginationArgs: OffsetPaginationArgs!, $filters: AssessmentFilter) {
    teacher_getAssessments(paginationArgs: $paginationArgs, filters: $filters) {
      message
      status
      data {
        metadata {
          hasNextPage
          hasPreviousPage
          page
          pageSize
          totalItems
          totalPages
        }
        items {
          author {
            avatarUrl
            email
            firstName
            id
            lastName
          }
          dueDate
          id
          mode
          name
          notificationChannels
          points
          assigneeIds
          subject {
            code
            description
            id
            isCompulsory
            passMark
            subjectName
            applicableClasses {
              classArmName
              className
              id
            }
            teachers {
              email
              fullName
              id
            }
          }
          applicableClasses {
            classArms {
              classArmName
              id
            }
            className
            id
          }
          submissions {
            assessmentId
            id
            score
            studentId
          }
        }
      }
    }
  }
`;

/**
 * Hook to fetch assessments by type
 * 
 * @param assessmentType - Type of assessment (ASSIGNMENT, QUIZ, TEST, etc.)
 * @param classIds - Array of class IDs to filter by
 * @param additionalFilters - Additional filters
 * @param page - Page number for pagination
 * @param pageSize - Items per page
 */
export function useTeacherGetAssessmentsByType(
  assessmentType: AssessmentType,
  classIds?: string[],
  additionalFilters?: Partial<Omit<AssessmentFilter, 'assessmentType' | 'classIds'>>,
  page?: number,
  pageSize?: number
) {
  const filters: AssessmentFilter = {
    assessmentType,
    ...(classIds && classIds.length > 0 ? { classIds } : {}),
    ...additionalFilters
  };

  const { data, loading, error, refetch } = useQuery<QueryResponse>(GET_TEACHER_ASSESSMENTS_BY_TYPE, {
    variables: {
      paginationArgs: {
        page,
        pageSize
      },
      filters
    },
    fetchPolicy: "network-only",
  });

  // Categorize assessments by status
  const scheduled = data?.teacher_getAssessments?.data?.items.filter(
    item => item.mode === "SCHEDULED"
  ) || [];

  const upcoming = data?.teacher_getAssessments?.data?.items.filter(
    item => new Date(item.dueDate) > new Date() && item.mode === "OPEN"
  ) || [];

  const past = data?.teacher_getAssessments?.data?.items.filter(
    item => item.mode === "CLOSED" || new Date(item.dueDate) < new Date()
  ) || [];


  console.log(scheduled,upcoming,past)
  return {
    scheduled,
    upcoming,
    past,
    allAssessments: data?.teacher_getAssessments?.data?.items || [],
    metadata: data?.teacher_getAssessments?.data?.metadata,
    message: data?.teacher_getAssessments?.message || "",
    status: data?.teacher_getAssessments?.status || "",
    isLoading: loading,
    error,
    refetch,
  };
}
