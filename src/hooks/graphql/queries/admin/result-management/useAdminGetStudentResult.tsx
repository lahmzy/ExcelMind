

import { gql } from "@apollo/client";
import { ClassResultStatus } from "./useAdminGetClassResultDetail";
import { useQuery } from "@apollo/client";
import { Search } from "lucide-react";

interface OffsetMetadata {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}



export interface StudentBasicInfo {
  id: string;
  fullName: string;
  admissionNumber?: string;
  avatarUrl?: string;
  dateOfBirth?: string;
  gender?: string;
}

export interface AdminStudentResultItem {
  academicSessionName: string;
  classLevelId: string;
  classLevelName: string;
  grade: string;
  overallScore: number;
  remark?: string;
  resultId?: string;
  resultStatus: ClassResultStatus;
  student: StudentBasicInfo;
  termId: string;
  termName: string;
  totalSubjects: number;
}

interface PaginatedAdminStudentResult {
   items: AdminStudentResultItem[];
   metaData: OffsetMetadata;
}

interface AdminGetStudentResult {
 data:PaginatedAdminStudentResult,
 message:string,
 status:string
}

interface AdminGetStudentResultResponse {
 admin_getStudentResults:AdminGetStudentResult
}


const ADMIN_GET_STUDENT_RESULT = gql `
 query Admin_getStudentResults($termId: String!, $filters: AdminStudentResultsFilterInput, $paginationArgs: OffsetPaginationArgs) {
  admin_getStudentResults(termId: $termId, filters: $filters, paginationArgs: $paginationArgs) {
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
        academicSessionName
        classLevelId
        grade
        classLevelName
        overallScore
        remark
        resultId
        resultStatus
        termId
        termName
        totalSubjects
        student {
          admissionNumber
          avatarUrl
          dateOfBirth
          fullName
          gender
          id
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
  descending?: boolean;
  sortBy?: "CLASS_NAME" | "GRADE" | "STATUS" | "STUDENT_NAME" | "OVERALL_SCORE"
  status?: ClassResultStatus
}

const useAdminGetStudentResult = ({classLevelId,termId,pagination,descending,sortBy,status}:Options) => {
  
     const { data, loading, error, refetch } = useQuery<AdminGetStudentResultResponse>(ADMIN_GET_STUDENT_RESULT, {
          variables: {
            termId,
            pagination :{
              page: pagination?.page,
              pageSize: pagination?.pageSize,
            },
            filter:{
             classLevelId,
             descending,
             sortBy,
             Search,
             status,
            }
          },
          skip: !termId,
        });
      
        
      
        return {
          loading,
          refetch,
          error,
          data: data?.admin_getStudentResults?.data?.items ?? [],
          message: data?.admin_getStudentResults?.message,
          status: data?.admin_getStudentResults?.status,
        };
}

export default useAdminGetStudentResult
