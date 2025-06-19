import { gql, useQuery } from "@apollo/client";
import { CurriculumType } from "./useAdminGetCurriculum";

interface AdminGetTeacherCurriculum {
  message: string;
  status: string;
  data: CurriculumType[];
}

interface AdminGetTeacherCurriculumResponse {
  admin_getTeachersCurriculum: AdminGetTeacherCurriculum;
}

const ADMIN_GET_TEACHER_CURRICULUM = gql`
  query Admin_getTeachersCurriculum($filters: GetTeachersCurriculumFiltersInput!) {
    admin_getTeachersCurriculum(filters: $filters) {
      message
      status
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
  classLevelId?: string;
  createdById?: string;
  searchTerm?: string;
  status?: "APPROVED" | "DRAFT" | "PENDING" | "REJECTED";
  subjectId?: string;
}

const useAdminGetTeacherCurriculum = ({
  academicSessionId,
  classLevelId,
  createdById,
  searchTerm,
  status,
  subjectId,
}: Options) => {
  const { data, loading, error, refetch } = useQuery<AdminGetTeacherCurriculumResponse>(ADMIN_GET_TEACHER_CURRICULUM, {
    variables: {
      filters: {
        academicSessionId,
        classLevelId,
        createdById,
        searchTerm,
        status,
        subjectId,
      },
    },
  });

  return {
    loading,
    refetch,
    error,
    data: data?.admin_getTeachersCurriculum?.data ?? [],
    message: data?.admin_getTeachersCurriculum.message,
    status: data?.admin_getTeachersCurriculum.status,
  };
};

export default useAdminGetTeacherCurriculum;
