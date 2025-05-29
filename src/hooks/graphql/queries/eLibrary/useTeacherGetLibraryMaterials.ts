import { gql, useQuery } from '@apollo/client';

// Pagination metadata
export interface LibraryMaterialsMetadata {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

// Each library material item
export interface LibraryMaterialItem {
  id: string;
  title: string;
  description: string;
  fileUrl: string;
  fileExtension: string;
  fileSize: number;
  downloadCount: number;
  viewCount: number;
  thumbnailUrl: string;
  materialType: string;
  isActive: boolean;
  message: string;
  organizationId: string;
  subjectId: string;
  topicId: string;
  uploadedAt: string;
  uploadedById: string;
  status: string;
}

// Input shape for the query
export interface TeacherGetLibraryMaterialsInput {
  page?: number;
  pageSize?: number;
  subjectId?: string;
  topicId?: string;
}

// GraphQL response types
interface TeacherGetLibraryMaterialsResponse {
  teacher_getLibraryMaterials: {
    message: string;
    status: string;
    metadata: LibraryMaterialsMetadata;
    items: LibraryMaterialItem[];
  };
}

interface TeacherGetLibraryMaterialsVars {
  input: TeacherGetLibraryMaterialsInput;
}

// The GraphQL query
export const TEACHER_GET_LIBRARY_MATERIALS = gql`
  query Teacher_getLibraryMaterials($input: TeacherGetLibraryMaterialsInput!) {
    teacher_getLibraryMaterials(input: $input) {
      message
      status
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
        title
        description
        fileUrl
        fileExtension
        fileSize
        downloadCount
        viewCount
        thumbnailUrl
        materialType
        isActive
        message
        organizationId
        subjectId
        topicId
        uploadedAt
        uploadedById
        status
      }
    }
  }
`;

// Custom hook
const useTeacherGetLibraryMaterials = (
  input: TeacherGetLibraryMaterialsInput
) => {
  const { data, loading, error, refetch } = useQuery<
    TeacherGetLibraryMaterialsResponse,
    TeacherGetLibraryMaterialsVars
  >(TEACHER_GET_LIBRARY_MATERIALS, {
    variables: { input },
    fetchPolicy: 'cache-and-network',
  });

  return {
    loading,
    error,
    refetch,
    data: data?.teacher_getLibraryMaterials.items ?? [],
    metadata: data?.teacher_getLibraryMaterials.metadata,
    message: data?.teacher_getLibraryMaterials.message,
    status: data?.teacher_getLibraryMaterials.status,
  };
};

export default useTeacherGetLibraryMaterials;
