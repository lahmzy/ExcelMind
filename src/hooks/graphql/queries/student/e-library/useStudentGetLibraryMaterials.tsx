import { gql, useQuery } from '@apollo/client'

// Shape of the input object – adjust fields to match your GraphQL input type
export interface StudentLibraryMaterialsInput {
  subjectId?: string
  topicId?: string
  page?: number
  pageSize?: number
  // …any other filters your schema supports
}

// Type for each returned material
export interface LibraryMaterialType {
  downloadCount: number
  fileExtension: string
  fileSize: number
  fileUrl: string
  id: string
  materialType: string
  subjectName: string
  thumbnailUrl: string
  title: string
  topicName: string
  uploadedAt: string
  viewCount: number
  description: string
}

// Shape of the GraphQL response
interface StudentGetLibraryMaterialsResponse {
  student_getLibraryMaterials: {
    data: LibraryMaterialType[]
    message: string
    page: number
    pageSize: number
    success: boolean
    total: number
  }
}

// The GraphQL query
export const STUDENT_GET_LIBRARY_MATERIALS = gql`
  query Student_getLibraryMaterials($input: StudentLibraryMaterialsInput!) {
    student_getLibraryMaterials(input: $input) {
      data {
        downloadCount
        fileExtension
        fileSize
        fileUrl
        id
        materialType
        subjectName
        thumbnailUrl
        title
        topicName
        uploadedAt
        viewCount
        description
      }
      message
      page
      pageSize
      success
      total
    }
  }
`

// Custom React hook
const useStudentGetLibraryMaterials = (input: StudentLibraryMaterialsInput) => {
  const { data, loading, error, refetch } = useQuery<
    StudentGetLibraryMaterialsResponse
  >(STUDENT_GET_LIBRARY_MATERIALS, {
    variables: { input },
  })

  return {
    loading,
    error,
    refetch,
    data: data?.student_getLibraryMaterials?.data ?? [],
    message: data?.student_getLibraryMaterials?.message,
    page: data?.student_getLibraryMaterials?.page,
    pageSize: data?.student_getLibraryMaterials?.pageSize,
    success: data?.student_getLibraryMaterials?.success,
    total: data?.student_getLibraryMaterials?.total,
  }
}

export default useStudentGetLibraryMaterials
