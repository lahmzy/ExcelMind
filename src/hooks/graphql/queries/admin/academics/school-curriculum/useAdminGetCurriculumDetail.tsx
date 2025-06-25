import { gql, useQuery } from "@apollo/client";
import { CurriculumType } from "./useAdminGetCurriculum";

interface AdminGetCurriculumDetail {
  data: CurriculumType;
  message: string;
  status: string;
}

interface AdminGetCurriculumDetailResponse {
  admin_getCurriculumById: AdminGetCurriculumDetail;
}

const ADMIN_GET_CURRICULUM_DETAIL = gql`
  query Admin_getCurriculumById($input: AdminGetCurriculumByIdInput!) {
    admin_getCurriculumById(input: $input) {
      status
      message
      data {
        classLevel
        approvedAt
        academicSession {
          endDate
          id
          sessionYear
          startDate
        }
        approvedBy {
          avatarUrl
          email
          fullName
          id
        }
        comments {
          comment
          isAdminComment
          createdAt
          updatedAt
          user {
            avatarUrl
            email
            fullName
            id
          }
        }
        created_at
        description
        createdBy {
          avatarUrl
          email
          fullName
          id
        }
        id
        status
        title
        updated_at
        fileType
        fileSize
        resources {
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
  id: string;
}

const useAdminGetCurriculumDetail = ({ id }: Options) => {
  const { data, loading, error, refetch } = useQuery<AdminGetCurriculumDetailResponse>(ADMIN_GET_CURRICULUM_DETAIL, {
    variables: {
      input: {
        id,
      },
    },
    skip: !id,
  });

  return {
    loading,
    refetch,
    error,
    data: data?.admin_getCurriculumById?.data,
    message: data?.admin_getCurriculumById?.message,

    status: data?.admin_getCurriculumById?.status,
  };
};
export default useAdminGetCurriculumDetail;
