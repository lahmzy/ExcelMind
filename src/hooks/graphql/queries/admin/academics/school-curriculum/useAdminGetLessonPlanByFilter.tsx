import { gql, useQuery } from "@apollo/client";
import { ResourceType } from "./useAdminGetCurriculum";

export interface LessonPlanAuthorType {
  avatarUrl?: string;
  email: string;
  fullName: string;
  id: string;
}

export interface LessonPlanClassType {
  classArmName?: string;
  className?: string;
  id: string;
}

export interface LessonPlanSubjectType {
  code?: string;
  description?: string;
  id: string;
  subjectName: string;
}

export interface LessonPlanResource {
  description?: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  title: string;
  type: ResourceType;
  url: string;
}

export interface LessonPlanType {
  approvedAt?: string; // DateTime - optional
  approvedBy?: LessonPlanAuthorType;
  class?: LessonPlanClassType;
  createdBy?: LessonPlanAuthorType;
  created_at: string;
  evaluationMethods?: string;
  fileName?: string;
  fileSize?: number;
  fileType?: string;
  fileUrl?: string;
  id: string;
  instructionalMaterials?: LessonPlanResource[];
  objectives?: string;
  status: string;
  subject?: LessonPlanSubjectType;
  title: string;
  updated_at: string;
  weekNumber: number;
}

interface AdminGetLessonPlanByFilter {
  data: LessonPlanType[];
  message: string;
  status: string;
}

export interface AdminGetLessonPlanByFilterResponse {
  admin_getLessonPlanByFilters: AdminGetLessonPlanByFilter;
}

const ADMIN_GET_LESS0N_PLAN_BY_FILTER = gql`
  query Admin_getLessonPlanByFilters($filters: GetLessonPlanByFiltersInput!) {
    admin_getLessonPlanByFilters(filters: $filters) {
      status
      message
      data {
        weekNumber
        updated_at
        title
        status
        objectives
        id
        fileUrl
        fileType
        fileSize
        fileName
        evaluationMethods
        created_at
        createdBy {
          fullName
          id
          email
          avatarUrl
        }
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
        subject {
          id
          description
          code
          subjectName
        }
        instructionalMaterials {
          description
          fileName
          fileSize
          fileType
          title
          type
          url
        }
      }
    }
  }
`;

interface Options {
  subjectId?: string;
  teacherId?: string;
}

const useAdminGetLessonPlanByFilter = ({ subjectId, teacherId }: Options) => {
  const { data, loading, error, refetch } = useQuery<AdminGetLessonPlanByFilterResponse>(ADMIN_GET_LESS0N_PLAN_BY_FILTER, {
    variables: {
      filters: {
        subjectId,
        teacherId,
      },
    },
  });

  return {
    loading,
    refetch,
    error,
    data: data?.admin_getLessonPlanByFilters?.data ?? [],
    message: data?.admin_getLessonPlanByFilters?.message,
    status: data?.admin_getLessonPlanByFilters?.status,
  };
};

export default useAdminGetLessonPlanByFilter;
