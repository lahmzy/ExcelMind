import { gql, useQuery } from "@apollo/client";

export type ResourceType = "FILE" | "LINK";

export interface CurriculumResource {
  description?: string | null;
  fileName?: string | null;
  fileSize?: number | null; // Float
  fileType?: string | null;
  title: string;
  type: ResourceType;
  url: string;
}

export interface CurriculumCommentType {
  comment: string;
  createdAt: string; // ISO Date string
  isAdminComment: boolean;
  updatedAt: string; // ISO Date string
  user: CurriculumAuthorType;
}

export interface CurriculumAuthorType {
  avatarUrl?: string | null;
  email: string;
  fullName: string;
  id: string;
}

export interface CurriculumAcademicSessionType {
  endDate: string; // ISO Date string
  id: string;
  sessionYear: string;
  startDate: string; // ISO Date string
}

export interface CurriculumSubjectType {
  code?: string | null;
  description?: string | null;
  id: string;
  subjectName: string;
}

export interface CurriculumType {
  academicSession: CurriculumAcademicSessionType;
  approvedAt?: string; // ISO Date string, nullable
  approvedBy?: CurriculumAuthorType | null;
  classLevel: string;
  comments?: CurriculumCommentType[]; // Optional array
  createdBy?: CurriculumAuthorType | null;
  created_at: string; // ISO Date string
  description?: string | null;
  id: string;
  fileSize:number
  fileType:string
  resources?: CurriculumResource[]; // Optional array
  status: string;
  subject?: CurriculumSubjectType | null;
  title: string;
  updated_at: string; // ISO Date string
}

interface AdminGetCurriculum {
  message: string;
  status: string;
  data: CurriculumType[];
}

export interface AdminGetCurriculumResponse {
  admin_getCurriculum: AdminGetCurriculum;
}

export const ADMIN_GET_CURRICULUM = gql`
  query Admin_getCurriculum($filters: GetCurriculumAdminFiltersInput!) {
    admin_getCurriculum(filters: $filters) {
      message
      status
      data {
        academicSession {
          id
          endDate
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
        fileSize
        fileType
        resources {
          description
          fileName
          fileSize
          fileType
          title
          url
          type
        }
        status
        title
        updated_at
        subject {
          code
          description
          id
          subjectName
        }
      }
    }
  }
`;

interface Options {
  academicSessionId?: string;
  approvedById?: string;
  classLevel?: string;
  createdById?: string;
  searchTerm?: string;
  status?: "APPROVED" | "DRAFT" | "PENDING" | "REJECTED";
  subjectId?: string;
}

const useAdminGetCurriculum = ({
  academicSessionId,
  approvedById,
  classLevel,
  createdById,
  searchTerm,
  status,
  subjectId,
}: Options) => {
  const { data, loading, error, refetch } = useQuery<AdminGetCurriculumResponse>(ADMIN_GET_CURRICULUM, {
    variables: {
      filters: {
        academicSessionId,
        approvedById,
        classLevel,
        createdById,
        searchTerm,
        status,
        subjectId,
      },
    },
    fetchPolicy: "network-only"
  });

  return {
    loading,
    refetch,
    error,
    data: data?.admin_getCurriculum?.data ?? [],
    message: data?.admin_getCurriculum?.message,
    status: data?.admin_getCurriculum?.status,
  };
};

export default useAdminGetCurriculum;
