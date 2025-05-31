import { gql,useQuery } from "@apollo/client";

interface ClassTeacher {
  id: string;
  avatarUrl?: string;
  fullName: string;
}

export type ClassResultStatus = "APPROVED" | "AWAITING_FEEDBACK" | "NO_SUBMISSION" | "PENDING_REVIEW";

export interface ClassResultItem {
  id: string;
  className: string;
  classTeacher: ClassTeacher;
  lastUpdated: string; // ISO date string format, e.g. "2025-05-26T10:30:00Z"
  resultStatus: ClassResultStatus;
  totalStudents: number;
}

interface OffsetMetadata {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface ClassResultStats {
  approvedCount: number;
  awaitingFeedbackCount: number;
  noSubmissionCount: number;
  pendingReviewCount: number;
  totalResults: number;
}

interface PaginatedClassResult {
   items: ClassResultItem[];
   metaData: OffsetMetadata;
}

interface AdminGetClassLevelResult {
  data: PaginatedClassResult
  status:string
  message:string
  summaryStats:ClassResultStats
}

interface AdminGetClassLevelResultResponse {
  admin_getClassResults: AdminGetClassLevelResult;
}

const ADMIN_GET_CLASS_RESULT = gql`
 query Admin_getClassResults($input: ClassResultsFilterInput!) {
  admin_getClassResults(input: $input) {
    status
    message
    summaryStats {
      approvedCount
      awaitingFeedbackCount
      noSubmissionCount
      pendingReviewCount
      totalResults
    }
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
        id
        lastUpdated
        resultStatus
        totalStudents
        className
        classTeacher {
          id
          fullName
          avatarUrl
        }
      }
    }
  }
}
`

interface Options {
  classLevelId?: string;
  termId: string;
  pagination?: { page: number; pageSize: number };
  search?: string;
  sortOrder?: "ASC" | "DESC";
  sortBy?: "CLASS_NAME" | "LAST_UPDATED" | "STATUS" | "TEACHER_NAME"
  resultStatus?: ClassResultStatus
}

const useAdminGetClassResults = ({classLevelId,termId,pagination,sortOrder,sortBy,resultStatus}:Options) => {

  console.log(resultStatus)
   const { data, loading, error, refetch } = useQuery<AdminGetClassLevelResultResponse>(ADMIN_GET_CLASS_RESULT, {
      variables: {
       input:{
        classLevelId,
        termId,
        pagination :{
          page: pagination?.page,
          pageSize: pagination?.pageSize,
        },
        resultStatus,
        sortOrder,
        sortBy
      }
      },
      skip: !termId,
    });
  
    
  
    return {
      loading,
      refetch,
      error,
      data: data?.admin_getClassResults,
      message: data?.admin_getClassResults?.message,
      status: data?.admin_getClassResults?.status,
    };
};

export default useAdminGetClassResults;
